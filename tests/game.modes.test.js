import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MODES, modeById, modeState } from '../js/game/modes.js';
import { sceneHTML } from '../js/ui/scenes.js';

test('every road has a preview, and every paid one can be watched with captions before the price', () => {
  for (const m of MODES) {
    assert.match(sceneHTML(m.id), new RegExp(`scene--${m.id}`));
    assert.ok(m.steps.length >= 2 && m.steps.every((s) => s.ms > 0), m.id);
    if (m.paid) assert.ok(m.steps.every((s) => s.say), `${m.id} needs captions`);
  }
});

test('locks: free roads are open, paid ones need the paid version, and Take the Exit has a free go a day', () => {
  const ready = (id) => ({ ...modeById(id), ready: true });
  assert.equal(modeState(ready('endless')), 'open');
  assert.equal(modeState(ready('rush')), 'locked');
  assert.equal(modeState(ready('rush'), { tank: true }), 'open');
  assert.equal(modeState(ready('exit'), { freeLeft: { exit: true } }), 'free');
  assert.equal(modeState(ready('exit'), { freeLeft: { exit: false } }), 'locked');
  assert.equal(modeState(ready('mirror'), { freeLeft: { mirror: true } }), 'locked');
  assert.equal(modeState({ ...ready('exit'), ready: false }, { tank: true }), 'soon');
});
