import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeDb } from './helpers/d1.js';
import { startRun, askQuestion, answer, timeUp, tidy, stateFor } from '../server/runs.js';
import { scoresFor, countAnswers, realOdds, giveThought, readScore, MIN_PLAYERS, MIN_ANSWERS } from '../server/scores.js';
import { showPlate, removePlate, reportPlate, tidyPlates, REPORTS_TO_HIDE } from '../server/plates.js';
import { questionsFor, dailyIds } from '../server/content.js';

console.log = () => {};
const DAY = 24 * 60 * 60 * 1000;
const T0 = Date.UTC(2027, 0, 20, 12); // run 25
const DATE = '2027-01-20';
const dev = (n) => n.toString(16).padStart(32, '0');
const refuses = (promise, code) => assert.rejects(promise, (e) => { assert.equal(e.code, code); return true; });
const safe = (q) => q.used[4].answer;
const top = (q) => q.top3[0].answer;

/** Plays a daily run with `good` safe answers, then a top-three one. */
async function daily(db, device, good, now = T0) {
  const { run } = await startRun(db, device, { date: DATE, mode: 'daily' }, now);
  const qs = questionsFor(dailyIds(25));
  for (let i = 0; i <= Math.min(good, 9); i++) {
    await askQuestion(db, device, run.id, now);
    await answer(db, device, run.id, { input: i < good ? safe(qs[i]) : top(qs[i]), index: i }, now + 500);
  }
  return run.id;
}
const crowd = (db, score, players, run = 25) => db.prepare('INSERT INTO day_scores VALUES (?, ?, ?)').bind(run, score, players).run();
const look = (db, device, now = T0) => scoresFor(db, device, DATE, now);

test('a finished daily run is counted once, and nothing else is', async () => {
  const db = makeDb();
  const id = await daily(db, dev(1), 3);
  await timeUp(db, dev(1), id, T0 + 1000);
  const red = (await startRun(db, dev(1), { date: DATE, mode: 'redemption' }, T0)).run;
  await askQuestion(db, dev(1), red.id, T0);
  await timeUp(db, dev(1), red.id, T0);
  const endless = (await startRun(db, dev(1), { date: DATE, mode: 'endless' }, T0)).run;
  await askQuestion(db, dev(1), endless.id, T0);
  await timeUp(db, dev(1), endless.id, T0);
  const rows = db.sql.prepare('SELECT * FROM day_scores').all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].players, 1);
  assert.equal(readScore(rows[0].score).safe, 3);
  // Later changes to the same run leave the count alone.
  await db.prepare('UPDATE runs SET revealed = 1, score = score WHERE id = ?').bind(id).run();
  assert.equal(db.sql.prepare('SELECT SUM(players) AS n FROM day_scores').get().n, 1);
});

test('a run that ends on the clock counts too', async () => {
  const db = makeDb();
  const { run } = await startRun(db, dev(1), { date: DATE, mode: 'daily' }, T0);
  await askQuestion(db, dev(1), run.id, T0);
  await timeUp(db, dev(1), run.id, T0 + 100);
  assert.deepEqual({ ...db.sql.prepare('SELECT score, players FROM day_scores').get() }, { score: 0, players: 1 });
});

test('"You beat X%" stays an estimate until enough people have played', async () => {
  const db = makeDb();
  await daily(db, dev(1), 3);
  let s = await look(db, dev(1));
  assert.equal(s.you.beat, null);
  assert.equal(s.spread, null);
  await crowd(db, 100, MIN_PLAYERS - 11);
  await crowd(db, 900, 10);
  s = await look(db, dev(1));
  assert.equal(s.you.players, MIN_PLAYERS);
  assert.equal(s.you.rank, 11);
  assert.equal(s.you.beat, Math.floor(((MIN_PLAYERS - 11) / (MIN_PLAYERS - 1)) * 100));
  assert.equal(s.spread.today, true);
  assert.equal(s.spread.shares.find((d) => d.id === 'pass').share, Math.round(1000 / MIN_PLAYERS));
});

test('the chart falls back to yesterday early in the day', async () => {
  const db = makeDb();
  await crowd(db, 1000, 60, 24);
  const s = await look(db, null);
  assert.equal(s.spread.today, false);
  assert.equal(s.spread.shares.at(-1).share, 100);
});

test('a perfect score with every star still reads as 10', () => {
  assert.deepEqual(readScore(1110), { safe: 10, stars: 10 });
  assert.deepEqual(readScore(999), { safe: 9, stars: 9 });
});

test('the leaderboard shows only players who asked, best first, and no device numbers', async () => {
  const db = makeDb();
  await daily(db, dev(1), 2);
  await daily(db, dev(2), 5);
  await daily(db, dev(3), 7);
  await showPlate(db, dev(1), { plate: 'Two_2', ok: 'self' }, T0);
  await showPlate(db, dev(2), { plate: 'Five5', ok: 'parent' }, T0);
  const s = await look(db, dev(1));
  assert.deepEqual(s.board.map((r) => [r.plate, r.rank, r.safe, r.you]), [['Five5', 2, 5, false], ['Two_2', 3, 2, true]]);
  assert.ok(!JSON.stringify(s).includes(dev(2)));
  await removePlate(db, dev(1));
  assert.equal((await look(db, dev(1))).board.length, 1);
});

test('a plate needs a finished game, someone to agree, and a name that is allowed and free', async () => {
  const db = makeDb();
  await refuses(showPlate(db, dev(1), { plate: 'Mush_1', ok: 'self' }, T0), 'play_first');
  await daily(db, dev(1), 1);
  await daily(db, dev(2), 1);
  await refuses(showPlate(db, dev(1), { plate: 'Mush_1' }, T0), 'not_agreed');
  for (const plate of ['sh1t22', 'admin1', 'Swerved_1', 'jo07123456', 'nonumber', '<b>1</b>', null]) await refuses(showPlate(db, dev(1), { plate, ok: 'self' }, T0), 'bad_name');
  await showPlate(db, dev(1), { plate: 'Mush_1', ok: 'self' }, T0);
  await refuses(showPlate(db, dev(2), { plate: 'MUSH_1', ok: 'self' }, T0), 'name_taken');
  await showPlate(db, dev(1), { plate: 'Mush_2' }, T0); // agreed before
  assert.equal((await look(db, dev(1))).you.plate.name, 'Mush_2');
  await showPlate(db, dev(2), { plate: 'mush_1', ok: 'self' }, T0);
  // Which of the two agreed is a child's age, so it's nowhere in the row.
  assert.deepEqual(Object.keys(db.sql.prepare('SELECT * FROM plates').get()).sort(), ['agreed_at', 'device_id', 'plate', 'plate_key', 'status']);
});

test('enough different reports hide a name, and it cannot come straight back', async () => {
  const db = makeDb();
  for (let i = 1; i <= REPORTS_TO_HIDE + 1; i++) await daily(db, dev(i), 1);
  await showPlate(db, dev(1), { plate: 'Mean_1', ok: 'self' }, T0);
  await refuses(reportPlate(db, dev(99), { plate: 'Mean_1' }, T0), 'play_first');
  await reportPlate(db, dev(1), { plate: 'Mean_1' }, T0); // your own doesn't count
  for (let i = 0; i < 5; i++) await reportPlate(db, dev(2), { plate: 'mean_1' }, T0);
  assert.equal((await look(db, dev(1))).board.length, 1);
  for (let i = 3; i <= REPORTS_TO_HIDE + 1; i++) await reportPlate(db, dev(i), { plate: 'Mean_1' }, T0);
  const s = await look(db, dev(1));
  assert.equal(s.board.length, 0);
  assert.equal(s.you.plate.hidden, true);
  await removePlate(db, dev(1));
  await refuses(showPlate(db, dev(1), { plate: 'MEAN_1', ok: 'self' }, T0), 'bad_name');
  await showPlate(db, dev(1), { plate: 'Nice_1', ok: 'self' }, T0);
  assert.equal((await look(db, dev(1))).board.length, 1);
});

test('a name the owner has checked stays up whatever the reports say', async () => {
  const db = makeDb();
  for (let i = 1; i <= REPORTS_TO_HIDE + 1; i++) await daily(db, dev(i), 1);
  await showPlate(db, dev(1), { plate: 'Fine_1', ok: 'self' }, T0);
  await db.prepare("UPDATE plates SET status = 'checked'").run();
  for (let i = 2; i <= REPORTS_TO_HIDE + 1; i++) await reportPlate(db, dev(i), { plate: 'Fine_1' }, T0);
  assert.equal((await look(db, dev(1))).board.length, 1);
});

test('answers are added up once a day is over, and only once', async () => {
  const db = makeDb();
  await daily(db, dev(1), 2);
  await daily(db, dev(2), 1);
  const [q0, q1] = questionsFor(dailyIds(25));
  const count = (q, a) => db.sql.prepare('SELECT players FROM answer_counts WHERE question_id = ? AND answer = ?').get(q.id, a)?.players;
  await countAnswers(db, T0 + DAY);
  assert.equal(count(q0, safe(q0)), undefined, 'still going somewhere on Earth');
  await countAnswers(db, T0 + 2 * DAY);
  await countAnswers(db, T0 + 3 * DAY);
  assert.equal(count(q0, safe(q0)), 2);
  assert.equal(count(q1, safe(q1)), 1);
  assert.equal(count(q1, top(q1)), 1);
});

test('odds become real once a question has enough answers', async () => {
  const db = makeDb();
  const q = questionsFor(dailyIds(25)).find((x) => x.secret.length);
  const put = (a, n) => db.prepare('INSERT INTO answer_counts VALUES (?, ?, ?)').bind(q.id, a, n).run();
  await put(q.top3[0].answer, MIN_ANSWERS - 10);
  assert.equal(await realOdds(db, q.id, q.secret[0].answer), null);
  await put(q.secret[0].answer, 10);
  assert.deepEqual(await realOdds(db, q.id, q.secret[0].answer), { odds: MIN_ANSWERS / 10, real: true });
  assert.deepEqual(await realOdds(db, q.id, 'Nobody said this'), { odds: MIN_ANSWERS, real: true });
});

test('first thoughts: one a day, about a question the player has not met, kept only as a total', async () => {
  const db = makeDb();
  assert.equal((await look(db, dev(1))).thought, null);
  await daily(db, dev(1), 1);
  const { thought } = await look(db, dev(1));
  assert.deepEqual((await look(db, dev(1))).thought, thought, 'the same one each time');
  for (const n of [24, 25, 26, 27]) assert.ok(!dailyIds(n).includes(thought.id));
  const [q] = questionsFor([thought.id]);
  await refuses(giveThought(db, dev(1), { date: DATE, id: dailyIds(25)[0], input: 'x' }, T0), 'no_thought');
  await refuses(giveThought(db, dev(2), { date: DATE, id: thought.id, input: 'x' }, T0), 'no_thought');
  await giveThought(db, dev(1), { date: DATE, id: thought.id, input: top(q).toLowerCase() }, T0);
  await giveThought(db, dev(1), { date: DATE, id: thought.id, input: safe(q) }, T0);
  assert.deepEqual(db.sql.prepare('SELECT * FROM first_thoughts').all().map((r) => ({ ...r })), [{ question_id: q.id, answer: top(q), players: 1 }]);
  assert.equal((await look(db, dev(1))).thought, null);
  // The daily result itself is untouched.
  assert.equal((await stateFor(db, dev(1), DATE, T0)).daily.summary.safeCount, 1);
});

test('a first thought on no list goes to the word check, not the count', async () => {
  const db = makeDb();
  await daily(db, dev(1), 1);
  const { thought } = await look(db, dev(1));
  let heard = null;
  await giveThought(db, dev(1), { date: DATE, id: thought.id, input: 'zzqxv blorp' }, T0, { onNew: (w) => { heard = w; } });
  assert.deepEqual(heard, { questionId: thought.id, input: 'zzqxv blorp' });
  assert.equal(db.sql.prepare('SELECT COUNT(*) AS n FROM first_thoughts').get().n, 0);
});

test('the nightly tidy keeps the 30-day promise', async () => {
  const db = makeDb();
  await daily(db, dev(1), 1);
  await showPlate(db, dev(1), { plate: 'Mush_1', ok: 'self' }, T0);
  const left = (t) => db.sql.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get().n;
  await tidy(db, T0 + 29 * DAY); await tidyPlates(db, T0 + 29 * DAY);
  assert.deepEqual([left('runs'), left('plates')], [1, 1]);
  await tidy(db, T0 + 31 * DAY); await tidyPlates(db, T0 + 31 * DAY);
  assert.deepEqual([left('runs'), left('plates')], [0, 0]);
  assert.equal(left('day_scores'), 1, 'totals stay');
});
