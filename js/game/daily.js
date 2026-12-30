// Which run is today's, using the player's local calendar date.

const DAY_MS = 24 * 60 * 60 * 1000;
const pad = (n) => String(n).padStart(2, '0');

/** Local calendar date as 'YYYY-MM-DD'. */
export function dateKey(date = new Date()) {
  const d = new Date(date);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function dayNumber(key) {
  const [y, m, d] = key.split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
}

/**
 * @returns {{ runNumber: number, dayIndex: number, dateKey: string, questions: object[] }}
 * Pass `dayIndex` to force a day (testing aid); it wraps around days.length.
 */
export function getDaily({ date = new Date(), questions, days, launchDate, dayIndex: forced } = {}) {
  if (!Array.isArray(days) || days.length === 0) throw new Error('getDaily: days must be a non-empty array');
  const key = dateKey(date);
  const runNumber = Math.max(1, dayNumber(key) - dayNumber(launchDate) + 1);
  const wrap = (n) => ((n % days.length) + days.length) % days.length;
  const dayIndex = Number.isInteger(forced) ? wrap(forced) : wrap(runNumber - 1);
  const byId = new Map((questions || []).map((q) => [q.id, q]));
  const list = days[dayIndex].map((id) => {
    const q = byId.get(id);
    if (!q) throw new Error(`getDaily: unknown question id "${id}" on day ${dayIndex}`);
    return q;
  });
  return { runNumber, dayIndex, dateKey: key, questions: list };
}

/** Today's run number on the player's calendar. The first day is run 1. */
export function runNumberOn(date, launchDate) {
  return Math.max(1, dayNumber(dateKey(date)) - dayNumber(launchDate) + 1);
}

/** Milliseconds from `now` until the next local midnight. */
export function msUntilNextRun(now = new Date()) {
  const d = new Date(now);
  const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  return next.getTime() - d.getTime();
}
