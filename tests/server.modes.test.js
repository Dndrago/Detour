import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeDb } from './helpers/d1.js';
import { startRun, askQuestion, answer, chooseRoad, setTrap, timeUp, stateFor } from '../server/runs.js';
import { questionsFor } from '../server/content.js';
import { badRoads, potAfter, LIE_FROM, SAME_CRASHES, GAP_START, FLAT_QUESTIONS, FAIR, usesLost } from '../server/modes.js';

console.log = () => {}; // the server's own logs
const DEV = 'a'.repeat(32);
const T0 = Date.UTC(2027, 0, 20, 12);
const DATE = '2027-01-20';
const refuses = (promise, code) => assert.rejects(promise, (e) => { assert.equal(e.code, code); return true; });

async function setup(tank = true) {
  const db = makeDb();
  if (tank) {
    await db.prepare("INSERT INTO purchases (id, code, status, device_id, amount, currency, created_at, paid_at) VALUES ('p', 'ABCDEFGHJKMN', 'paid', ?, 499, 'gbp', 1, 1)").bind(DEV).run();
    await db.prepare("INSERT INTO purchase_devices VALUES ('p', ?, 1)").bind(DEV).run();
  }
  const begin = async (mode) => (await startRun(db, DEV, { date: DATE, mode }, T0)).run;
  const raw = (id) => { const r = db.sql.prepare('SELECT * FROM runs WHERE id = ?').get(id); return { ...r, extra: JSON.parse(r.extra), qs: questionsFor(JSON.parse(r.question_ids)) }; };
  return { db, begin, raw, ask: (id, t = T0) => askQuestion(db, DEV, id, t), say: (id, body, t = T0 + 1000) => answer(db, DEV, id, body, t) };
}
const topOf = (q) => q.top3.map((e) => e.answer);

test('every game mode but Take the Exit needs the paid version, and odd mode names are refused', async () => {
  const { begin, db } = await setup(false);
  for (const m of ['satnav', 'same', 'mirror', 'trap', 'flat']) await refuses(begin(m), 'tank_needed');
  for (const m of ['constructor', '__proto__', 'toString', ['exit']]) await refuses(startRun(db, DEV, { date: DATE, mode: m }, T0), 'bad_request');
});

test('Take the Exit: one free go a day, picked up again after a reload, unlimited once paid', async () => {
  const { begin, raw, ask, say, db } = await setup(false);
  assert.equal((await stateFor(db, DEV, DATE, T0)).freeLeft.exit, true);
  const run = await begin('exit');
  const { question } = await ask(run.id);
  assert.equal(question.words.length, 4);
  assert.deepEqual((await ask(run.id)).question.words, question.words, 'a reload shows the same four');
  assert.equal((await begin('exit')).id, run.id);
  await refuses(say(run.id, { input: 'zebra', index: 0 }), 'bad_request');
  const bad = question.words.find((w) => topOf(raw(run.id).qs[0]).includes(w));
  const end = await say(run.id, { input: bad, index: 0 });
  assert.equal(end.result, 'banned');
  assert.deepEqual(end.bad, [bad]);
  assert.equal(end.run.game.pot, 0);
  assert.equal((await begin('exit')).id, run.id, 'no second free go');
  assert.equal((await stateFor(db, DEV, DATE, T0)).freeLeft.exit, false);
  const paid = await setup();
  const a = await paid.begin('exit');
  await paid.ask(a.id);
  await timeUp(paid.db, DEV, a.id, T0 + 1000);
  assert.notEqual((await paid.begin('exit')).id, a.id);
});

test('Take the Exit: roads get deadlier, stars pile up, and leaving keeps them', async () => {
  const { begin, raw, ask, say, db } = await setup();
  const run = await begin('exit');
  for (let i = 0; i < 6; i++) {
    const { question } = await ask(run.id);
    const top = topOf(raw(run.id).qs[i]);
    assert.equal(question.words.filter((w) => top.includes(w)).length, badRoads(i));
    const res = await say(run.id, { input: question.words.find((w) => !top.includes(w)), index: i });
    assert.equal(res.result, 'safe');
    assert.equal(res.run.game.pot, potAfter(i + 1));
    assert.equal((await ask(run.id)).offer, true, 'no next question before choosing');
    await refuses(chooseRoad(db, DEV, run.id, { leave: false, index: i }, T0), 'run_moved_on');
    const next = await chooseRoad(db, DEV, run.id, { leave: i === 5, index: i + 1 }, T0);
    assert.equal(next.run.status, i === 5 ? 'banked' : 'playing');
    if (i === 5) assert.equal(next.run.game.pot, 21);
  }
  await refuses(chooseRoad(db, DEV, run.id, { leave: false, index: 6 }, T0), 'run_moved_on');
});

test('Lying Sat Nav: truthful until its one lie, which never shows before the run is over', async () => {
  const { begin, raw, ask, say } = await setup();
  for (let go = 0; go < 6; go++) {
    const run = await begin('satnav');
    let lies = 0;
    for (let i = 0; i < 10; i++) {
      const asked = await ask(run.id);
      assert.ok(!/"lie/.test(JSON.stringify(asked)), 'nothing hints at the lie'); // a field, not a word like "flies"
      const { qs, extra } = raw(run.id);
      const lie = topOf(qs[i]).includes(asked.question.says);
      if (lie) { lies += 1; assert.ok(i >= LIE_FROM); }
      const mine = lie ? qs[i].used[5].answer : asked.question.says;
      const res = await say(run.id, { input: mine, index: i });
      assert.equal(res.result, 'safe');
      assert.equal(res.run.game.trusted, i + 1 - lies);
      if (i === 9) { assert.equal(res.run.status, 'escaped'); assert.deepEqual(res.run.game.lied, { question: extra.lieAt + 1, word: raw(run.id).extra.lieWord, fell: false }); }
    }
    assert.equal(lies, 1);
  }
  const run = await begin('satnav');
  for (let i = 0; ; i++) {
    const { question } = await ask(run.id);
    const res = await say(run.id, { input: question.says, index: i });
    if (res.result === 'banned') { assert.equal(res.run.game.lied.fell, true); break; }
  }
});

test('Same Road: a safe match drives on, anything else is a crash, three crashes end it', async () => {
  const { begin, raw, ask, say } = await setup();
  const run = await begin('same');
  const words = async (i) => { const { question } = await ask(run.id); assert.equal(question.limit, null); const top = topOf(raw(run.id).qs[i]); return { safe: question.words.filter((w) => !top.includes(w)), bad: question.words.filter((w) => top.includes(w)) }; };
  let w = await words(0);
  assert.deepEqual([w.safe.length, w.bad.length], [4, 2]);
  await refuses(say(run.id, { input: w.safe[0], index: 0 }), 'bad_request');
  let res = await say(run.id, { input: w.safe[0], second: w.safe[0], index: 0 });
  assert.equal(res.result, 'safe');
  w = await words(1);
  res = await say(run.id, { input: w.bad[0], second: w.bad[0], index: 1 });
  assert.equal(res.result, 'both');
  assert.equal(res.run.game.spare, SAME_CRASHES - 1);
  w = await words(2);
  res = await say(run.id, { input: w.safe[0], second: w.safe[1], index: 2 });
  assert.equal(res.result, 'missed');
  assert.equal(res.run.status, 'playing');
  w = await words(3);
  res = await say(run.id, { input: w.safe[0], second: w.bad[0], index: 3 });
  assert.equal(res.run.status, 'gridlocked');
  assert.equal(res.run.summary.safeCount, 1);
});

test("Don't Look Back: the gap carries over, crashes cost it, and running out ends the run", async () => {
  const { begin, raw, ask, say } = await setup();
  const run = await begin('mirror');
  assert.equal((await ask(run.id)).question.limit, GAP_START / 1000);
  assert.equal((await say(run.id, { input: 'qqqqzzzz', index: 0 }, T0 + 1000)).result, 'deadend');
  assert.equal((await ask(run.id, T0 + 1000)).question.left, GAP_START - 2500, 'one second gone, one and a half lost');
  await say(run.id, { input: raw(run.id).qs[0].used[4].answer, index: 0 }, T0 + 10000);
  const next = (await ask(run.id, T0 + 20000)).question;
  assert.equal(next.left, GAP_START - 1500 - 10000 + 7650);
  assert.equal((await ask(run.id, T0 + 20000 + next.left + 3000)).run.status, 'outoffuel');
});

test('Set the Trap: the word must be a safe one, stays secret, and saying it ends the run', async () => {
  const { begin, raw, ask, say, db } = await setup();
  const run = await begin('trap');
  const set = (input, index = 0) => setTrap(db, DEV, run.id, { input, index }, T0);
  const first = await ask(run.id);
  assert.ok(first.trapFor && !first.question, 'the clock waits for the trap');
  await refuses(say(run.id, { input: 'x', index: 0 }), 'not_asked');
  const [q, q2] = raw(run.id).qs;
  assert.equal((await set(q.top3[0].answer)).result, 'banned');
  assert.equal((await set('qqqqzzzz')).result, 'deadend');
  assert.equal((await set(q.used[2].answer.toLowerCase())).result, 'set');
  await refuses(set(q.used[3].answer), 'run_moved_on');
  const asked = await ask(run.id);
  assert.ok(!JSON.stringify(asked).includes(q.used[2].answer), 'the trap is not in what the player gets');
  assert.equal((await say(run.id, { input: q.used[6].answer, index: 0 })).result, 'safe');
  assert.equal((await ask(run.id)).trapFor, q2.prompt);
  await set(q2.used[1].answer, 1);
  await ask(run.id);
  const end = await say(run.id, { input: q2.used[1].answer, index: 1 });
  assert.equal(end.result, 'trapped');
  assert.equal(end.run.status, 'gridlocked');
  assert.equal(end.run.game.trap, q2.used[1].answer);
  assert.equal(end.run.summary.endedOn.answer, q2.used[1].answer);
});

test('Flat Tyre: a new letter goes each question, A, E and T by six, and there is always something to say', async () => {
  const { begin, raw, ask, say } = await setup();
  for (let go = 0; go < 8; go++) {
    const run = await begin('flat');
    for (let i = 0; i < FLAT_QUESTIONS; i++) {
      const { question } = await ask(run.id);
      assert.equal(new Set(question.lost).size, i + 1);
      if (i === 5) for (const l of 'AET') assert.ok(question.lost.includes(l));
      const q = raw(run.id).qs[i];
      const ok = q.used.flatMap((e) => [e.answer, ...e.aliases].filter((w) => !usesLost(w, question.lost).length).slice(0, 1));
      assert.ok(ok.length >= FAIR, `${q.id} without ${question.lost}`);
      const no = q.used.find((e) => usesLost(e.answer, question.lost).length);
      if (no) assert.equal((await say(run.id, { input: no.answer, index: i })).result, 'lost');
      const res = await say(run.id, { input: ok[0], index: i });
      assert.equal(res.result, 'safe', `${q.id}: ${ok[0]}`);
      if (i === FLAT_QUESTIONS - 1) assert.equal(res.run.status, 'escaped');
    }
  }
});
