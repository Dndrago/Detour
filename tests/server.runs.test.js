import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeDb } from './helpers/d1.js';
import { noonOf, dateOf } from './helpers/days.js';
import { startRun, askQuestion, answer, timeUp, revealAnswers, stateFor, tidy } from '../server/runs.js';
import { questionsFor, dailyIds, pastRuns, setIndex, beyondOut, beyondIds, endlessIds, runNumberFor } from '../server/content.js';

console.log = () => {}; // the server's own logs
const DAY = 24 * 60 * 60 * 1000;
const DEV = 'a'.repeat(32);
const OTHER = 'b'.repeat(32);
const T0 = noonOf(25);
const DATE = dateOf(25);

async function makeSupporter(db, device = DEV) {
  await db.prepare("INSERT INTO purchases (id, code, status, device_id, amount, currency, created_at, paid_at) VALUES ('p', 'ABCDEFGHJKMN', 'paid', ?, 499, 'gbp', 1, 1)").bind(device).run();
  await db.prepare("INSERT INTO purchase_devices VALUES ('p', ?, 1)").bind(device).run();
}
const refuses = (promise, code) => assert.rejects(promise, (e) => { assert.equal(e.code, code); return true; });

/** Plays from the current question. `pick(q, i)` gives the answer; stops when the run ends. */
async function play(db, id, ids, pick, now = T0) {
  const qs = questionsFor(ids);
  let last;
  for (let i = 0; i < qs.length; i++) {
    await askQuestion(db, DEV, id, now);
    last = await answer(db, DEV, id, { input: pick(qs[i], i), index: i }, now + 1000);
    if (last.run?.status !== 'playing') return last;
  }
  return last;
}
const safe = (q) => q.used[4].answer;
const top = (q) => q.top3[0].answer;

test('daily run: one a day, all safe leaves the city', async () => {
  const db = makeDb();
  const { run } = await startRun(db, DEV, { date: DATE, mode: 'daily' }, T0);
  const end = await play(db, run.id, dailyIds(25), safe);
  assert.equal(end.run.status, 'escaped');
  assert.equal(end.run.summary.safeCount, 10);
  const again = await startRun(db, DEV, { date: DATE, mode: 'daily' }, T0);
  assert.equal(again.run.id, run.id);
  assert.equal(again.run.status, 'escaped');
});

test('a question never carries its answers, and a losing one stays hidden while redemption is open', async () => {
  const db = makeDb();
  const { run } = await startRun(db, DEV, { date: DATE, mode: 'daily' }, T0);
  const asked = await askQuestion(db, DEV, run.id, T0);
  assert.deepEqual(Object.keys(asked.question).sort(), ['left', 'limit', 'prompt']);
  const end = await play(db, run.id, dailyIds(25), top);
  assert.equal(end.run.status, 'gridlocked');
  assert.equal(end.run.caught.hidden, true);
  assert.equal(end.run.caught.top, undefined);
  const s = await stateFor(db, DEV, DATE, T0);
  assert.equal(s.redemption.left, 1);
  assert.equal(s.daily.caught.hidden, true);
  assert.ok(s.daily.summary.answers.every((a) => a.top === undefined), 'nor does any other question give its answers away');
});

test('redemption: one free, three with supporters, earlier answers blocked', async () => {
  const db = makeDb();
  const daily = (await startRun(db, DEV, { date: DATE, mode: 'daily' }, T0)).run;
  await refuses(startRun(db, DEV, { date: DATE, mode: 'redemption' }, T0), 'no_redemption');
  await play(db, daily.id, dailyIds(25), (q, i) => (i === 0 ? safe(q) : top(q)));
  const red = (await startRun(db, DEV, { date: DATE, mode: 'redemption' }, T0)).run;
  await askQuestion(db, DEV, red.id, T0);
  const [q0] = questionsFor(dailyIds(25));
  assert.equal((await answer(db, DEV, red.id, { input: safe(q0), index: 0 }, T0 + 500)).result, 'blocked');
  await play(db, red.id, dailyIds(25), (q) => top(q));
  await refuses(startRun(db, DEV, { date: DATE, mode: 'redemption' }, T0), 'no_redemption');
  assert.equal((await stateFor(db, DEV, DATE, T0)).daily.caught.hidden, false);

  await makeSupporter(db);
  for (let i = 0; i < 2; i++) {
    const r = (await startRun(db, DEV, { date: DATE, mode: 'redemption' }, T0)).run;
    await play(db, r.id, dailyIds(25), (q) => q.top3[i + 1].answer);
  }
  await refuses(startRun(db, DEV, { date: DATE, mode: 'redemption' }, T0), 'no_redemption');
  const s = await stateFor(db, DEV, DATE, T0);
  assert.equal(s.daily.summary.safeCount, 1, 'the daily result never changes');
});

test('asking to see the answers gives up redemption', async () => {
  const db = makeDb();
  const { run } = await startRun(db, DEV, { date: DATE, mode: 'daily' }, T0);
  await refuses(revealAnswers(db, DEV, run.id, T0), 'nothing_to_show');
  await play(db, run.id, dailyIds(25), top);
  const shown = await revealAnswers(db, DEV, run.id, T0);
  assert.equal(shown.run.caught.top.length, 3);
  assert.deepEqual(shown.run.summary.answers[0].top, questionsFor(dailyIds(25))[0].top3.map((e) => e.answer));
  await refuses(startRun(db, DEV, { date: DATE, mode: 'redemption' }, T0), 'no_redemption');
});

test('the server keeps the clock: late answers lose, refreshing gives no extra time', async () => {
  const db = makeDb();
  const { run } = await startRun(db, DEV, { date: DATE, mode: 'daily' }, T0);
  await refuses(answer(db, DEV, run.id, { input: 'x', index: 0 }, T0), 'not_asked');
  await askQuestion(db, DEV, run.id, T0);
  assert.equal((await askQuestion(db, DEV, run.id, T0 + 6000)).question.left, 9000);
  const [q] = questionsFor(dailyIds(25));
  const late = await answer(db, DEV, run.id, { input: safe(q), index: 0 }, T0 + 18000);
  assert.equal(late.result, 'late');
  assert.equal(late.run.status, 'outoffuel');
});

test('"Did you mean" pauses the clock once, and only its own choices are accepted', async () => {
  const db = makeDb();
  const { run } = await startRun(db, DEV, { date: DATE, mode: 'daily' }, T0);
  await askQuestion(db, DEV, run.id, T0);
  const [q] = questionsFor(dailyIds(25));
  const word = [...q.used, ...q.top3].map((e) => e.answer).find((w) => /^[A-Za-z]{7,}$/.test(w));
  const typo = word.slice(0, 3) + word[4] + word[3] + word.slice(5);
  const first = await answer(db, DEV, run.id, { input: typo, index: 0 }, T0 + 1000);
  assert.equal(first.result, 'unclear');
  assert.equal(first.pause, true);
  assert.equal((await answer(db, DEV, run.id, { input: typo, index: 0 }, T0 + 2000)).pause, false);
  await refuses(answer(db, DEV, run.id, { input: typo, index: 0, as: 'Not offered' }, T0 + 2500), 'bad_request');
  assert.equal((await askQuestion(db, DEV, run.id, T0 + 3000)).question.left, 15000);
  assert.ok(['safe', 'banned'].includes((await answer(db, DEV, run.id, { input: typo, index: 0, as: word }, T0 + 17000)).result));
});

test('runs belong to one device, and a double tap counts once', async () => {
  const db = makeDb();
  const { run } = await startRun(db, DEV, { date: DATE, mode: 'daily' }, T0);
  await refuses(askQuestion(db, OTHER, run.id, T0), 'no_run');
  await refuses(timeUp(db, null, run.id, T0), 'no_run');
  await askQuestion(db, DEV, run.id, T0);
  const [q] = questionsFor(dailyIds(25));
  const both = await Promise.allSettled([1, 2].map(() => answer(db, DEV, run.id, { input: safe(q), index: 0 }, T0 + 500)));
  assert.deepEqual(both.map((b) => b.status).sort(), ['fulfilled', 'rejected']);
  assert.equal((await stateFor(db, DEV, DATE, T0)).daily.safeCount, 1);
});

test('paid modes stay shut for everyone but supporters', async () => {
  const db = makeDb();
  await refuses(startRun(db, DEV, { date: DATE, mode: 'beyond', run: 1 }, T0), 'supporters_only');
  await refuses(startRun(db, DEV, { date: DATE, mode: 'endless', variant: 'rush' }, T0), 'supporters_only');
  await refuses(startRun(db, DEV, { date: DATE, mode: 'past', run: 20 }, T0), 'supporters_only');
  assert.ok((await startRun(db, DEV, { date: DATE, mode: 'past', run: 24 }, T0)).run.id, 'yesterday is free');
  assert.ok((await startRun(db, DEV, { date: DATE, mode: 'endless', variant: 'calm' }, T0)).run.id, 'no timer is free');
});

test('a past run never shares its questions with today or tomorrow', async () => {
  for (let today = 2; today < 60; today++) {
    for (const n of pastRuns(today)) if (n !== today - 1) assert.ok(![setIndex(today), setIndex(today + 1)].includes(setIndex(n)), `run ${n} on day ${today}`);
    const soon = new Set([today, today + 1].flatMap(dailyIds));
    assert.ok(!endlessIds(today, 'normal').some((id) => soon.has(id)));
  }
  const db = makeDb();
  await makeSupporter(db);
  await refuses(startRun(db, DEV, { date: DATE, mode: 'past', run: 16 }, T0), 'run_resting');
});

test('an answer comes back with its place only when it is in the top 10', async () => {
  const db = makeDb();
  const { run } = await startRun(db, DEV, { date: DATE, mode: 'endless' }, T0);
  const ids = JSON.parse(db.sql.prepare('SELECT question_ids FROM runs WHERE id = ?').get(run.id).question_ids);
  const qs = questionsFor(ids);
  const say = async (index, input) => { const at = T0 + index * 20000; await askQuestion(db, DEV, run.id, at); return (await answer(db, DEV, run.id, { input, index }, at + 500)).reveal; };
  assert.equal((await say(0, qs[0].used[0].answer)).rank, 4);
  assert.equal((await say(1, qs[1].used[6].answer)).rank, 10);
  assert.equal((await say(2, qs[2].used[7].answer)).rank, null);
  assert.equal((await say(3, qs[3].top3[1].answer)).rank, 2);
});

test('Rush Hour bans the top five', async () => {
  const db = makeDb();
  await makeSupporter(db);
  const { run } = await startRun(db, DEV, { date: DATE, mode: 'endless', variant: 'rush' }, T0);
  assert.equal((await askQuestion(db, DEV, run.id, T0)).question.limit, 10);
  const ids = JSON.parse(db.sql.prepare('SELECT question_ids FROM runs WHERE id = ?').get(run.id).question_ids);
  const [q] = questionsFor(ids);
  const res = await answer(db, DEV, run.id, { input: q.used[1].answer, index: 0 }, T0 + 500);
  assert.equal(res.result, 'banned');
  assert.equal(res.rank, 5);
});

test('Beyond the City: three tries, then closed; a new drive each week', async () => {
  const db = makeDb();
  await makeSupporter(db);
  for (let i = 0; i < 3; i++) {
    const { run } = await startRun(db, DEV, { date: DATE, mode: 'beyond', run: 1 }, T0);
    assert.equal(run.attempt, i + 1);
    const end = await play(db, run.id, beyondIds(1), (q) => q.top3[i].answer);
    assert.equal(end.run.caught.hidden, i < 2);
  }
  assert.equal((await startRun(db, DEV, { date: DATE, mode: 'beyond', run: 1 }, T0)).run.attempt, 3);
  assert.equal(beyondOut(dateOf(1)), 1);
  assert.equal(beyondOut('2027-01-05'), 2);
  await refuses(startRun(db, DEV, { date: dateOf(1), mode: 'beyond', run: 2 }, noonOf(1)), 'no_run');
});

test('a changed clock cannot open another day', () => {
  assert.equal(runNumberFor(DATE, T0), 25);
  for (const d of ['2027-01-20', '2027-01-24', 'tomorrow', undefined]) assert.throws(() => runNumberFor(d, T0));
});

test('nightly tidy keeps what the privacy page says', async () => {
  const db = makeDb();
  await startRun(db, DEV, { date: DATE, mode: 'endless' }, T0);
  await startRun(db, DEV, { date: DATE, mode: 'daily' }, T0);
  const left = () => db.sql.prepare('SELECT mode FROM runs ORDER BY mode').all().map((r) => r.mode);
  await tidy(db, T0 + 6 * DAY); assert.deepEqual(left(), ['daily', 'endless']);
  await tidy(db, T0 + 8 * DAY); assert.deepEqual(left(), ['daily']);
  await tidy(db, T0 + 396 * DAY); assert.deepEqual(left(), []);
});
