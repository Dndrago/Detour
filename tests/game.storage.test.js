import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStore, STORAGE_KEY } from '../js/game/storage.js';

const memoryBackend = (initial = {}) => {
  const data = { ...initial };
  return { data, getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); } };
};
const summary = (safeCount, status = 'gridlocked', districtId = 'downtown') => ({
  safeCount, total: 10, status, district: { id: districtId, name: districtId, index: 0 }, endedOn: null, answers: [],
});

test('uses one key detour:v1 holding JSON', () => {
  assert.equal(STORAGE_KEY, 'detour:v1');
  const b = memoryBackend();
  const s = createStore(b);
  s.markTutorialSeen();
  assert.equal(JSON.parse(b.data['detour:v1']).tutorialSeen, true);
});

test('fresh profile has defaults', () => {
  const s = createStore(memoryBackend());
  assert.equal(s.tutorialSeen(), false);
  assert.deepEqual(s.getSettings(), { sound: false, colorblind: false });
  assert.equal(s.streak(), 0);
  assert.equal(s.bestDistrict(), null);
  assert.equal(s.getResult(1), null);
  assert.deepEqual(s.getProfile().results, {});
});

test('saveResult and getResult round-trip and persist across stores', () => {
  const b = memoryBackend();
  createStore(b).saveResult(4, '2026-12-30', summary(5, 'gridlocked', 'overpass'));
  const r = createStore(b).getResult(4);
  assert.equal(r.dateKey, '2026-12-30');
  assert.equal(r.summary.safeCount, 5);
});

test('saveResult keeps the first result for a run', () => {
  const s = createStore(memoryBackend());
  s.saveResult(1, '2026-12-27', summary(2));
  s.saveResult(1, '2026-12-27', summary(9));
  assert.equal(s.getResult(1).summary.safeCount, 2);
});

test('streak counts consecutive run numbers ending at the latest', () => {
  const s = createStore(memoryBackend());
  for (const n of [1, 2, 4, 5, 6]) s.saveResult(n, `d${n}`, summary(1));
  assert.equal(s.streak(), 3);
});

test('streak with a current run number breaks when yesterday was missed', () => {
  const s = createStore(memoryBackend());
  for (const n of [1, 2, 3]) s.saveResult(n, `d${n}`, summary(1));
  assert.equal(s.streak(3), 3);
  assert.equal(s.streak(4), 3); // today not played yet, streak alive
  assert.equal(s.streak(5), 0); // missed run 4
});

test('bestDistrict returns the furthest district reached', () => {
  const s = createStore(memoryBackend());
  s.saveResult(1, 'a', summary(3, 'gridlocked', 'backstreets'));
  s.saveResult(2, 'b', summary(7, 'outoffuel', 'tunnels'));
  s.saveResult(3, 'c', summary(1));
  assert.equal(s.bestDistrict().id, 'tunnels');
});

test('settings merge patches and ignore unknown keys', () => {
  const b = memoryBackend();
  const s = createStore(b);
  assert.deepEqual(s.setSettings({ sound: true, bogus: 1 }), { sound: true, colorblind: false });
  assert.deepEqual(createStore(b).getSettings(), { sound: true, colorblind: false });
});

test('corrupt JSON falls back to a fresh profile and can be overwritten', () => {
  const b = memoryBackend({ 'detour:v1': '{not json' });
  const s = createStore(b);
  assert.equal(s.tutorialSeen(), false);
  s.markTutorialSeen();
  assert.equal(createStore(b).tutorialSeen(), true);
});

test('wrong-shaped JSON is tolerated', () => {
  for (const raw of ['null', '[]', '42', '{"results":"x","settings":7}']) {
    const s = createStore(memoryBackend({ 'detour:v1': raw }));
    assert.equal(s.streak(), 0);
    assert.deepEqual(s.getSettings(), { sound: false, colorblind: false });
  }
});

test('missing backend falls back to memory', () => {
  const s = createStore(null);
  s.markTutorialSeen();
  assert.equal(s.tutorialSeen(), true);
  const s2 = createStore();
  s2.saveResult(1, 'a', summary(1));
  assert.equal(s2.streak(), 1);
});

test('throwing backend falls back to memory', () => {
  const b = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('quota'); } };
  const s = createStore(b);
  s.markTutorialSeen();
  assert.equal(s.tutorialSeen(), true);
});

test('returned objects are copies', () => {
  const s = createStore(memoryBackend());
  s.getSettings().sound = true;
  assert.equal(s.getSettings().sound, false);
  s.saveResult(1, 'a', summary(1));
  s.getResult(1).summary.safeCount = 9;
  assert.equal(s.getResult(1).summary.safeCount, 1);
});
