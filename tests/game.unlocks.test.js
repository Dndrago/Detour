import { test } from 'node:test';
import assert from 'node:assert/strict';
import { earnedBy, cityMap, areaOfQuestion, CARS, BADGES } from '../js/game/unlocks.js';

const ans = (road, i = 0, ms = 4000) => ({ result: 'safe', road, questionIndex: i, ms });

test('cars come from nerve, not grinding', () => {
  assert.deepEqual(earnedBy({ mode: 'daily', status: 'gridlocked', safeCount: 3, answers: [ans('close'), ans('close', 1), ans('close', 2)], endedOn: { rank: 2 } }).cars, ['daredevil']);
  assert.ok(earnedBy({ mode: 'daily', status: 'gridlocked', safeCount: 3, answers: [ans('secret'), ans('secret', 1), ans('secret', 2)], endedOn: { rank: 2 } }).cars.includes('skyrunner'));
  assert.ok(earnedBy({ mode: 'daily', status: 'gridlocked', safeCount: 1, answers: [ans('side', 0, 13500)], endedOn: { rank: 2 } }).cars.includes('photofinish'));
  assert.ok(earnedBy({ mode: 'redemption', status: 'escaped', safeCount: 10, answers: [] }).cars.includes('ghost'));
  assert.ok(earnedBy({ mode: 'daily', status: 'escaped', safeCount: 10, answers: [] }).cars.includes('legend'));
  assert.ok(!earnedBy({ mode: 'yesterday', status: 'escaped', safeCount: 10, answers: [] }).cars.includes('legend'));
  assert.ok(earnedBy({ mode: 'endless', status: 'gridlocked', safeCount: 25, answers: [] }).cars.includes('nightbus'));
});

test('shame badges for terrible moments', () => {
  const first = earnedBy({ mode: 'daily', status: 'gridlocked', safeCount: 0, answers: [], endedOn: { rank: 1 } });
  assert.deepEqual(first.badges, ['mushroom', 'sheep']);
  assert.ok(earnedBy({ mode: 'daily', status: 'gridlocked', safeCount: 9, answers: [], endedOn: { rank: 3 } }).badges.includes('exitsight'));
  assert.ok(earnedBy({ mode: 'daily', status: 'outoffuel', safeCount: 2, answers: [], endedOn: {} }).badges.includes('empty'));
  assert.ok(earnedBy({ mode: 'daily', status: 'escaped', safeCount: 10, answers: [] }, { maxCrashes: 5 }).badges.includes('crashtest'));
  assert.ok(earnedBy({ mode: 'redemption', status: 'gridlocked', safeCount: 1, answers: [], endedOn: { rank: 2 } }, { blockedTries: 1 }).badges.includes('dejavu'));
  assert.deepEqual(earnedBy({ mode: 'daily', status: 'escaped', safeCount: 10, answers: [] }).badges, []);
});

test('every car and badge has a name and how-to', () => {
  for (const x of [...CARS, ...BADGES]) assert.ok(x.id && x.name && x.how);
});

test('city map: secrets sit in stable areas, found ones light up, cleared areas glow', () => {
  const qs = [{ id: 'a', secret: ['Haggis'] }, { id: 'b', secret: [{ answer: 'Quadball' }] }];
  assert.equal(areaOfQuestion('a'), areaOfQuestion('a'));
  const m = cityMap(qs, ['a:Haggis'], 2);
  assert.equal(m.total, 2);
  assert.equal(m.found, 1);
  assert.equal(m.areas.find((x) => x.id === 'downtown').cleared, true);
  assert.equal(m.areas.find((x) => x.id === 'overpass').cleared, false);
  assert.equal(cityMap(qs, [], 5).escaped, true);
});
