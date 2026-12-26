import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rankScore, estimatePercentile, MODEL } from '../js/game/percentile.js';

const sum = (safeCount, stars = 0, goldStars = 0) => ({ safeCount, stars, goldStars });

test('rankScore weighs safe answers, then stars, then gold stars', () => {
  assert.equal(rankScore(sum(7, 2, 1)), 731);
  assert.equal(rankScore(sum(0)), 0);
  assert.equal(rankScore({}), 0);
  assert.equal(rankScore(null), 0);
  // one more safe answer always beats any number of stars on fewer
  assert.ok(rankScore(sum(5, 0, 0)) > rankScore(sum(4, 2, 2)));
  // a gold star beats a plain star
  assert.ok(rankScore(sum(4, 0, 1)) > rankScore(sum(4, 1, 0)));
});

test('model distribution sums to 1 and matches the district shares', () => {
  const total = MODEL.reduce((a, m) => a + m.p, 0);
  assert.ok(Math.abs(total - 1) < 1e-9);
  const share = (lo, hi) => MODEL.filter((m) => m.safeCount >= lo && m.safeCount <= hi).reduce((a, m) => a + m.p, 0);
  const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} vs ${b}`);
  close(share(0, 1), 0.41); close(share(2, 3), 0.27); close(share(4, 5), 0.16);
  close(share(6, 7), 0.10); close(share(8, 9), 0.05); close(share(10, 10), 0.01);
});

test('estimatePercentile stays within 1..99', () => {
  assert.equal(estimatePercentile(sum(0)), 1);
  assert.equal(estimatePercentile(sum(10, 10, 0)), 99);
  assert.equal(estimatePercentile(sum(40, 20, 5)), 99);
  assert.equal(estimatePercentile(null), 1);
  for (let s = 0; s <= 10; s++) {
    const p = estimatePercentile(sum(s, Math.floor(s / 2)));
    assert.ok(Number.isInteger(p) && p >= 1 && p <= 99, `${s}: ${p}`);
  }
});

test('estimatePercentile is monotonic in rankScore', () => {
  const all = [];
  for (let s = 0; s <= 12; s++) for (let st = 0; st <= s; st++) for (let g = 0; g + st <= s; g++) all.push(sum(s, st, g));
  all.sort((a, b) => rankScore(a) - rankScore(b));
  for (let i = 1; i < all.length; i++) {
    assert.ok(estimatePercentile(all[i]) >= estimatePercentile(all[i - 1]),
      `${JSON.stringify(all[i])} below ${JSON.stringify(all[i - 1])}`);
  }
});

test('reaching the Tunnels beats most drivers; Downtown beats few', () => {
  assert.ok(estimatePercentile(sum(7, 2)) > 80);
  assert.ok(estimatePercentile(sum(1)) < 41);
  assert.ok(estimatePercentile(sum(3, 3)) > estimatePercentile(sum(3, 0)));
});
