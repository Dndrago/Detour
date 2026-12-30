// Runs: start or carry on, ask a question, judge an answer. The server owns the clock and the answers;
// the browser only ever sees the question on screen, and an answer list once that run is over.
import { createRun, blockedFromSummary } from '../js/game/run.js';
import { matchAnswer } from '../js/game/match.js';
import { timersFor } from '../js/game/districts.js';
import { secretOdds, formatOdds } from '../js/game/odds.js';
import { ApiError, randomHex, log } from './http.js';
import { GAMES } from './modes.js';
import { accessTo, inDays } from '../js/game/releases.js';
import { learnedFor } from './learned.js';
import { scoreOf, realOdds, addRealOdds } from './scores.js';
import { runNumberFor, dailyIds, pastRuns, spoilsDaily, endlessIds, rushQuestion, questionsFor, beyondIds, beyondOut } from './content.js';

export const FREE_REDEMPTIONS = 1;
export const SUPPORTER_REDEMPTIONS = 3;
export const BEYOND_TRIES = 3;
/** Kindness for slow connections: the browser's own timer is the one players see. */
const GRACE_MS = 2500;
const PAUSE_MS = 3000;
const CAUGHT = new Set(['gridlocked', 'outoffuel']);
const FRESH = { index: 0, safeCount: 0, status: 'playing', answers: [] };

const engineMode = (mode) => (mode === 'past' ? 'yesterday' : mode);

export async function isSupporter(db, device) {
  if (!device) return false;
  const row = await db.prepare(
    `SELECT 1 AS yes FROM purchase_devices d JOIN purchases p ON p.id = d.purchase_id
     WHERE d.device_id = ? AND p.status = 'paid' LIMIT 1`,
  ).bind(device).first();
  return !!row;
}

/* ---------- Games a day ---------- */

/** Mode games started today. Each one remembers its day, because only the player's own clock knows when their day starts. */
async function modeGames(db, device, today) {
  if (!device) return 0;
  const row = await db.prepare("SELECT COUNT(*) AS n FROM runs WHERE device_id = ? AND mode NOT IN ('daily', 'redemption') AND json_extract(extra, '$.day') = ?").bind(device, today).first();
  return row.n;
}

/* ---------- Loading and saving ---------- */

const runsOf = async (db, device, mode, runNumber) =>
  (await db.prepare('SELECT * FROM runs WHERE device_id = ? AND mode = ? AND run_number = ? ORDER BY attempt').bind(device, mode, runNumber).all()).results;

async function ownRun(db, device, id) {
  if (typeof id !== 'string' || !/^[0-9a-f]{32}$/.test(id)) throw new ApiError(404, 'no_run', "We can't find that game.");
  const row = device && await db.prepare('SELECT * FROM runs WHERE id = ? AND device_id = ?').bind(id, device).first();
  if (!row) throw new ApiError(404, 'no_run', "We can't find that game.");
  return row;
}

/** `learned`: the question on screen with players' own answers added, when there's an answer to judge. */
function questionsOf(row, learned) {
  const list = questionsFor(JSON.parse(row.question_ids)).map((q) => (q.id === learned?.id ? learned : q));
  return row.variant === 'rush' ? list.map(rushQuestion) : list;
}

/** Rebuilds the game's own state machine from a saved row. */
function revive(row, { blocked = {}, now, learned } = {}) {
  const questions = questionsOf(row, learned);
  const run = createRun({
    questions, blocked, now: () => now, mode: engineMode(row.mode), timeLimit: timersFor(row.mode, row.variant),
    resume: { state: JSON.parse(row.state), questionStartedAt: row.asked_at === null ? now : row.asked_at + (row.pause_used ? PAUSE_MS : 0) },
  });
  return { run, questions };
}

/** The question on screen, with the answers players had added by the time it was asked. */
const learnedNow = (db, row, before) => learnedFor(db, questionsFor([JSON.parse(row.question_ids)[JSON.parse(row.state).index]])[0], before);

/** Writes a run back only if nobody else changed it first (a double tap, or two tabs). */
async function save(db, row, patch) {
  const next = { ...row, ...patch };
  const res = await db.prepare(
    `UPDATE runs SET state = ?, status = ?, asked_at = ?, pause_used = ?, revealed = ?, ended_at = ?, extra = ?, score = ?, version = version + 1
     WHERE id = ? AND version = ?`,
  ).bind(next.state, next.status, next.asked_at, next.pause_used, next.revealed, next.ended_at, next.extra, next.score ?? null, row.id, row.version).run();
  // More than one is fine: D1 also counts the row a trigger writes when a daily run ends.
  if (!res.meta.changes) throw new ApiError(409, 'run_moved_on', 'That game moved on in another tab.');
  return { ...next, version: row.version + 1 };
}

function finishedPatch(run, now) {
  const s = run.state;
  const ended = s.status !== 'playing';
  return { state: JSON.stringify(s), status: s.status, asked_at: null, pause_used: 0, ended_at: ended ? now : null, score: scoreOf(run) };
}

const extraOf = (row) => JSON.parse(row.extra);

/** Answers used earlier on the same questions, which later tries can't repeat. */
function blockedBy(rows) {
  const out = {};
  for (const row of rows) {
    for (const [id, keys] of Object.entries(blockedFromSummary({ answers: JSON.parse(row.state).answers }))) {
      out[id] = [...new Set([...(out[id] || []), ...keys])];
    }
  }
  return out;
}

async function blockedFor(db, row) {
  if (row.mode === 'redemption') {
    const earlier = (await runsOf(db, row.device_id, 'redemption', row.run_number)).filter((r) => r.attempt < row.attempt);
    return blockedBy([...await runsOf(db, row.device_id, 'daily', row.run_number), ...earlier]);
  }
  if (row.mode === 'beyond') return blockedBy((await runsOf(db, row.device_id, 'beyond', row.run_number)).filter((r) => r.attempt < row.attempt));
  return {};
}

/* ---------- What the browser sees ---------- */

/** Redemption for one day: how many goes are left, and whether one is under way. */
export function redemptionState(daily, redemptions, supporter) {
  const limit = supporter ? SUPPORTER_REDEMPTIONS : FREE_REDEMPTIONS;
  const used = redemptions.length;
  const playing = redemptions.find((r) => r.status === 'playing');
  const escaped = redemptions.some((r) => r.status === 'escaped');
  const caught = !!daily && CAUGHT.has(daily.status);
  const left = caught && !daily.revealed && !escaped ? Math.max(0, limit - used) : 0;
  return { limit, used, left, playing: !!playing, open: !!playing || left > 0 };
}

/** The question that ended a run, with its answers unless they would spoil another try. */
function caughtView(run, questions, hide) {
  const s = run.state;
  if (!CAUGHT.has(s.status)) return null;
  const q = questions[s.index];
  if (hide) return { prompt: q.prompt, hidden: true };
  return { prompt: q.prompt, hidden: false, top: q.top3.map((e) => e.answer), safe: q.used.slice(0, 5).map((e) => e.answer) };
}

/** A finished run's answers, with odds for the rare ones and, unless another try is coming, each question's top answers. */
function answersView(answers, questions, hide) {
  const byId = new Map(questions.map((q) => [q.id, q]));
  return answers.map((a) => {
    const q = byId.get(a.questionId);
    return { ...a, ...(a.road === 'secret' ? { odds: secretOdds(q, a.answer) } : {}), ...(hide || !q ? {} : { top: q.top3.map((e) => e.answer) }) };
  });
}

function view(row, run, questions, { hide = false } = {}) {
  const s = run.state;
  const summary = run.summary();
  const base = {
    id: row.id, mode: row.mode, variant: row.variant, runNumber: row.run_number, attempt: row.attempt,
    status: s.status, index: s.index, safeCount: s.safeCount, total: row.mode === 'endless' || GAMES[row.mode]?.openEnded ? null : questions.length,
    stars: summary.stars, goldStars: summary.goldStars, roads: summary.roads, banned: row.variant === 'rush' ? 5 : 3,
    asked: row.asked_at !== null,
    ...(GAMES[row.mode] ? { game: GAMES[row.mode].view(extraOf(row), s) } : {}),
  };
  if (s.status === 'playing') return base;
  return { ...base, summary: { ...summary, variant: row.variant, answers: answersView(summary.answers, questions, hide) }, caught: caughtView(run, questions, hide) };
}

/** A finished run's answers stay hidden while the player still has another go at the same questions. */
async function mustHide(db, row, supporter) {
  if (row.status === 'playing') return false;
  if (row.mode === 'beyond') return row.status !== 'escaped' && row.attempt < BEYOND_TRIES;
  if (row.mode !== 'daily' && row.mode !== 'redemption') return false;
  const daily = row.mode === 'daily' ? row : (await runsOf(db, row.device_id, 'daily', row.run_number))[0];
  return redemptionState(daily, await runsOf(db, row.device_id, 'redemption', row.run_number), supporter).open;
}

async function present(db, row, supporter, now) {
  const { run, questions } = revive(row, { now });
  return addRealOdds(db, view(row, run, questions, { hide: await mustHide(db, row, supporter) }));
}

/* ---------- Commands ---------- */

async function insertRun(db, { device, mode, runNumber, attempt, variant = 'normal', ids, extra = {}, now }) {
  const id = randomHex(16);
  await db.prepare(
    `INSERT INTO runs (id, device_id, mode, run_number, attempt, variant, question_ids, state, status, created_at, extra)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'playing', ?, ?) ON CONFLICT (device_id, mode, run_number, attempt) DO NOTHING`,
  ).bind(id, device, mode, runNumber, attempt, variant, JSON.stringify(ids), JSON.stringify(FRESH), now, JSON.stringify(extra)).run();
  // If two tabs raced, both land on the one row that won.
  const row = await db.prepare('SELECT * FROM runs WHERE device_id = ? AND mode = ? AND run_number = ? AND attempt = ?').bind(device, mode, runNumber, attempt).first();
  if (row.id === id) log('run_started', { mode, variant, attempt });
  return row;
}

async function nextAttempt(db, device, mode) {
  const last = await db.prepare('SELECT MAX(attempt) AS n FROM runs WHERE device_id = ? AND mode = ? AND run_number = 0').bind(device, mode).first();
  return (last?.n || 0) + 1;
}

const supportersOnly = () => new ApiError(402, 'supporters_only', 'That one is for supporters.');

/** Starts a run, or returns the one already going (or already finished) for modes with a limit. */
export async function startRun(db, device, body, now, { modeLimit = null } = {}) {
  const today = runNumberFor(body.date, now);
  const supporter = await isSupporter(db, device);
  const { mode } = body;
  let row;
  /** A new game in one of the modes. Carrying on with one, or looking at a finished one, never comes through here. */
  const newGame = async (run) => {
    if (modeLimit !== null && !supporter && await modeGames(db, device, today) >= modeLimit) {
      throw new ApiError(403, 'day_limit', `You've played your ${modeLimit} free games today. You get ${modeLimit} more tomorrow.`);
    }
    return insertRun(db, { device, mode, now, ...run, extra: { ...run.extra, day: today } });
  };

  if (mode === 'daily') {
    row = (await runsOf(db, device, 'daily', today))[0]
      || await insertRun(db, { device, mode, runNumber: today, attempt: 1, ids: dailyIds(today), now });
  } else if (mode === 'redemption') {
    const daily = (await runsOf(db, device, 'daily', today))[0];
    const tries = await runsOf(db, device, 'redemption', today);
    const state = redemptionState(daily, tries, supporter);
    row = tries.find((r) => r.status === 'playing');
    if (!row) {
      if (!state.open) throw new ApiError(409, 'no_redemption', 'No extra tries left today.');
      row = await insertRun(db, { device, mode, runNumber: today, attempt: tries.length + 1, ids: dailyIds(today), now });
    }
  } else if (mode === 'past') {
    const n = body.run;
    const warmUp = today === 1 && n === 0;
    if (!warmUp && !pastRuns(today).includes(n)) {
      if (Number.isInteger(n) && n > 0 && n < today && spoilsDaily(n, today)) throw new ApiError(409, 'run_resting', "You can't play that one yet. Its questions are in this week's daily games.");
      throw new ApiError(404, 'no_run', "We can't find that game.");
    }
    if (!warmUp && n !== today - 1 && !supporter) throw supportersOnly();
    row = (await runsOf(db, device, 'past', n))[0]
      || await newGame({ runNumber: n, attempt: 1, ids: dailyIds(n) });
  } else if (mode === 'endless') {
    const variant = body.variant ?? 'normal';
    if (!['normal', 'calm', 'rush'].includes(variant)) throw new ApiError(400, 'bad_request', 'Unknown kind of Endless.');
    if (variant === 'rush' && !supporter) throw supportersOnly();
    row = await newGame({ runNumber: 0, attempt: await nextAttempt(db, device, mode), variant, ids: endlessIds(today, variant) });
  } else if (mode === 'beyond') {
    if (!supporter) throw supportersOnly();
    const set = body.run;
    if (!Number.isInteger(set) || set < 1 || set > beyondOut(body.date)) throw new ApiError(404, 'no_run', "That set isn't out yet.");
    const tries = await runsOf(db, device, 'beyond', set);
    const last = tries[tries.length - 1];
    if (last && (last.status === 'playing' || last.status === 'escaped' || tries.length >= BEYOND_TRIES)) row = last;
    else row = await newGame({ runNumber: set, attempt: tries.length + 1, ids: beyondIds(set) });
  } else if (typeof mode === 'string' && Object.hasOwn(GAMES, mode)) {
    const game = GAMES[mode];
    const { state, days } = accessTo(mode, today, supporter);
    if (state === 'next' || state === 'hidden') throw new ApiError(403, 'not_out', state === 'next' ? `This mode is free ${inDays(days)}.` : "This mode isn't out yet.");
    const going = game.resumes ? await db.prepare("SELECT * FROM runs WHERE device_id = ? AND mode = ? AND status = 'playing' ORDER BY attempt DESC LIMIT 1").bind(device, mode).first() : null;
    row = going || await newGame({ runNumber: 0, attempt: await nextAttempt(db, device, mode), ...game.deal(today, state === 'free-set') });
  } else {
    throw new ApiError(400, 'bad_request', 'Unknown kind of game.');
  }
  return { run: await present(db, row, supporter, now) };
}

const limitMs = (row) => {
  if (GAMES[row.mode]) return GAMES[row.mode].limit(JSON.parse(row.state).index, extraOf(row));
  const seconds = timersFor(row.mode, row.variant)(Math.min(JSON.parse(row.state).index, 9));
  return seconds === null ? null : seconds * 1000;
};
const deadline = (row) => {
  const ms = limitMs(row);
  return ms === null || row.asked_at === null ? Infinity : row.asked_at + ms + (row.pause_used ? PAUSE_MS : 0);
};

async function runOut(db, row, now) {
  const { run } = revive(row, { now });
  run.timeout();
  const saved = await save(db, row, finishedPatch(run, now));
  log('run_ended', { mode: row.mode, variant: row.variant, status: 'outoffuel', safe: run.state.safeCount });
  return saved;
}

/** Shows the current question. The clock starts the first time it is asked for; asking again just reads it. */
export async function askQuestion(db, device, id, now) {
  let row = await ownRun(db, device, id);
  const supporter = await isSupporter(db, device);
  if (row.status !== 'playing') return { run: await present(db, row, supporter, now) };
  if (now > deadline(row) + GRACE_MS) {
    row = await runOut(db, row, now);
    return { run: await present(db, row, supporter, now) };
  }
  const game = GAMES[row.mode];
  const extra = extraOf(row);
  if (extra.offer) return { run: await present(db, row, supporter, now), offer: true }; // Take the Exit: choose first
  if (row.asked_at === null) {
    const { run } = revive(row, { now });
    if (game?.needsTrap && !extra.trap) return { run: await present(db, row, supporter, now), trapFor: run.current().prompt };
    if (game) row = { ...row, extra: JSON.stringify({ ...extra, ...game.ask(run.current(), run.state.index, extra) }) };
    row = await save(db, row, { asked_at: now });
  }
  const { run, questions } = revive(row, { now });
  const limit = limitMs(row);
  return {
    run: view(row, run, questions),
    question: {
      prompt: run.current().prompt,
      limit: limit === null ? null : limit / 1000,
      left: limit === null ? null : Math.min(limit, Math.max(0, deadline(row) - now)),
      ...(game ? game.show(extraOf(row)) : {}),
    },
  };
}

function logEnd(row, run) {
  if (row.status !== 'playing') log('run_ended', { mode: row.mode, variant: row.variant, status: row.status, safe: run.state.safeCount });
}

/** The names the reveal animation needs, and no more. */
function revealFor(q, res) {
  const top = q.top3.map((e) => e.answer);
  const names = [...top, ...q.used.map((e) => e.answer)];
  // Places below the banned ones are our best guess, from the order the list is written in.
  const place = 1 + names.indexOf(res.answer);
  const rank = res.result === 'banned' ? res.rank : place > 0 && place <= 10 ? place : null;
  return { top, rank, rows: rank ? names.slice(0, Math.max(rank + 1, 8)) : top };
}

/** `onNew({ questionId, input })` hears about a word that's on no list, so it can be checked for next time. */
export async function answer(db, device, id, body, now, { onNew = () => {} } = {}) {
  let row = await ownRun(db, device, id);
  const supporter = await isSupporter(db, device);
  const input = body.input;
  if (typeof input !== 'string' || input.length > 80) throw new ApiError(400, 'bad_request', 'That answer is too long.');
  if (body.index !== JSON.parse(row.state).index || row.status !== 'playing') throw new ApiError(409, 'run_moved_on', 'That game moved on in another tab.');
  if (row.asked_at === null) throw new ApiError(409, 'not_asked', 'Ask for the question first.');
  if (now > deadline(row) + GRACE_MS) {
    row = await runOut(db, row, now);
    return { result: 'late', run: await present(db, row, supporter, now) };
  }

  const { run, questions } = revive(row, { blocked: await blockedFor(db, row), now, learned: await learnedNow(db, row, row.asked_at) });
  const q = run.current();
  if (body.none === true) {
    // "Did you mean…?" No, they meant what they typed. Nothing is lost, but it may be a word we're missing.
    if (matchAnswer(input, q).result === 'unclear') onNew({ questionId: q.id, input });
    return { result: 'noted' };
  }
  const game = GAMES[row.mode];
  const extra = extraOf(row);
  if (game?.judge) {
    // Games played by tapping a word judge themselves.
    const { extra: next, ...res } = game.judge({ run, q, extra, body });
    row = await save(db, { ...row, extra: JSON.stringify({ ...extra, ...next }) }, finishedPatch(run, now));
    logEnd(row, run);
    return { ...res, run: view(row, run, questions) };
  }
  let as;
  if (body.as !== undefined) {
    // "Did you mean…?" may only pick something this very input was offered.
    const offered = matchAnswer(input, q).candidates || [];
    as = offered.find((c) => c.word === body.as || c.answer === body.as)?.answer;
    if (!as) throw new ApiError(400, 'bad_request', 'That was not one of the choices.');
  }
  const special = game?.check?.({ q, extra, input, as });
  if (special?.result === 'lost') return special;
  if (special?.result === 'trapped') {
    run.fail(input, special);
    row = await save(db, row, finishedPatch(run, now));
    logEnd(row, run);
    return { ...special, reveal: null, run: view(row, run, questions) };
  }
  const res = run.submit(input, as ? { as } : {});
  if (res.result === 'unclear' && game?.offers) {
    res.candidates = game.offers(res.candidates, extra);
    if (!res.candidates.length) return { result: 'lost', letters: [] };
  }

  if (res.result === 'empty') return { result: 'empty' };
  if (res.result === 'unclear') {
    const pause = !row.pause_used && limitMs(row) !== null;
    if (pause) await save(db, row, { pause_used: 1 });
    return { result: 'unclear', candidates: res.candidates.map((c) => c.word), pause };
  }
  if (res.result === 'blocked') return { result: 'blocked', answer: res.answer };
  if (res.result === 'deadend') {
    await save(db, row, { state: JSON.stringify(run.state), ...(game?.crash ? { extra: JSON.stringify({ ...extra, ...game.crash(extra) }) } : {}) });
    onNew({ questionId: q.id, input });
    return { result: 'deadend' };
  }

  if (game?.after) row = { ...row, extra: JSON.stringify({ ...extra, ...game.after({ res, extra, index: run.state.index, spent: now - row.asked_at - (row.pause_used ? PAUSE_MS : 0) }) }) };
  row = await save(db, row, finishedPatch(run, now));
  logEnd(row, run);
  const real = res.road === 'secret' ? await realOdds(db, q.id, res.answer) : null;
  const odds = res.road === 'secret' ? formatOdds(real?.odds ?? secretOdds(q, res.answer)) : null;
  return {
    result: res.result, answer: res.answer, rank: res.rank, road: res.road, odds, oddsReal: !!real,
    reveal: revealFor(q, res), run: await addRealOdds(db, view(row, run, questions, { hide: await mustHide(db, row, supporter) })),
  };
}

/** The browser's timer reached zero. Giving up early is allowed; staying late is not. */
export async function timeUp(db, device, id, now) {
  let row = await ownRun(db, device, id);
  if (row.status === 'playing' && row.asked_at !== null && limitMs(row) !== null) row = await runOut(db, row, now);
  return { run: await present(db, row, await isSupporter(db, device), now) };
}

/** Take the Exit: leave with the stars, or drive on and risk them. */
export async function chooseRoad(db, device, id, body, now) {
  let row = await ownRun(db, device, id);
  const extra = extraOf(row);
  // The index stops a repeated tap from answering the next offer.
  if (row.status !== 'playing' || !extra.offer || body.index !== JSON.parse(row.state).index) throw new ApiError(409, 'run_moved_on', 'That game moved on in another tab.');
  if (typeof body.leave !== 'boolean') throw new ApiError(400, 'bad_request', 'Choose to stop or keep going.');
  const { run, questions } = revive(row, { now });
  if (body.leave) run.bank();
  row = await save(db, { ...row, extra: JSON.stringify({ ...extra, offer: false }) }, finishedPatch(run, now));
  logEnd(row, run);
  return { run: view(row, run, questions) };
}

/** Set the Trap: the friend's word. It has to be an answer that would have been safe. */
export async function setTrap(db, device, id, body, now) {
  let row = await ownRun(db, device, id);
  const extra = extraOf(row);
  if (row.status !== 'playing' || !GAMES[row.mode]?.needsTrap || extra.trap || row.asked_at !== null || body.index !== JSON.parse(row.state).index) throw new ApiError(409, 'run_moved_on', 'That game moved on in another tab.');
  if (typeof body.input !== 'string' || body.input.length > 80) throw new ApiError(400, 'bad_request', 'That word is too long.');
  const { run, questions } = revive(row, { now, learned: await learnedNow(db, row, now) });
  const m = body.as === undefined ? matchAnswer(body.input, run.current()) : null;
  let word = m?.result === 'safe' ? m.answer : null;
  if (!m) word = (matchAnswer(body.input, run.current()).candidates || []).find((c) => (c.word === body.as || c.answer === body.as) && !c.banned)?.answer ?? null;
  if (!word) {
    if (m?.result === 'unclear') return { result: 'unclear', candidates: m.candidates.map((c) => c.word) };
    return { result: m && m.result !== 'banned' ? m.result : 'banned' };
  }
  row = await save(db, row, { extra: JSON.stringify({ ...extra, trap: word }) });
  return { result: 'set', answer: word, run: view(row, run, questions) };
}

/** "Show me the answers": gives up any redemption runs left today. */
export async function revealAnswers(db, device, id, now) {
  let row = await ownRun(db, device, id);
  if (row.mode !== 'daily' || !CAUGHT.has(row.status)) throw new ApiError(409, 'nothing_to_show', 'There is nothing to show yet.');
  const playing = (await runsOf(db, device, 'redemption', row.run_number)).some((r) => r.status === 'playing');
  if (playing) throw new ApiError(409, 'redemption_going', 'Finish your extra try first.');
  if (!row.revealed) row = await save(db, row, { revealed: 1 });
  return { run: await present(db, row, await isSupporter(db, device), now) };
}

/* ---------- State for the pages ---------- */

const brief = (row) => (row ? { status: row.status, safeCount: JSON.parse(row.state).safeCount } : null);

export async function stateFor(db, device, date, now, { modeLimit = null } = {}) {
  const today = runNumberFor(date, now);
  const supporter = await isSupporter(db, device);
  const rows = device ? (await db.prepare(
    `SELECT * FROM runs WHERE device_id = ? AND (
       (mode IN ('daily', 'redemption') AND run_number = ?) OR mode IN ('past', 'beyond')) ORDER BY attempt`,
  ).bind(device, today).all()).results : [];
  const of = (mode, n) => rows.filter((r) => r.mode === mode && r.run_number === n);
  const daily = of('daily', today)[0] || null;
  const redemptions = of('redemption', today);
  const lastRedemption = redemptions.filter((r) => r.status !== 'playing').pop();
  const yesterday = today === 1 ? 0 : today - 1;
  const show = (row) => (row ? present(db, row, supporter, now) : null);
  const beyond = [];
  for (let n = beyondOut(date); n >= 1; n--) {
    const tries = of('beyond', n);
    beyond.push({ run: n, tries: tries.length, limit: BEYOND_TRIES, playing: tries.some((t) => t.status === 'playing'), best: tries.reduce((m, t) => Math.max(m, JSON.parse(t.state).safeCount), 0), escaped: tries.some((t) => t.status === 'escaped') });
  }
  return {
    today,
    supporter,
    /** Mode games left today: { limit, left }, or null when there's no limit. */
    games: modeLimit === null || supporter ? null : { limit: modeLimit, left: Math.max(0, modeLimit - await modeGames(db, device, today)) },
    daily: await show(daily),
    redemption: { ...redemptionState(daily, redemptions, supporter), last: await show(lastRedemption) },
    yesterday: { run: yesterday, ...(await show(of('past', yesterday)[0]) ? { played: await show(of('past', yesterday)[0]) } : { played: null }) },
    past: pastRuns(today).slice(0, 400).map((n) => ({ run: n, played: brief(of('past', n)[0]) })),
    beyond,
  };
}

/** Nightly tidy-up, matching what the privacy page promises. */
export async function tidy(db, now) {
  const DAY = 24 * 60 * 60 * 1000;
  const res = await db.batch([
    db.prepare("DELETE FROM runs WHERE mode NOT IN ('daily', 'redemption', 'past', 'beyond') AND created_at < ?").bind(now - 7 * DAY),
    db.prepare('DELETE FROM runs WHERE created_at < ?').bind(now - 30 * DAY),
    db.prepare("DELETE FROM purchases WHERE status = 'pending' AND created_at < ?").bind(now - 7 * DAY),
  ]);
  log('tidied', { endless: res[0].meta.changes, runs: res[1].meta.changes, checkouts: res[2].meta.changes });
}
