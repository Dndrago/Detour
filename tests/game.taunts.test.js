import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tauntFor, placesFromSafe, shouldScare } from '../js/game/taunts.js';

test('no taunt for a run that left the city', () => {
  assert.equal(tauntFor({ status: 'escaped' }), null);
});

test('taunts fill in the answer and are stable for a seed', () => {
  for (let seed = 0; seed < 6; seed++) {
    const t = tauntFor({ status: 'gridlocked', rank: 3, answer: 'Mushroom', safeCount: 2 }, seed);
    assert.ok(t && !t.includes('{answer}'));
    assert.equal(t, tauntFor({ status: 'gridlocked', rank: 3, answer: 'Mushroom', safeCount: 2 }, seed));
  }
  assert.ok(tauntFor({ status: 'outoffuel' }, 1));
});

test('places from safe', () => {
  assert.equal(placesFromSafe(3), '3rd most popular. One place from safe.');
  assert.equal(placesFromSafe(2), '2nd most popular. Two places from safe.');
  assert.match(placesFromSafe(1), /most popular answer/);
});

test('jumpscares are rare and respect the switch, motion and first runs', () => {
  const base = { enabled: true, reducedMotion: false, runsPlayed: 3, today: '2026-12-27', roll: 0.01 };
  assert.equal(shouldScare(base), true);
  assert.equal(shouldScare({ ...base, roll: 0.5 }), false);
  assert.equal(shouldScare({ ...base, enabled: false }), false);
  assert.equal(shouldScare({ ...base, reducedMotion: true }), false);
  assert.equal(shouldScare({ ...base, runsPlayed: 0 }), false);
  assert.equal(shouldScare({ ...base, lastScareDay: '2026-12-27' }), false);
});
