// When each game mode comes out. One new mode is free for everyone every week, counted from the launch date in js/site.js.
// Pure and shared: the server uses it to decide who may play, the pages use it to say so.
// Days are daily game numbers: launch day is 1, so week 0 starts on 1, week 1 on 8, and so on.

/** The order modes become free. To add a mode, put it at the end with the next week. */
export const RELEASES = Object.freeze([
  { id: 'flat', week: 0 },
  { id: 'exit', week: 1 },
  { id: 'satnav', week: 2 },
  { id: 'same', week: 3 },
  { id: 'trap', week: 4 },
]);

/** The supporters' mode at launch. Everyone gets its free questions. To free it for everyone, give it a week from launch. */
export const SUPPORTER_MODE = Object.freeze({ id: 'mirror', freeWeek: null });

/** Only the private test page turns this on. */
const ALL_OUT = false;

/** Supporters play new modes this many weeks early. In the launch week they have SUPPORTER_MODE instead. */
const EARLY_WEEKS = 1;
const FIRST_EARLY = 2;

const dayOf = (week) => week * 7 + 1;
const weekOf = (id) => (id === SUPPORTER_MODE.id ? SUPPORTER_MODE.freeWeek : RELEASES.find((r) => r.id === id)?.week ?? null);

/**
 * What one player can do with a mode today.
 *   'open'       play it
 *   'free-set'   play the free questions of the supporters' mode
 *   'next'       free for everyone in `days` days
 *   'hidden'     further off than that, or not a released mode at all
 */
export function accessTo(id, today, supporter = false) {
  if (ALL_OUT) return { state: 'open', days: 0, early: false };
  const week = weekOf(id);
  const days = week === null ? null : Math.max(0, dayOf(week) - today);
  if (days === 0) return { state: 'open', days, early: false };
  if (id === SUPPORTER_MODE.id) return { state: supporter ? 'open' : 'free-set', days, early: supporter };
  if (days === null) return { state: 'hidden', days, early: false };
  if (supporter && week >= FIRST_EARLY && days <= EARLY_WEEKS * 7) return { state: 'open', days, early: true };
  return { state: days <= 7 ? 'next' : 'hidden', days, early: false };
}

/** The mode on the home page: the newest one this player can play in full. */
export function newestFor(today, supporter = false) {
  const early = RELEASES.find((r) => accessTo(r.id, today, supporter).early);
  if (early) return early.id;
  if (supporter && today < dayOf(1)) return SUPPORTER_MODE.id;
  return RELEASES.filter((r) => accessTo(r.id, today).state === 'open').at(-1).id;
}

/** The next mode to become free for everyone, with how many days are left, or null when there are none to come. */
export function nextFree(today) {
  const next = RELEASES.find((r) => dayOf(r.week) > today);
  return next ? { id: next.id, days: dayOf(next.week) - today } : null;
}

/** "in 6 days", "tomorrow". */
export const inDays = (days) => (days === 1 ? 'tomorrow' : `in ${days} days`);
