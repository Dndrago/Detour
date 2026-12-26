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

const TIMERS = Object.freeze([15, 15, 15, 15, 13, 13, 12, 12, 10, 10]);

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
