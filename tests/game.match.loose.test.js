import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchAnswer, classifyAnswer } from '../js/game/match.js';
import { createRun } from '../js/game/run.js';
import { QUESTIONS } from '../js/data/questions.js';

const Q = (id) => QUESTIONS.find((q) => q.id === id);
const m = (s, id) => matchAnswer(s, Q(id));

test('UK and US spellings and synonyms count as the same answer', () => {
  assert.equal(m('arugula', 'pizza-topping').answer, 'Rocket');
  assert.equal(m('oatmeal', 'breakfast-food').answer, 'Porridge');
  assert.equal(m('gray', 'colour').answer, 'Grey');
  assert.equal(m('seven up', 'soft-drink').answer, '7 Up');
  assert.equal(m('5 guys', 'fast-food-chain').answer, 'Five Guys');
});

test('a synonym of a top-three answer is that top-three answer', () => {
  assert.equal(m('coke', 'soft-drink').result, 'banned');
  assert.equal(m('maccies', 'fast-food-chain').result, 'banned');
});

test('every typo asks, safe or top three, so it gives nothing away', () => {
  const safe = m('pinapple', 'pizza-topping');
  assert.equal(safe.result, 'unclear');
  assert.deepEqual(safe.candidates.map((c) => c.answer), ['Pineapple']);
  const gray = m('colur', 'colour');
  assert.equal(gray.result === 'unclear' || gray.result === 'deadend', true);
  // Doubled letters on a safe answer ask too (same as on a top-three one).
  assert.equal(m('hamm', 'pizza-topping').result, 'unclear');
});

test('options are in alphabetical order, never safe first', () => {
  const q = { top3: [{ answer: 'Bake' }, { answer: 'x1' }, { answer: 'x2' }], used: [{ answer: 'Bike' }, { answer: 'Bark' }] };
  assert.deepEqual(matchAnswer('bkke', q).candidates.map((c) => c.answer), ['Bake', 'Bike']);
});

test('a typo never lands on a top-three answer without asking', () => {
  for (const [s, id, want] of [['pepperonni', 'pizza-topping', 'Pepperoni'], ['chese', 'pizza-topping', 'Cheese'], ['serial', 'breakfast-food', 'Cereal'], ['egs', 'breakfast-food', 'Eggs']]) {
    const r = m(s, id);
    assert.equal(r.result, 'unclear', s);
    assert.equal(r.candidates[0].answer, want);
    assert.equal(r.candidates[0].banned, true);
  }
});

test('two answers in one phrase asks which one', () => {
  const r = m('ham and pineapple', 'pizza-topping');
  assert.equal(r.result, 'unclear');
  assert.deepEqual(r.candidates.map((c) => c.answer).sort(), ['Ham', 'Pineapple']);
});

test('filler words are ignored', () => {
  assert.equal(m('lots of ham', 'pizza-topping').answer, 'Ham');
});

test('a synonym is never borrowed when it names another answer to the same question', () => {
  const q = { top3: [{ answer: 'Chips' }, { answer: 'x1' }, { answer: 'x2' }], used: [{ answer: 'Fries' }] };
  assert.equal(matchAnswer('fries', q).answer, 'Fries');
  assert.equal(matchAnswer('chips', q).answer, 'Chips');
  assert.notEqual(matchAnswer('french fries', q).result, 'banned');
});

test('unknown answers still crash', () => {
  assert.equal(m('sardines', 'pizza-topping').result, 'deadend');
  assert.equal(classifyAnswer('sardines', Q('pizza-topping')).result, 'deadend');
});

test('run: unclear changes nothing, then the chosen answer counts', () => {
  const run = createRun({ questions: [Q('pizza-topping'), Q('colour')] });
  run.start();
  const r = run.submit('pepperonni');
  assert.equal(r.result, 'unclear');
  assert.equal(run.state.answers.length, 0);
  assert.equal(run.state.status, 'playing');
  assert.equal(run.submit('pinapple').result, 'unclear');
  const safe = run.submit('pinapple', { as: 'Pineapple' });
  assert.equal(safe.result, 'safe');
  assert.equal(run.state.index, 1);
  const ban = run.submit('reed', { as: 'Red' });
  assert.equal(ban.result, 'banned');
  assert.equal(run.state.status, 'gridlocked');
});

test('every question still classifies its own answers exactly', () => {
  for (const q of QUESTIONS) {
    for (const e of q.top3) assert.equal(matchAnswer(e.answer, q).result, 'banned', `${q.id}: ${e.answer}`);
    for (const e of [...q.used, ...q.secret]) assert.equal(matchAnswer(e.answer, q).result, 'safe', `${q.id}: ${e.answer}`);
  }
});

test('Did you mean offers the word nearly typed, not another word for the same answer', () => {
  const q = QUESTIONS.find((x) => x.id === 'farm-animal');
  const words = (s) => matchAnswer(s, q).candidates.map((c) => c.word);
  assert.deepEqual(words('henn'), ['Hen']);
  assert.deepEqual(words('roostre'), ['Rooster']);
  assert.deepEqual(words('chickn'), ['Chick', 'Chicken']);
  assert.equal(matchAnswer('henn', q).candidates[0].answer, 'Hen');
  assert.equal(matchAnswer('hen', q).answer, 'Hen');
  assert.equal(matchAnswer('lamb', q).result, 'safe');
});
