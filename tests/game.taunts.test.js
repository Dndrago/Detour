import { test } from 'node:test';
import assert from 'node:assert/strict';
import { endReason, shouldScare } from '../js/game/taunts.js';

test('says in one line why the run ended', () => {
  assert.equal(endReason({ status: 'escaped' }), null);
  assert.equal(endReason({ status: 'outoffuel' }), 'You ran out of time.');
  assert.equal(endReason({ status: 'gridlocked', rank: 3, answer: 'Mushroom' }), 'Mushroom is the third most popular answer.');
  assert.equal(endReason({ status: 'gridlocked', cut: 5 }), 'You said a top 5 answer.');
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
