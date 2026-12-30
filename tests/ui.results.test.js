import { test } from 'node:test';
import assert from 'node:assert/strict';
import { questionsOf, historyOf, historyHTML } from '../js/ui/results.js';

const safe = (id, answer, road) => ({ questionId: id, prompt: id, input: answer, answer, result: 'safe', road, top: ['A', 'B', 'C'] });

test('the board groups tries by question and marks how each one went', () => {
  const list = questionsOf({
    summary: { status: 'gridlocked', answers: [
      safe('q1', 'Leek', 'side'), safe('q2', 'Crab', 'close'),
      { questionId: 'q3', prompt: 'q3', input: 'zzz', result: 'deadend', top: ['X', 'Y', 'Z'] },
      { questionId: 'q3', prompt: 'q3', input: 'x', answer: 'X', result: 'banned', rank: 1, top: ['X', 'Y', 'Z'] },
    ] },
    caught: { prompt: 'q3', hidden: false, top: ['X', 'Y', 'Z'], safe: ['W'] },
  });
  assert.deepEqual(list.map((q) => q.kind), ['side', 'close', 'banned']);
  assert.deepEqual(list[2].tries, ['zzz']);
  assert.equal(list[2].ended, true);
  assert.deepEqual(list[2].safe, ['W']);
});

test('running out of time adds the question it happened on, and only once', () => {
  const caught = { prompt: 'q2', hidden: false, top: ['X'], safe: [] };
  const list = questionsOf({ summary: { status: 'outoffuel', answers: [safe('q1', 'Leek', 'side')] }, caught });
  assert.deepEqual(list.map((q) => [q.prompt, q.kind]), [['q1', 'side'], ['q2', 'time']]);
  const tried = questionsOf({ summary: { status: 'outoffuel', answers: [{ questionId: 'q2', prompt: 'q2', input: 'zz', result: 'deadend' }] }, caught });
  assert.deepEqual(tried.map((q) => q.kind), ['time']);
});

test('nothing is shown while the answers are hidden', () => {
  const [q] = questionsOf({ summary: { status: 'gridlocked', answers: [{ questionId: 'q', prompt: 'q', input: 'x', answer: 'X', result: 'banned' }] }, caught: { prompt: 'q', hidden: true } });
  assert.equal(q.top, null);
  assert.equal(q.safe, undefined);
});

test('your games: counts, average and the longest row of days', () => {
  assert.equal(historyOf({ results: {} }), null);
  const h = historyOf({ results: { 3: { summary: { safeCount: 2 } }, 4: { summary: { safeCount: 2 } }, 5: { summary: { safeCount: 5 } }, 9: { summary: { safeCount: 10 } } } }, 1);
  assert.deepEqual([h.played, h.streak, h.best, h.average], [4, 1, 3, 4.75]);
  assert.equal(h.counts[2], 2);
  assert.match(historyHTML(h, 10), /is-today/);
});
