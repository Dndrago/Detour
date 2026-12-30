import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readGarage, lookOf, GARAGE } from '../js/game/garage.js';
import { createStore } from '../js/game/storage.js';

test('unknown garage choices go back to how the car came', () => {
  assert.deepEqual(readGarage(null), { ...GARAGE });
  assert.deepEqual(readGarage({ paint: 'tartan', glow: 'none', engine: 'loud' }), { ...GARAGE, glow: 'none' });
});

test('only the Premium car is a supercar', () => {
  assert.equal(lookOf('light', { glow: 'red' }).shape, 'hatch');
  assert.equal(lookOf('light', { glow: 'red' }).glow, null);
  const l = lookOf('supporter', { glow: 'none', flame: 'blue' });
  assert.deepEqual([l.shape, l.matte, l.glow, l.flame], ['super', true, null, '#2a7dff']);
});

test('garage choices are saved one at a time, and Premium puts you in the car', () => {
  const s = createStore(null);
  s.setSupporter(true);
  assert.equal(s.getUnlocks().car, 'supporter');
  s.setGarage({ paint: 'red' });
  s.setGarage({ engine: false });
  assert.deepEqual(s.getGarage(), { ...GARAGE, paint: 'red', engine: false });
  s.setCar('light'); s.setSupporter(true);
  assert.equal(s.getUnlocks().car, 'light', 'choosing another car sticks');
});
