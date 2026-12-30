import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getDaily, msUntilNextRun, dateKey } from '../js/game/daily.js';

const questions = ['a', 'b', 'c', 'd', 'e', 'f'].map((id) => ({ id, prompt: `Q ${id}`, top3: [], used: [] }));
const days = [['a', 'b'], ['c', 'd'], ['e', 'f']];
const launchDate = '2026-12-27';
const local = (y, m, d, h = 12, mi = 0) => new Date(y, m - 1, d, h, mi);

test('dateKey formats the local calendar date', () => {
  assert.equal(dateKey(local(2027, 1, 5, 0, 1)), '2027-01-05');
  assert.equal(dateKey(local(2027, 1, 5, 23, 59)), '2027-01-05');
});

test('launch day is run 1, day 0, with question objects in order', () => {
  const d = getDaily({ date: local(2026, 12, 27), questions, days, launchDate });
  assert.equal(d.runNumber, 1);
  assert.equal(d.dayIndex, 0);
  assert.equal(d.dateKey, '2026-12-27');
  assert.deepEqual(d.questions.map((q) => q.id), ['a', 'b']);
});

test('run number counts local days since launch and day index cycles', () => {
  const d3 = getDaily({ date: local(2026, 12, 29, 23, 59), questions, days, launchDate });
  assert.equal(d3.runNumber, 3);
  assert.equal(d3.dayIndex, 2);
  const d4 = getDaily({ date: local(2026, 12, 30, 0, 0), questions, days, launchDate });
  assert.equal(d4.runNumber, 4);
  assert.equal(d4.dayIndex, 0);
});

test('run number crosses months, years and DST changes by calendar day', () => {
  assert.equal(getDaily({ date: local(2027, 3, 28, 12), questions, days, launchDate }).runNumber, 92);
  assert.equal(getDaily({ date: local(2027, 11, 1, 1), questions, days, launchDate }).runNumber, 310);
});

test('dates before launch are clamped to run 1', () => {
  const d = getDaily({ date: local(2026, 12, 1), questions, days, launchDate });
  assert.equal(d.runNumber, 1);
  assert.equal(d.dayIndex, 0);
  assert.equal(d.dateKey, '2026-12-01');
});

test('dayIndex override forces a day', () => {
  const d = getDaily({ date: local(2026, 12, 27), questions, days, launchDate, dayIndex: 4 });
  assert.equal(d.dayIndex, 1);
  assert.deepEqual(d.questions.map((q) => q.id), ['c', 'd']);
});

test('unknown question id throws a clear error', () => {
  assert.throws(() => getDaily({ date: local(2026, 12, 27), questions, days: [['a', 'zzz']], launchDate }), /zzz/);
});

test('msUntilNextRun counts down to next local midnight', () => {
  assert.equal(msUntilNextRun(local(2027, 1, 5, 23, 59)), 60 * 1000);
  assert.equal(msUntilNextRun(local(2027, 1, 5, 0, 0)), 24 * 3600 * 1000);
  assert.equal(msUntilNextRun(local(2027, 1, 5, 12, 0).getTime()), 12 * 3600 * 1000);
});
