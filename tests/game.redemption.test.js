import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRun, redemptionAvailable, blockedFromSummary, REDEMPTION_MAX_QUESTION } from '../js/game/run.js';

const makeQuestions = (n = 10) => Array.from({ length: n }, (_, i) => ({
  id: `q${i}`,
  prompt: `Name a colour ${i}`,
  top3: [{ answer: 'Red', aliases: [] }, { answer: 'Blue', aliases: ['navy'] }, { answer: 'Green', aliases: [] }],
  used: [{ answer: 'Purple', aliases: ['violet'] }, { answer: 'Orange', aliases: [] }, { answer: 'Yellow', aliases: [] }],
}));

const play = (inputs, opts = {}) => {
  const r = createRun({ questions: makeQuestions(), ...opts });
  r.start();
  for (const i of inputs) r.submit(i);
  return r;
};

test('REDEMPTION_MAX_QUESTION defaults to Infinity', () => {
  assert.equal(REDEMPTION_MAX_QUESTION, Infinity);
});

test('redemption available after gridlock or out of fuel', () => {
  assert.equal(redemptionAvailable(play(['purple', 'blue']).summary()), true);
  const r = play(['purple']);
  r.timeout();
  assert.equal(redemptionAvailable(r.summary()), true);
});

test('redemption not available after escape, declined, used, or with no summary', () => {
  const escaped = play(Array(10).fill('purple')).summary();
  assert.equal(escaped.status, 'escaped');
  assert.equal(redemptionAvailable(escaped), false);
  const caught = play(['red']).summary();
  assert.equal(redemptionAvailable(caught, { declined: true }), false);
  assert.equal(redemptionAvailable(caught, { used: true }), false);
  assert.equal(redemptionAvailable(null), false);
});

test('redemption cut-off respects maxQuestion (1-based question where it ended)', () => {
  const onQ2 = play(['purple', 'red']).summary();
  const onQ3 = play(['purple', 'orange', 'red']).summary();
  assert.equal(redemptionAvailable(onQ2, { maxQuestion: 2 }), true);
  assert.equal(redemptionAvailable(onQ3, { maxQuestion: 2 }), false);
});

test('blockedFromSummary: canonical answers for safe/banned, normalized input for dead ends', () => {
  const s = play(['Violet', 'The Beige!', 'navy']).summary();
  assert.deepEqual(blockedFromSummary(s), { q0: ['purple'], q1: ['beige', 'blue'] });
  assert.deepEqual(blockedFromSummary(null), {});
});

test('redemption blocks an alias or typo of a previously given answer', () => {
  const blocked = blockedFromSummary(play(['purple', 'blue']).summary());
  const r = play([], { mode: 'redemption', blocked });
  const res = r.submit('violet');
  assert.equal(res.result, 'blocked');
  assert.equal(res.status, 'playing');
  assert.equal(r.state.index, 0);
  assert.equal(r.submit('purpel').result, 'unclear');
  assert.equal(r.submit('purpel', { as: 'Purple' }).result, 'blocked');
  assert.equal(r.state.answers.length, 0);
  assert.equal(r.submit('orange').result, 'safe');
  assert.equal(r.submit('Navy').result, 'blocked');
  assert.equal(r.state.status, 'playing');
});

test('redemption blocks a dead-end raw input but accepts a different new answer', () => {
  const blocked = blockedFromSummary(play(['beige', 'red']).summary());
  const r = play([], { mode: 'redemption', blocked });
  assert.equal(r.submit('Beige').result, 'blocked');
  assert.equal(r.submit('taupe').result, 'deadend');
  assert.equal(r.submit('yellow').result, 'safe');
  assert.equal(r.summary().mode, 'redemption');
});

test('redemption still gridlocks on a new top-three answer and escapes after 10 safe', () => {
  const r = play(['green'], { mode: 'redemption', blocked: { q0: ['red'] } });
  assert.equal(r.state.status, 'gridlocked');
  const e = play(Array(10).fill('orange'), { mode: 'redemption', blocked: {} });
  assert.equal(e.summary().status, 'escaped');
});

test('yesterday mode behaves like daily but reports mode yesterday', () => {
  const r = play(Array(10).fill('purple'), { mode: 'yesterday' });
  const s = r.summary();
  assert.equal(s.status, 'escaped');
  assert.equal(s.mode, 'yesterday');
  assert.equal(s.district.id, play(Array(10).fill('purple')).summary().district.id);
});
