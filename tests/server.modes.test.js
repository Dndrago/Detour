import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeDb } from './helpers/d1.js';
import { noonOf, dateOf } from './helpers/days.js';
import { startRun, askQuestion, answer, chooseRoad, setTrap, timeUp } from '../server/runs.js';
import { questionsFor } from '../server/content.js';
import { SCHEDULE } from '../js/data/questions.js';
import { FREE_SET, badRoads, potAfter, LIE_FROM, SAME_CRASHES, GAP_START, FLAT_QUESTIONS, FAIR, usesLost } from '../server/modes.js';

console.log = () => {}; // the server's own logs
const DEV = 'a'.repeat(32);
const LATER = 60; // every mode is out by then
const T0 = noonOf(LATER);
const DATE = dateOf(LATER);
const refuses = (promise, code) => assert.rejects(promise, (e) => { assert.equal(e.code, code); return true; });

async function setup(supporter = true) {
  const db = makeDb();
  if (supporter) {
    await db.prepare("INSERT INTO purchases (id, code, status, device_id, amount, currency, created_at, paid_at) VALUES ('p', 'ABCDEFGHJKMN', 'paid', ?, 499, 'gbp', 1, 1)").bind(DEV).run();
    await db.prepare("INSERT INTO purchase_devices VALUES ('p', ?, 1)").bind(DEV).run();
  }
  const begin = async (mode, day = LATER) => (await startRun(db, DEV, { date: dateOf(day), mode }, noonOf(day))).run;
  const raw = (id) => { const r = db.sql.prepare('SELECT * FROM runs WHERE id = ?').get(id); return { ...r, extra: JSON.parse(r.extra), qs: questionsFor(JSON.parse(r.question_ids)) }; };
  return { db, begin, raw, ask: (id, t = T0) => askQuestion(db, DEV, id, t), say: (id, body, t = T0 + 1000) => answer(db, DEV, id, body, t) };
}
const topOf = (q) => q.top3.map((e) => e.answer);

test('the server opens modes week by week, and early only for supporters', async () => {
  const everyone = await setup(false);
  const supporter = await setup();
  assert.ok((await everyone.begin('flat', 1)).id);
  await refuses(everyone.begin('exit', 7), 'not_out');
  assert.ok((await everyone.begin('exit', 8)).id);
  await refuses(everyone.begin('satnav', 14), 'not_out');
  await refuses(supporter.begin('satnav', 7), 'not_out');
  assert.ok((await supporter.begin('satnav', 8)).id);
  assert.ok((await everyone.begin('satnav', 15)).id);
  await refuses(supporter.begin('trap', 21), 'not_out');
  for (const m of ['constructor', '__proto__', 'toString', ['exit']]) await refuses(startRun(everyone.db, DEV, { date: DATE, mode: m }, T0), 'bad_request');
});

test("Don't Look Back: everyone gets the same ten questions, as often as they like, and supporters get new ones", async () => {
  const { begin, raw } = await setup(false);
  for (const day of [1, 1, LATER]) {
    const run = await begin('mirror', day);
    assert.deepEqual(raw(run.id).qs.map((q) => q.id), [...FREE_SET]);
    assert.equal(run.game.freeSet, true);
  }
  const daily = new Set(SCHEDULE.flat());
  assert.ok(FREE_SET.every((id) => !daily.has(id)), 'never spoils a daily game');
  const paid = await setup();
  const run = await paid.begin('mirror', 1);
  assert.equal(run.game.freeSet, undefined);
  assert.ok(paid.raw(run.id).qs.length > 10);
});

test("Take the Exit: play as often as you like, but a reload can't undo a bad answer", async () => {
  const { begin, raw, ask, say } = await setup(false);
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
  assert.notEqual((await begin('exit')).id, run.id);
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
