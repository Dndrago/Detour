// Real numbers from real players: how a score compares, today's leaderboard, how rare an answer is, and first thoughts.
// Until enough people have played, these return null and the pages show an estimate, marked as one.
import { DISTRICTS } from '../js/game/districts.js';
import { rankScore } from '../js/game/percentile.js';
import { matchAnswer } from '../js/game/match.js';
import { dailyIds, questionsFor, runNumberFor } from './content.js';
import { learnedFor } from './learned.js';
import { ApiError, log } from './http.js';

/** Players needed on one day before "You beat X%" is real. */
export const MIN_PLAYERS = 50;
/** Answers needed on a question before its odds are real. */
export const MIN_ANSWERS = 200;
const BOARD_SIZE = 10;
const BOARD_AGE = 30_000;

/* ---------- Scores ---------- */

/** The score to store when a run ends, or null if it doesn't count. */
export const scoreOf = (run) => (run.ended && run.summary().mode === 'daily' ? rankScore(run.summary()) : null);

/** A stored score back as what players see. */
export function readScore(score) {
  const safe = Math.min(10, Math.floor(score / 100));
  return { safe, stars: Math.min(safe, Math.floor((score - safe * 100) / 10)) };
}

/** Where a score stands on its day: everyone who finished counts, named or not. */
async function standing(db, runNumber, score) {
  const r = await db.prepare(
    `SELECT COALESCE(SUM(players), 0) AS players, COALESCE(SUM(CASE WHEN score < ?1 THEN players END), 0) AS below, COALESCE(SUM(CASE WHEN score > ?1 THEN players END), 0) AS above
     FROM day_scores WHERE run_number = ?2`,
  ).bind(score, runNumber).first();
  return { players: r.players, rank: r.above + 1, beat: r.players >= MIN_PLAYERS ? Math.floor((r.below / (r.players - 1)) * 100) : null };
}

/** How many players got how far, as whole percents by area: today if enough have played, or else yesterday. */
async function spread(db, runNumber) {
  const { results } = await db.prepare(
    'SELECT run_number AS n, MIN(10, score / 100) AS safe, SUM(players) AS players FROM day_scores WHERE run_number IN (?1, ?1 - 1) GROUP BY 1, 2',
  ).bind(runNumber).all();
  for (const n of [runNumber, runNumber - 1]) {
    const rows = results.filter((r) => r.n === n);
    const total = rows.reduce((t, r) => t + r.players, 0);
    if (total < MIN_PLAYERS) continue;
    const shares = DISTRICTS.map((d, i) => {
      const next = DISTRICTS[i + 1]?.minSafe ?? Infinity;
      return { id: d.id, share: Math.round((rows.filter((r) => r.safe >= d.minSafe && r.safe < next).reduce((t, r) => t + r.players, 0) / total) * 100) };
    });
    return { today: n === runNumber, players: total, shares };
  }
  return null;
}

/** Today's best among players who chose to be shown. The rank counts everyone, so it can skip numbers. */
async function readBoard(db, runNumber) {
  const { results } = await db.prepare(
    `SELECT p.plate, r.score, r.device_id,
       EXISTS (SELECT 1 FROM purchase_devices d JOIN purchases b ON b.id = d.purchase_id WHERE d.device_id = r.device_id AND b.status = 'paid') AS gold, (SELECT COALESCE(SUM(players), 0) + 1 FROM day_scores d WHERE d.run_number = r.run_number AND d.score > r.score) AS rank
     FROM runs r JOIN plates p ON p.device_id = r.device_id
     WHERE r.mode = 'daily' AND r.run_number = ? AND r.score IS NOT NULL AND p.status <> 'hidden'
     ORDER BY r.score DESC, r.ended_at LIMIT ?`,
  ).bind(runNumber, BOARD_SIZE).all();
  return results;
}

// Shared by everyone, so it's read at most twice a minute here however many people look.
const boards = new WeakMap();
async function board(db, runNumber, now) {
  const kept = boards.get(db)?.get(runNumber);
  if (kept && now - kept.at < BOARD_AGE && now >= kept.at) return kept.rows;
  const rows = await readBoard(db, runNumber);
  boards.set(db, new Map([...(boards.get(db) || [])].filter(([n]) => Math.abs(n - runNumber) < 3)).set(runNumber, { at: now, rows }));
  return rows;
}
/** After a player changes their own name, so they see it straight away. */
export const forgetBoards = (db) => boards.delete(db);

/** Everything the leaderboard and "How you compare" need. Device numbers never leave this function. */
export async function scoresFor(db, device, date, now) {
  const today = runNumberFor(date, now);
  const mine = device ? await db.prepare("SELECT * FROM runs WHERE device_id = ? AND mode = 'daily' AND run_number = ? AND attempt = 1").bind(device, today).first() : null;
  const plate = device ? await db.prepare('SELECT plate, status FROM plates WHERE device_id = ?').bind(device).first() : null;
  const done = mine?.score !== null && mine?.score !== undefined;
  const rows = await board(db, today, now);
  return {
    run: today,
    spread: await spread(db, today),
    board: rows.map((r) => ({ plate: r.plate, rank: r.rank, ...readScore(r.score), you: r.device_id === device, gold: !!r.gold })),
    you: {
      ...(done ? { ...await standing(db, today, mine.score), ...readScore(mine.score) } : { players: null, rank: null, beat: null }),
      done, plate: plate ? { name: plate.plate, hidden: plate.status === 'hidden' } : null,
    },
    thought: done ? await thoughtFor(db, device, mine) : null,
  };
}

/* ---------- Odds ---------- */

/** Real odds for rare answers in a finished run, where there are enough answers to go by. Changes the view it's given. */
export async function addRealOdds(db, view) {
  const rare = (view.summary?.answers || []).filter((a) => a.road === 'secret');
  for (const a of rare) Object.assign(a, await realOdds(db, a.questionId, a.answer) || {});
  return view;
}

/** { odds: 412, real: true } for "1 in 412 players", or null while too few people have answered. */
export async function realOdds(db, questionId, answer) {
  const r = await db.prepare('SELECT SUM(players) AS total, SUM(CASE WHEN answer = ? THEN players END) AS said FROM answer_counts WHERE question_id = ?').bind(answer, questionId).first();
  if (!r?.total || r.total < MIN_ANSWERS) return null;
  return { odds: Math.max(1, Math.round(r.total / Math.max(1, r.said || 0))), real: true };
}

/** Nightly: adds up the answers from each day that is over everywhere on Earth. A day is only ever counted once. */
export async function countAnswers(db, now) {
  const last = runNumberFor(new Date(now).toISOString().slice(0, 10), now) - 2;
  const done = new Set((await db.prepare('SELECT run_number FROM counted_days WHERE run_number > ?').bind(last - 28).all()).results.map((r) => r.run_number));
  for (let n = Math.max(1, last - 27); n <= last; n++) {
    if (done.has(n)) continue;
    // If two nightly jobs ever overlap, the second fails on the first line and nothing is added twice.
    await db.batch([
      db.prepare('INSERT INTO counted_days (run_number, counted_at) VALUES (?, ?)').bind(n, now),
      db.prepare(
        `INSERT INTO answer_counts (question_id, answer, players)
         SELECT json_extract(a.value, '$.questionId'), json_extract(a.value, '$.answer'), COUNT(*)
         FROM runs r, json_each(r.state, '$.answers') a
         WHERE r.mode = 'daily' AND r.run_number = ? AND json_extract(a.value, '$.result') IN ('safe', 'banned')
         GROUP BY 1, 2
         ON CONFLICT (question_id, answer) DO UPDATE SET players = players + excluded.players`,
      ).bind(n),
    ]);
    log('answers_counted', { run: n });
  }
}

/* ---------- First thoughts ---------- */

/** Questions this player hasn't met, that aren't coming up for a few days. */
async function thoughtIds(db, device, runNumber) {
  const { results } = await db.prepare('SELECT question_ids FROM runs WHERE device_id = ?').bind(device).all();
  const seen = new Set(results.flatMap((r) => JSON.parse(r.question_ids)));
  for (const n of [-1, 0, 1, 2]) for (const id of dailyIds(runNumber + n)) seen.add(id);
  return [...new Set([3, 4, 5, 6, 7, 8].flatMap((n) => dailyIds(runNumber + n)))].filter((id) => !seen.has(id));
}

async function thoughtFor(db, device, run) {
  if (JSON.parse(run.extra).thought) return null;
  const ids = await thoughtIds(db, device, run.run_number);
  if (!ids.length) return null;
  // The same one each time this player looks today.
  const id = ids[parseInt(run.id.slice(0, 8), 16) % ids.length];
  return { id, prompt: questionsFor([id])[0].prompt };
}

/** One quick answer a day. Only the total for that answer is kept, never who said it. */
export async function giveThought(db, device, body, now, { onNew = () => {} } = {}) {
  const today = runNumberFor(body.date, now);
  if (typeof body.input !== 'string' || !body.input.trim() || body.input.length > 80) throw new ApiError(400, 'bad_request', 'Type one short answer.');
  const run = device && await db.prepare("SELECT * FROM runs WHERE device_id = ? AND mode = 'daily' AND run_number = ? AND score IS NOT NULL").bind(device, today).first();
  if (!run || typeof body.id !== 'string' || !(await thoughtIds(db, device, today)).includes(body.id)) throw new ApiError(409, 'no_thought', 'That question has gone.');
  const claimed = await db.prepare("UPDATE runs SET extra = json_set(extra, '$.thought', 1), version = version + 1 WHERE id = ? AND json_extract(extra, '$.thought') IS NULL").bind(run.id).run();
  if (claimed.meta.changes !== 1) return { ok: true };
  const q = await learnedFor(db, questionsFor([body.id])[0], now);
  const m = matchAnswer(body.input, q);
  // A typo here costs nobody anything, so the nearest answer will do.
  const answer = m.answer || (m.candidates || []).slice().sort((a, b) => a.d - b.d)[0]?.answer;
  if (answer) {
    await db.prepare('INSERT INTO first_thoughts (question_id, answer, players) VALUES (?, ?, 1) ON CONFLICT (question_id, answer) DO UPDATE SET players = players + 1').bind(q.id, answer).run();
  } else onNew({ questionId: q.id, input: body.input });
  return { ok: true };
}
