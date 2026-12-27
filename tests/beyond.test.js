import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BEYOND_QUESTIONS, BEYOND_SETS } from '../js/data/beyond.js';
import { QUESTIONS } from '../js/data/questions.js';
import { matchAnswer } from '../js/game/match.js';

test('three sets of ten, with ids and prompts of their own', () => {
  assert.deepEqual(BEYOND_SETS.map((s) => s.length), [10, 10, 10]);
  const all = [...QUESTIONS, ...BEYOND_QUESTIONS];
  assert.equal(new Set(all.map((q) => q.id)).size, all.length);
  assert.equal(new Set(all.map((q) => q.prompt.toLowerCase())).size, all.length);
});

test('every listed answer and alias is understood as itself', () => {
  for (const q of BEYOND_QUESTIONS) {
    assert.equal(q.top3.length, 3, q.id);
    assert.ok(q.used.length >= 6 && q.secret.length >= 1, q.id);
    for (const e of [...q.top3, ...q.used, ...q.secret]) {
      for (const name of [e.answer, ...e.aliases]) assert.equal(matchAnswer(name, q).answer, e.answer, `${q.id}: ${name}`);
    }
  }
});
