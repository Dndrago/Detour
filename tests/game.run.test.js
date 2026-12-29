import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRun } from '../js/game/run.js';

// Ten copies of one small question with distinct ids/prompts.
const makeQuestions = (n = 10) => Array.from({ length: n }, (_, i) => ({
  id: `q${i}`,
  prompt: `Name a colour ${i}`,
  top3: [{ answer: 'Red', aliases: [] }, { answer: 'Blue', aliases: [] }, { answer: 'Green', aliases: [] }],
  used: [{ answer: 'Purple', aliases: [] }, { answer: 'Orange', aliases: [] }],
}));

const started = (opts = {}) => { const r = createRun({ questions: makeQuestions(), ...opts }); r.start(); return r; };

test('new run is ready at question 0', () => {
  const r = createRun({ questions: makeQuestions() });
  assert.deepEqual(r.state, { index: 0, safeCount: 0, status: 'ready', answers: [] });
  assert.equal(r.current().id, 'q0');
  r.start();
  assert.equal(r.state.status, 'playing');
});

test('createRun rejects an empty question list', () => {
  assert.throws(() => createRun({ questions: [] }));
});

test('safe answer advances and counts', () => {
  const r = started();
  const res = r.submit('purple');
  assert.equal(res.result, 'safe');
  assert.equal(res.answer, 'Purple');
  assert.equal(res.status, 'playing');
  assert.equal(r.state.index, 1);
  assert.equal(r.state.safeCount, 1);
  assert.equal(r.current().id, 'q1');
});

test('dead end does not advance or end the run', () => {
  const r = started();
  const res = r.submit('beige');
  assert.equal(res.result, 'deadend');
  assert.equal(res.status, 'playing');
  assert.equal(res.districtChanged, false);
  assert.equal(r.state.index, 0);
  assert.equal(r.state.safeCount, 0);
});

test('empty submission does not advance, end, or get recorded', () => {
  const r = started();
  const res = r.submit('   ');
  assert.equal(res.result, 'empty');
  assert.equal(res.status, 'playing');
  assert.equal(r.state.index, 0);
  assert.equal(r.state.answers.length, 0);
});

test('banned answer ends instantly as gridlocked with the cause', () => {
  const r = started();
  r.submit('orange');
  r.submit('beige');
  const res = r.submit('Blue');
  assert.equal(res.result, 'banned');
  assert.equal(res.rank, 2);
  assert.equal(res.status, 'gridlocked');
  const s = r.summary();
  assert.equal(s.status, 'gridlocked');
  assert.equal(s.safeCount, 1);
  assert.equal(s.total, 10);
  assert.equal(s.district.id, 'downtown');
  assert.deepEqual(s.endedOn, { prompt: 'Name a colour 1', input: 'Blue', answer: 'Blue', rank: 2 });
  assert.equal(s.answers.length, 3);
  assert.deepEqual(s.answers.map((a) => a.result), ['safe', 'deadend', 'banned']);
});

test('timeout ends the run as out of fuel', () => {
  const r = started();
  r.submit('purple');
  const status = r.timeout();
  assert.equal(status, 'outoffuel');
  const s = r.summary();
  assert.equal(s.status, 'outoffuel');
  assert.deepEqual(s.endedOn, { prompt: 'Name a colour 1', input: null, answer: null, rank: null });
});

test('ten safe answers escape the city', () => {
  const r = started();
  let res;
  for (let i = 0; i < 10; i++) res = r.submit(i % 2 ? 'purple' : 'orange');
  assert.equal(res.status, 'escaped');
  assert.equal(res.district.id, 'openroad');
  assert.equal(res.districtChanged, true);
  const s = r.summary();
  assert.equal(s.safeCount, 10);
  assert.equal(s.status, 'escaped');
  assert.equal(s.endedOn, null);
  assert.equal(r.current(), null);
});

test('districtChanged is true only when a safe answer crosses into a new district', () => {
  const r = started();
  const flags = [];
  for (let i = 0; i < 9; i++) {
    const res = r.submit('purple');
    flags.push([res.districtChanged, res.district.id]);
  }
  assert.deepEqual(flags, [
    [false, 'downtown'], [true, 'backstreets'], [false, 'backstreets'], [true, 'overpass'], [false, 'overpass'],
    [true, 'tunnels'], [false, 'tunnels'], [true, 'pass'], [false, 'pass'],
  ]);
});

test('submit and timeout after the run ended are no-ops', () => {
  const r = started();
  r.submit('red');
  const before = JSON.stringify(r.summary());
  const res = r.submit('purple');
  assert.equal(res.status, 'gridlocked');
  assert.equal(res.result, null);
  assert.equal(res.districtChanged, false);
  assert.equal(r.timeout(), 'gridlocked');
  assert.equal(JSON.stringify(r.summary()), before);
});

test('submit before start is a no-op', () => {
  const r = createRun({ questions: makeQuestions() });
  const res = r.submit('purple');
  assert.equal(res.status, 'ready');
  assert.equal(r.state.index, 0);
  assert.equal(r.timeout(), 'ready');
});

test('timeLimit follows the question index', () => {
  const r = started();
  const limits = [];
  for (let i = 0; i < 10; i++) { limits.push(r.timeLimit()); r.submit('purple'); }
  assert.deepEqual(limits, [15, 15, 15, 15, 14, 14, 14, 13, 13, 12]);
});

test('answers record elapsed ms from the injected clock', () => {
  let t = 1000;
  const r = createRun({ questions: makeQuestions(), now: () => t });
  r.start();
  t = 3500;
  r.submit('beige');
  t = 4000;
  r.submit('purple');
  t = 4200;
  r.submit('orange');
  assert.deepEqual(r.state.answers.map((a) => [a.questionIndex, a.ms]), [[0, 2500], [0, 3000], [1, 200]]);
});

test('state handed out is a copy', () => {
  const r = started();
  r.state.safeCount = 9;
  r.state.answers.push({});
  assert.equal(r.state.safeCount, 0);
  assert.equal(r.state.answers.length, 0);
});

test('a short question list escapes after all its questions', () => {
  const r = createRun({ questions: makeQuestions(3) });
  r.start();
  r.submit('purple'); r.submit('purple');
  assert.equal(r.submit('purple').status, 'escaped');
  assert.equal(r.summary().total, 3);
});

// --- Update 2: roads, stars, secrets, endless ---

// used has 7 entries: 3 close, 2 side, 2 alley. One secret.
const roadQuestions = (n = 10) => Array.from({ length: n }, (_, i) => ({
  id: `r${i}`,
  prompt: `Name a fruit ${i}`,
  top3: [{ answer: 'Apple' }, { answer: 'Banana' }, { answer: 'Orange' }],
  used: ['Grape', 'Mango', 'Pear', 'Peach', 'Plum', 'Kiwi', 'Lime'].map((answer) => ({ answer })),
  secret: [{ answer: 'Durian' }],
}));

test('submit returns the road and answers record it', () => {
  const r = createRun({ questions: roadQuestions() });
  r.start();
  assert.equal(r.submit('grape').road, 'close');
  assert.equal(r.submit('peach').road, 'side');
  assert.equal(r.submit('lime').road, 'alley');
  assert.equal(r.submit('durian').road, 'secret');
  assert.equal(r.submit('zzzz').road, null);
  assert.equal(r.submit('apple').road, null);
  assert.deepEqual(r.state.answers.map((a) => a.road), ['close', 'side', 'alley', 'secret', null, null]);
});

test('summary counts stars, gold stars, roads, secrets and mode', () => {
  const r = createRun({ questions: roadQuestions() });
  r.start();
  for (const s of ['grape', 'durian', 'zzzz', 'plum', 'mango', 'kiwi', 'durian']) r.submit(s);
  const s = r.summary();
  assert.equal(s.mode, 'daily');
  assert.equal(s.stars, 2);
  assert.equal(s.goldStars, 2);
  assert.deepEqual(s.roads, ['close', 'secret', 'side', 'close', 'alley', 'secret']);
  assert.deepEqual(s.secrets, ['r1:Durian', 'r5:Durian']);
});

test('a fresh summary has zero stars and empty roads', () => {
  const s = createRun({ questions: roadQuestions() }).summary();
  assert.deepEqual([s.stars, s.goldStars, s.roads, s.secrets, s.mode], [0, 0, [], [], 'daily']);
});

test('secret answers count as safe toward escaping', () => {
  const r = createRun({ questions: roadQuestions() });
  r.start();
  let res;
  for (let i = 0; i < 10; i++) res = r.submit('durian');
  assert.equal(res.status, 'escaped');
  assert.equal(r.summary().goldStars, 10);
});

test('endless: never escapes by count and uses the looping district', () => {
  const r = createRun({ questions: roadQuestions(14), mode: 'endless' });
  r.start();
  const ids = [];
  let res;
  for (let i = 0; i < 12; i++) { res = r.submit('grape'); ids.push(res.district.id); }
  assert.equal(res.status, 'playing');
  assert.deepEqual(ids, ['downtown', 'backstreets', 'backstreets', 'overpass', 'overpass', 'tunnels', 'tunnels',
    'pass', 'pass', 'downtown', 'downtown', 'backstreets']);
  const s = r.summary();
  assert.equal(s.mode, 'endless');
  assert.equal(s.safeCount, 12);
  assert.equal(s.district.id, 'backstreets');
});

test('endless: districtChanged fires on the loop back to Downtown', () => {
  const r = createRun({ questions: roadQuestions(12), mode: 'endless' });
  r.start();
  const flags = [];
  for (let i = 0; i < 11; i++) flags.push(r.submit('grape').districtChanged);
  assert.deepEqual(flags, [false, true, false, true, false, true, false, true, false, true, false]);
});

test('endless: running out of questions is cleared', () => {
  const r = createRun({ questions: roadQuestions(3), mode: 'endless' });
  r.start();
  r.submit('grape'); r.submit('grape');
  const res = r.submit('grape');
  assert.equal(res.status, 'cleared');
  assert.equal(r.ended, true);
  assert.equal(r.summary().status, 'cleared');
  assert.equal(r.submit('grape').result, null);
});

test('endless: ends on gridlock and out of fuel', () => {
  const a = createRun({ questions: roadQuestions(30), mode: 'endless' });
  a.start();
  for (let i = 0; i < 15; i++) a.submit('mango');
  assert.equal(a.submit('banana').status, 'gridlocked');
  assert.equal(a.summary().safeCount, 15);
  const b = createRun({ questions: roadQuestions(30), mode: 'endless' });
  b.start();
  assert.equal(b.timeout(), 'outoffuel');
  assert.equal(b.ended, true);
});

test('endless: timer holds at the question-10 limit', () => {
  const r = createRun({ questions: roadQuestions(14), mode: 'endless' });
  r.start();
  const limits = [];
  for (let i = 0; i < 13; i++) { limits.push(r.timeLimit()); r.submit('grape'); }
  assert.deepEqual(limits, [15, 15, 15, 15, 14, 14, 14, 13, 13, 12, 12, 12, 12]);
});

test('unknown mode is treated as daily', () => {
  assert.equal(createRun({ questions: roadQuestions(), mode: 'weird' }).summary().mode, 'daily');
});
