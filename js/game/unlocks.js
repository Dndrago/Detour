// Unlockables: cars earned by nerve, hall-of-shame badges, and the city map. Pure: no DOM, no storage.
// Rule: every unlock is something you'd show a friend or a story you'd tell. No "play five days in a row".
import { timeLimitFor, DISTRICTS } from './districts.js';

/** Cars. Locked cars show as a silhouette only: how to earn one is for friends to swap. */
export const CARS = [
  { id: 'light', name: 'Gold light', color: '#F5B83D', how: 'Every driver starts here.' },
  { id: 'daredevil', name: 'Daredevil', color: '#FF5A3D', how: 'Three close calls in one run.' },
  { id: 'skyrunner', name: 'Skyrunner', color: '#C9B8FF', how: 'Three secret roads in one run.' },
  { id: 'photofinish', name: 'Photo finish', color: '#4FE0B6', how: 'A safe answer with under two seconds of fuel left.' },
  { id: 'ghost', name: 'Ghost', color: '#DCE6FF', how: 'Leave the city on a redemption run.' },
  { id: 'nightbus', name: 'Night bus', color: '#6FA8FF', how: '25 safe answers in a row in Endless drive.' },
  { id: 'legend', name: 'Legend', color: '#FFE7A3', how: 'Leave the city on a daily run.' },
];

/** Hall of shame. Funny badges for terrible moments. */
export const BADGES = [
  { id: 'mushroom', name: 'The Mushroom', how: 'Caught on the very first question.' },
  { id: 'sheep', name: 'Sheep', how: 'Said the number one answer.' },
  { id: 'oneaway', name: 'One place away', how: 'Caught by the number three answer.' },
  { id: 'exitsight', name: 'Exit in sight', how: 'Caught on question 9 or 10.' },
  { id: 'empty', name: 'Running on empty', how: 'Ran out of fuel.' },
  { id: 'crashtest', name: 'Crash test dummy', how: 'Crashed five times on one question.' },
  { id: 'dejavu', name: 'Déjà vu', how: 'Tried a blocked answer on a redemption run.' },
];

const CAUGHT = new Set(['gridlocked', 'outoffuel']);

/**
 * What a finished run earns.
 * @param {object} summary run.summary()
 * @param {{ maxCrashes?: number, blockedTries?: number }} ctx counted by the page during the run
 * @returns {{ cars: string[], badges: string[] }} ids earned by this run (new or not)
 */
export function earnedBy(summary, ctx = {}) {
  const cars = [];
  const badges = [];
  if (!summary) return { cars, badges };
  const mode = summary.mode || 'daily';
  const answers = Array.isArray(summary.answers) ? summary.answers : [];
  const safe = answers.filter((a) => a.result === 'safe');
  const roads = safe.map((a) => a.road);
  const status = summary.status;
  const rank = summary.endedOn?.rank ?? null;

  if (roads.filter((r) => r === 'close').length >= 3) cars.push('daredevil');
  if (roads.filter((r) => r === 'secret').length >= 3) cars.push('skyrunner');
  if (safe.some((a) => Number.isFinite(a.ms) && timeLimitFor(Math.min(a.questionIndex ?? 0, 9)) * 1000 - a.ms < 2000)) cars.push('photofinish');
  if (status === 'escaped' && mode === 'redemption') cars.push('ghost');
  if (status === 'escaped' && mode === 'daily') cars.push('legend');
  if (mode === 'endless' && summary.safeCount >= 25) cars.push('nightbus');

  if (CAUGHT.has(status)) {
    if (status === 'gridlocked' && summary.safeCount === 0) badges.push('mushroom');
    if (rank === 1) badges.push('sheep');
    if (rank === 3) badges.push('oneaway');
    if (mode !== 'endless' && summary.safeCount >= 8) badges.push('exitsight');
    if (status === 'outoffuel') badges.push('empty');
  }
  if ((ctx.maxCrashes || 0) >= 5) badges.push('crashtest');
  if (mode === 'redemption' && (ctx.blockedTries || 0) > 0) badges.push('dejavu');
  return { cars, badges };
}

/* ---------- The city map ---------- */

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

/** The five areas inside the city hold the secret roads (the Open Road is outside it). */
export const MAP_AREAS = DISTRICTS.filter((d) => d.id !== 'openroad');

/** Which area a question's secret roads sit in: stable, spread by question id. */
export const areaOfQuestion = (id) => MAP_AREAS[hash(String(id)) % MAP_AREAS.length].id;

/**
 * The map's state.
 * @param {object[]} questions every question (with secret lists)
 * @param {string[]} found 'questionId:Answer' keys
 * @param {number} bestIndex furthest district index reached (-1 for none); 5 = escaped
 */
export function cityMap(questions, found = [], bestIndex = -1) {
  const have = new Set(found.map(String));
  const areas = MAP_AREAS.map((d) => ({ id: d.id, name: d.name, index: d.index, roads: [], cleared: bestIndex > d.index }));
  const byId = Object.fromEntries(areas.map((a) => [a.id, a]));
  for (const q of questions || []) {
    for (const s of q.secret || []) {
      const answer = typeof s === 'string' ? s.split('|')[0] : s.answer;
      const key = `${q.id}:${answer}`;
      byId[areaOfQuestion(q.id)].roads.push({ key, found: have.has(key), seed: hash(key) });
    }
  }
  for (const a of areas) a.found = a.roads.filter((r) => r.found).length;
  return { areas, escaped: bestIndex >= 5, found: areas.reduce((n, a) => n + a.found, 0), total: areas.reduce((n, a) => n + a.roads.length, 0) };
}
