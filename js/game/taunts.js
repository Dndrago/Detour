// Why a run ended, in one sentence, and the rare jumpscare decision. Pure: no DOM, no storage.

const PLACE = ['', 'most popular', 'second most popular', 'third most popular', 'fourth most popular', 'fifth most popular'];

/**
 * The line under the score.
 * @param {{ status: string, rank?: number|null, answer?: string|null, cut?: number }} end `cut` is how many answers are banned
 * @returns {string|null} null for a run where nothing went wrong
 */
export function endReason({ status, rank, answer, cut = 3 } = {}) {
  if (status === 'outoffuel') return 'You ran out of time.';
  if (status !== 'gridlocked') return null;
  return answer && PLACE[rank] ? `${answer} is the ${PLACE[rank]} answer.` : `You said a top ${cut} answer.`;
}

export const SCARE_CHANCE = 1 / 8;

/**
 * Whether this lost run gets a jumpscare. Never with reduced motion, never with the setting off,
 * never on someone's first run, and at most once a day.
 * @param {{ enabled: boolean, reducedMotion: boolean, runsPlayed: number, lastScareDay?: string|null, today: string, roll: number }} o
 */
export function shouldScare({ enabled, reducedMotion, runsPlayed, lastScareDay = null, today, roll }) {
  if (!enabled || reducedMotion) return false;
  if (!(runsPlayed >= 1)) return false;
  if (lastScareDay && lastScareDay === today) return false;
  return roll < SCARE_CHANCE;
}
