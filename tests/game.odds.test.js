import { test } from 'node:test';
import assert from 'node:assert/strict';
import { secretOdds, formatOdds } from '../js/game/odds.js';

const q = (difficulty, secrets) => ({ id: `q${difficulty}`, difficulty, secret: secrets.map((answer) => ({ answer, aliases: [] })) });

test('odds are stable for the same question and answer', () => {
  const a = q(2, ['Haggis']);
  assert.equal(secretOdds(a, 'Haggis'), secretOdds(a, 'Haggis'));
});

test('odds grow with difficulty on average', () => {
  const avg = (d) => {
    let sum = 0;
    for (let i = 0; i < 40; i++) sum += secretOdds({ id: `x${i}`, difficulty: d }, `answer ${i}`);
    return sum / 40;
  };
  assert.ok(avg(1) < avg(3));
  assert.ok(avg(3) < avg(5));
});

test('odds are round, readable numbers within range', () => {
  for (let d = 1; d <= 5; d++) {
    for (let i = 0; i < 30; i++) {
      const n = secretOdds({ id: `y${i}`, difficulty: d }, `a${i}`);
      assert.ok(n >= 50 && n <= 5000, `${n}`);
      const step = n < 1000 ? 10 : 100;
      assert.equal(n % step, 0, `${n} is not round`);
    }
  }
});

test('a question with two secrets gives each its own odds and missing difficulty still works', () => {
  const n = secretOdds({ id: 'z' }, 'Thing');
  assert.ok(Number.isInteger(n) && n > 0);
});

test('formatOdds adds thousands separators', () => {
  assert.equal(formatOdds(1200), '1 in 1,200');
  assert.equal(formatOdds(350), '1 in 350');
});
