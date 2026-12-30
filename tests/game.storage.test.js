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
  assert.deepEqual(s.getSettings(), { sound: true, colorblind: false, scares: true });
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
  assert.deepEqual(s.setSettings({ sound: false, bogus: 1 }), { sound: false, colorblind: false, scares: true });
  assert.deepEqual(createStore(b).getSettings(), { sound: false, colorblind: false, scares: true });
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
    assert.deepEqual(s.getSettings(), { sound: true, colorblind: false, scares: true });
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
  s.getSettings().sound = false;
  assert.equal(s.getSettings().sound, true);
  s.saveResult(1, 'a', summary(1));
  s.getResult(1).summary.safeCount = 9;
  assert.equal(s.getResult(1).summary.safeCount, 1);
});

// --- Update 2: secrets and endless best ---

test('fresh profile has no secrets and no endless best', () => {
  const s = createStore(memoryBackend());
  assert.deepEqual(s.secretsFound(), []);
  assert.equal(s.endlessBest(), 0);
});

test('addSecrets keeps unique keys, persists, and returns how many were new', () => {
  const b = memoryBackend();
  const s = createStore(b);
  assert.equal(s.addSecrets(['pizza:Haggis', 'colour:Teal', 'pizza:Haggis']), 2);
  assert.equal(s.addSecrets(['colour:Teal', 'film:Jaws']), 1);
  assert.deepEqual(createStore(b).secretsFound(), ['pizza:Haggis', 'colour:Teal', 'film:Jaws']);
});

test('addSecrets ignores bad input', () => {
  const s = createStore(memoryBackend());
  assert.equal(s.addSecrets(null), 0);
  assert.equal(s.addSecrets(['', 4, null, 'a:B']), 1);
  assert.deepEqual(s.secretsFound(), ['a:B']);
});

test('saveEndlessBest keeps the maximum and persists', () => {
  const b = memoryBackend();
  const s = createStore(b);
  assert.equal(s.saveEndlessBest(7), 7);
  assert.equal(s.saveEndlessBest(3), 7);
  assert.equal(s.saveEndlessBest(12), 12);
  assert.equal(s.saveEndlessBest('x'), 12);
  assert.equal(createStore(b).endlessBest(), 12);
});

test('endless best never touches daily results or streak', () => {
  const s = createStore(memoryBackend());
  s.saveResult(1, 'a', summary(3));
  s.saveEndlessBest(20);
  s.addSecrets(['q:A']);
  assert.deepEqual(Object.keys(s.getProfile().results), ['1']);
  assert.equal(s.streak(), 1);
  assert.equal(s.bestDistrict().id, 'downtown');
});

test('corrupt secrets and endless best fields are tolerated', () => {
  const raw = JSON.stringify({ secrets: 'nope', endlessBest: -4 });
  const s = createStore(memoryBackend({ 'detour:v1': raw }));
  assert.deepEqual(s.secretsFound(), []);
  assert.equal(s.endlessBest(), 0);
  const raw2 = JSON.stringify({ secrets: ['a:B', 7, 'a:B'], endlessBest: 5.9 });
  const s2 = createStore(memoryBackend({ 'detour:v1': raw2 }));
  assert.deepEqual(s2.secretsFound(), ['a:B']);
  assert.equal(s2.endlessBest(), 5);
});

test('other profile writes keep secrets and endless best', () => {
  const b = memoryBackend();
  const s = createStore(b);
  s.addSecrets(['q:A']);
  s.saveEndlessBest(9);
  s.markTutorialSeen();
  s.setSettings({ sound: true });
  s.saveResult(1, 'a', summary(1));
  assert.deepEqual(createStore(b).secretsFound(), ['q:A']);
  assert.equal(createStore(b).endlessBest(), 9);
});

test('secretsFound returns a copy', () => {
  const s = createStore(memoryBackend());
  s.addSecrets(['q:A']);
  s.secretsFound().push('x');
  assert.deepEqual(s.secretsFound(), ['q:A']);
});

test('redemption: save, first save wins, decline, persists, does not touch daily or streak', () => {
  const b = memoryBackend();
  const s = createStore(b);
  s.saveResult(3, '2026-12-27', summary(2));
  s.saveEndlessBest(7);
  assert.equal(s.getRedemption(3), null);
  s.saveRedemption(3, summary(5, 'gridlocked', 'overpass'));
  s.saveRedemption(3, summary(9));
  s.declineRedemption(3);
  assert.equal(createStore(b).getRedemption(3).summary.safeCount, 5);
  assert.equal(createStore(b).getRedemption(3).declined, undefined);
  s.declineRedemption(4);
  s.saveRedemption(4, summary(1));
  assert.deepEqual(s.getRedemption(4), { declined: true });
  assert.equal(s.getResult(3).summary.safeCount, 2);
  assert.equal(s.getResult(4), null);
  assert.equal(s.streak(), 1);
  assert.equal(s.endlessBest(), 7);
});

test('yesterday: save once per run number, does not touch daily, streak or endless best', () => {
  const b = memoryBackend();
  const s = createStore(b);
  assert.equal(s.getYesterday(5), null);
  s.saveYesterday(5, summary(4));
  s.saveYesterday(5, summary(8));
  assert.equal(createStore(b).getYesterday(5).summary.safeCount, 4);
  assert.equal(s.getResult(5), null);
  assert.equal(s.streak(), 0);
  assert.equal(s.endlessBest(), 0);
  assert.equal(s.bestDistrict(), null);
});

test('username and plate info', () => {
  const b = memoryBackend();
  const s = createStore(b);
  assert.equal(s.getUsername(), null);
  assert.equal(s.setUsername('no').ok, false);
  assert.equal(s.usernameAsked(), false);
  assert.equal(s.setUsername('zoom42').ok, true);
  assert.equal(createStore(b).getUsername(), 'zoom42');
  assert.equal(s.usernameAsked(), true);
  s.saveResult(1, '2026-12-27', { ...summary(4), district: { id: 'overpass' } });
  assert.deepEqual(s.plateInfo(), { bestDistrictId: 'overpass', escapedOn: null, supporter: false });
  s.saveResult(2, '2026-12-28', { ...summary(10), status: 'escaped', district: { id: 'openroad' } });
  assert.deepEqual(s.plateInfo(), { bestDistrictId: 'openroad', escapedOn: '2026-12-28', supporter: false });
});

test('unlocks: only new ones are reported, and only earned cars can be driven', () => {
  const s = createStore(memoryBackend());
  assert.deepEqual(s.getUnlocks(), { cars: [], badges: [], car: 'light' });
  assert.deepEqual(s.addUnlocks({ cars: ['daredevil'], badges: ['mushroom'] }), { cars: ['daredevil'], badges: ['mushroom'] });
  assert.deepEqual(s.addUnlocks({ cars: ['daredevil'], badges: ['sheep'] }), { cars: [], badges: ['sheep'] });
  assert.equal(s.setCar('ghost'), 'light');
  assert.equal(s.setCar('daredevil'), 'daredevil');
  assert.equal(s.getUnlocks().car, 'daredevil');
});

test('a supporter gets their car, and loses it if they stop being one', () => {
  const s = createStore(null);
  assert.equal(s.setCar('supporter'), 'light');
  s.setSupporter(true);
  assert.ok(s.getUnlocks().cars.includes('supporter'));
  assert.equal(s.setCar('supporter'), 'supporter');
  assert.equal(s.plateInfo().supporter, true);
  s.setSupporter(false);
  assert.equal(s.getUnlocks().car, 'light');
  assert.ok(!s.getUnlocks().cars.includes('supporter'));
});
