// The city's districts and the per-question timer.

export const DISTRICTS = Object.freeze([
  { id: 'downtown', name: 'Downtown', minSafe: 0 },
  { id: 'backstreets', name: 'Back Streets', minSafe: 2 },
  { id: 'overpass', name: 'The Overpass', minSafe: 4 },
  { id: 'tunnels', name: 'The Tunnels', minSafe: 6 },
  { id: 'pass', name: 'The Pass', minSafe: 8 },
  { id: 'openroad', name: 'Open Road', minSafe: 10 },
].map((d, index) => Object.freeze({ ...d, index })));

/**
 * Endless mode's district: loops Downtown to The Pass, two safe answers per district.
 * Never Open Road, which is the daily escape.
 */
export function ENDLESS_DISTRICT(safeCount) {
  const n = Number.isFinite(safeCount) && safeCount > 0 ? Math.trunc(safeCount) : 0;
  return DISTRICTS[Math.floor(n / 2) % 5];
}

const TIMERS = Object.freeze([15, 15, 15, 15, 14, 14, 14, 13, 13, 12]);

/** The district a player with `safeCount` safe answers is in. */
export function districtFor(safeCount) {
  const n = Number.isFinite(safeCount) ? safeCount : 0;
  let found = DISTRICTS[0];
  for (const d of DISTRICTS) if (n >= d.minSafe) found = d;
  return found;
}

/** Seconds allowed for the question at this 0-based index. */
export function timeLimitFor(questionIndex) {
  const i = Math.min(Math.max(Math.trunc(Number(questionIndex) || 0), 0), TIMERS.length - 1);
  return TIMERS[i];
}

/** Outside the city: the three areas of Beyond the City, and the end of the road. */
export const BEYOND = Object.freeze([
  { id: 'coast', name: 'The Coast', minSafe: 0 },
  { id: 'desert', name: 'The Desert', minSafe: 3 },
  { id: 'space', name: 'Outer Space', minSafe: 6 },
  { id: 'stars', name: 'The Last Star', minSafe: 10 },
].map((d, index) => Object.freeze({ ...d, index })));

export function beyondFor(safeCount) {
  const n = Number.isFinite(safeCount) ? safeCount : 0;
  let found = BEYOND[0];
  for (const d of BEYOND) if (n >= d.minSafe) found = d;
  return found;
}

const BEYOND_TIMERS = Object.freeze([14, 14, 14, 12, 12, 12, 11, 11, 10, 10]);
const RUSH_TIMERS = Object.freeze([10, 10, 10, 9, 9, 8, 8, 7, 7, 7]);
const at = (list, i) => list[Math.min(Math.max(Math.trunc(Number(i) || 0), 0), list.length - 1)];

/** Seconds per question for a mode and variant. Null means no timer. */
export function timersFor(mode, variant = 'normal') {
  if (mode === 'beyond') return (i) => at(BEYOND_TIMERS, i);
  if (variant === 'calm') return () => null;
  if (variant === 'rush') return (i) => at(RUSH_TIMERS, i);
  return timeLimitFor;
}
