import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shareText } from '../js/game/share.js';
import { districtFor, ENDLESS_DISTRICT } from '../js/game/districts.js';
import { estimatePercentile } from '../js/game/percentile.js';

const daily = (roads, status) => {
  const stars = roads.filter((r) => r === 'close').length;
  const goldStars = roads.filter((r) => r === 'secret').length;
  return { mode: 'daily', safeCount: roads.length, total: 10, status, district: districtFor(roads.length), roads, stars, goldStars };
};

test('daily gridlocked run matches the plan example', () => {
  const s = daily(['close', 'side', 'side', 'secret', 'close', 'alley', 'side'], 'gridlocked');
  assert.equal(shareText({ runNumber: 3, summary: s, percentile: 72 }),
    'Detour #3\n🟧🟩🟩⭐🟧🟦🟩🟥\nThe Tunnels · 3★ · Beat 72% of drivers');
});

test('daily percentile is estimated from the summary when not given', () => {
  const s = daily(['close', 'side', 'side', 'secret', 'close', 'alley', 'side'], 'gridlocked');
  assert.equal(shareText({ runNumber: 3, summary: s }).split('\n')[2],
    `The Tunnels · 3★ · Beat ${estimatePercentile(s)}% of drivers`);
});

test('daily out of fuel ends with a stopwatch', () => {
  assert.equal(shareText({ runNumber: 1, summary: daily([], 'outoffuel'), percentile: 1 }),
    'Detour #1\n⏱️\nDowntown · 0★ · Beat 1% of drivers');
});

test('daily escaped run ends with a sunrise and says it left the city', () => {
  const roads = ['close', 'close', 'side', 'side', 'side', 'side', 'alley', 'alley', 'side', 'secret'];
  assert.equal(shareText({ runNumber: 12, summary: daily(roads, 'escaped'), percentile: 99 }),
    'Detour #12\n🟧🟧🟩🟩🟩🟩🟦🟦🟩⭐🌅\nLeft the city · 3★ · Beat 99% of drivers');
});

test('daily streak is appended when positive, left off when missing or zero', () => {
  const s = daily(['side', 'side', 'close', 'side'], 'gridlocked');
  assert.equal(shareText({ runNumber: 2, summary: s, percentile: 60, streak: 4 }),
    'Detour #2\n🟩🟩🟧🟩🟥\nThe Overpass · 1★ · Beat 60% of drivers · Streak 4');
  assert.equal(shareText({ runNumber: 2, summary: s, percentile: 60, streak: 0 }),
    'Detour #2\n🟩🟩🟧🟩🟥\nThe Overpass · 1★ · Beat 60% of drivers');
});

test('old summaries without roads fall back to green squares and derived district', () => {
  assert.equal(shareText({ runNumber: 2, summary: { safeCount: 2, total: 10, status: 'gridlocked' }, percentile: 30 }),
    'Detour #2\n🟩🟩🟥\nBack Streets · 0★ · Beat 30% of drivers');
});

const endless = (roads, status) => ({
  mode: 'endless', safeCount: roads.length, total: 60, status, district: ENDLESS_DISTRICT(roads.length), roads,
  stars: roads.filter((r) => r === 'close').length, goldStars: roads.filter((r) => r === 'secret').length,
});

test('endless share text', () => {
  const roads = ['close', 'side', 'secret', 'alley', 'side', 'close'];
  assert.equal(shareText({ summary: endless(roads, 'gridlocked') }),
    'Detour Endless\n🟧🟩⭐🟦🟩🟧🟥\n6 safe in a row · 3★');
});

test('endless caps the emoji line at 20, then +N', () => {
  const roads = Array.from({ length: 25 }, (_, i) => (i === 0 ? 'close' : 'side'));
  assert.equal(shareText({ summary: endless(roads, 'outoffuel') }),
    `Detour Endless\n🟧${'🟩'.repeat(19)}+5⏱️\n25 safe in a row · 1★`);
});

test('endless at exactly 20 has no +N', () => {
  const roads = Array(20).fill('side');
  assert.equal(shareText({ summary: endless(roads, 'gridlocked') }).split('\n')[1], `${'🟩'.repeat(20)}🟥`);
});

test('endless cleared ends with a sunrise', () => {
  assert.equal(shareText({ summary: endless(['side'], 'cleared') }),
    'Detour Endless\n🟩🌅\n1 safe in a row · 0★');
});

test('redemption share has its own title and no percentile or streak', () => {
  const s = { ...daily(['close', 'side', 'secret'], 'gridlocked'), mode: 'redemption' };
  assert.equal(shareText({ runNumber: 3, summary: s, streak: 5, percentile: 40 }),
    `Detour #3 redemption\n🟧🟩⭐🟥\n${districtFor(3).name} · 2★`);
});

test('yesterday share says played a day late, no percentile or streak', () => {
  const roads = Array(10).fill('side');
  const s = { ...daily(roads, 'escaped'), mode: 'yesterday' };
  assert.equal(shareText({ runNumber: 2, summary: s, streak: 3 }),
    'Detour #2, played a day late\n🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🌅\nLeft the city · 0★');
});
