import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shareText } from '../js/game/share.js';
import { districtFor } from '../js/game/districts.js';

const summary = (safeCount, status, total = 10) => ({ safeCount, total, status, district: districtFor(safeCount) });

test('gridlocked run matches the plan example', () => {
  assert.equal(shareText({ runNumber: 3, summary: summary(7, 'gridlocked'), streak: 3 }),
    'Detour #3\n🟩🟩🟩🟩🟩🟩🟩🟥\nReached The Tunnels, 7/10 · Streak 3');
});

test('out of fuel ends with a stopwatch', () => {
  assert.equal(shareText({ runNumber: 1, summary: summary(0, 'outoffuel'), streak: 1 }),
    'Detour #1\n⏱️\nReached Downtown, 0/10 · Streak 1');
});

test('escaped run ends with a sunrise', () => {
  assert.equal(shareText({ runNumber: 12, summary: summary(10, 'escaped'), streak: 5 }),
    'Detour #12\n🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🌅\nLeft the city, 10/10 · Streak 5');
});

test('streak is left off when missing or zero', () => {
  assert.equal(shareText({ runNumber: 2, summary: summary(4, 'gridlocked') }),
    'Detour #2\n🟩🟩🟩🟩🟥\nReached The Overpass, 4/10');
  assert.equal(shareText({ runNumber: 2, summary: summary(4, 'gridlocked'), streak: 0 }),
    'Detour #2\n🟩🟩🟩🟩🟥\nReached The Overpass, 4/10');
});

test('district is derived from safeCount when summary has none', () => {
  assert.equal(shareText({ runNumber: 2, summary: { safeCount: 2, total: 10, status: 'gridlocked' } }),
    'Detour #2\n🟩🟩🟥\nReached Back Streets, 2/10');
});
