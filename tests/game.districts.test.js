import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DISTRICTS, ENDLESS_DISTRICT, districtFor, timeLimitFor } from '../js/game/districts.js';

test('six districts in order with ids, names and thresholds', () => {
  assert.deepEqual(
    DISTRICTS.map((d) => [d.id, d.name, d.minSafe, d.index]),
    [
      ['downtown', 'Downtown', 0, 0],
      ['backstreets', 'Back Streets', 2, 1],
      ['overpass', 'The Overpass', 4, 2],
      ['tunnels', 'The Tunnels', 6, 3],
      ['pass', 'The Pass', 8, 4],
      ['openroad', 'Open Road', 10, 5],
    ],
  );
});

test('districtFor maps safe counts to districts', () => {
  const ids = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => districtFor(n).id);
  assert.deepEqual(ids, ['downtown', 'downtown', 'backstreets', 'backstreets', 'overpass', 'overpass',
    'tunnels', 'tunnels', 'pass', 'pass', 'openroad']);
});

test('districtFor clamps out-of-range and bad input', () => {
  assert.equal(districtFor(-3).id, 'downtown');
  assert.equal(districtFor(99).id, 'openroad');
  assert.equal(districtFor(NaN).id, 'downtown');
  assert.equal(districtFor(undefined).id, 'downtown');
});

test('timeLimitFor follows the timer table', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(timeLimitFor), [15, 15, 15, 15, 13, 13, 12, 12, 10, 10]);
});

test('timeLimitFor clamps out-of-range indexes', () => {
  assert.equal(timeLimitFor(-1), 15);
  assert.equal(timeLimitFor(12), 10);
});

test('DISTRICTS cannot be mutated by callers', () => {
  assert.throws(() => { DISTRICTS[0].name = 'x'; });
  assert.throws(() => { DISTRICTS.push({}); });
});

test('ENDLESS_DISTRICT loops Downtown to The Pass every two safe answers', () => {
  const ids = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 17].map((n) => ENDLESS_DISTRICT(n).id);
  assert.deepEqual(ids, ['downtown', 'downtown', 'backstreets', 'backstreets', 'overpass', 'overpass',
    'tunnels', 'tunnels', 'pass', 'pass', 'downtown', 'downtown', 'backstreets', 'tunnels']);
});

test('ENDLESS_DISTRICT tolerates bad input', () => {
  assert.equal(ENDLESS_DISTRICT(-1).id, 'downtown');
  assert.equal(ENDLESS_DISTRICT(NaN).id, 'downtown');
});
