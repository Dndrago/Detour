import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODES, modeById, modeState, modesFor } from '../js/game/modes.js';
import { RELEASES, accessTo, newestFor, nextFree, inDays } from '../js/game/releases.js';
import { sceneHTML } from '../js/ui/scenes.js';

test('every mode has a preview, and any that can be shut has captions for it', () => {
  for (const m of MODES) {
    assert.match(sceneHTML(m.id), new RegExp(`scene--${m.id}`));
    assert.ok(m.steps.length >= 2 && m.steps.every((s) => s.ms > 0), m.id);
    if (m.supporters || RELEASES.some((r) => r.id === m.id)) assert.ok(m.steps.every((s) => s.say), `${m.id} needs captions`);
  }
});

test('one mode a week becomes free, in order, for good', () => {
  assert.deepEqual(RELEASES.map((r) => r.week), RELEASES.map((_, i) => i));
  for (const { id, week } of RELEASES) {
    const day = week * 7 + 1;
    assert.equal(accessTo(id, day).state, 'open', id);
    assert.equal(accessTo(id, day + 500).state, 'open', id);
    if (week) assert.deepEqual(accessTo(id, day - 1), { state: 'next', days: 1, early: false });
    if (week > 1) assert.equal(accessTo(id, day - 8).state, 'hidden', id);
  }
  assert.equal(accessTo('beyond', 100).state, 'hidden', 'not a released mode');
});

test('what each player sees on the home page, week by week', () => {
  const week = (n) => [n * 7 + 1, n * 7 + 7]; // its first and last day
  const plan = [['flat', 'mirror', 'exit'], ['exit', 'satnav', 'satnav'], ['satnav', 'same', 'same'], ['same', 'trap', 'trap'], ['trap', 'trap', undefined]];
  plan.forEach(([everyone, supporter, next], n) => week(n).forEach((day) => {
    assert.equal(newestFor(day), everyone, `day ${day}`);
    assert.equal(newestFor(day, true), supporter, `day ${day}, supporter`);
    assert.equal(nextFree(day)?.id, next, `day ${day}, next`);
  }));
  assert.equal(nextFree(1).days, 7);
  assert.equal(inDays(nextFree(7).days), 'tomorrow');
});

test("Don't Look Back is the supporters' mode, with free questions for everyone", () => {
  assert.equal(accessTo('mirror', 1).state, 'free-set');
  assert.equal(accessTo('mirror', 400).state, 'free-set');
  assert.equal(accessTo('mirror', 1, true).state, 'open');
});

test('Rush Hour and Beyond the City are for supporters, and the list starts with the newest mode', () => {
  assert.equal(modeState(modeById('rush'), { today: 1 }).state, 'locked');
  assert.equal(modeState(modeById('rush'), { today: 1, supporter: true }).state, 'open');
  assert.equal(modeState(modeById('endless'), { today: 1 }).state, 'open');
  const ids = (p) => modesFor(p).map((m) => m.id);
  assert.deepEqual(ids({ today: 1 }), ['flat', 'mirror', 'exit', 'endless', 'rush', 'beyond', 'past']);
  assert.equal(ids({ today: 100 }).length, MODES.length);
});
