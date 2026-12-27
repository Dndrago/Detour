// Cheeky lines for when a run ends, and the rare jumpscare decision. Pure: no DOM, no storage.
// The audience includes school children, so these tease the answer, never the player.

const CAUGHT = {
  1: [
    'The most popular answer. Everyone said it, and so did you.',
    '{answer}? The whole city said {answer}.',
    'Bold move, saying exactly what everyone says.',
    'You and every other driver, bumper to bumper.',
  ],
  2: [
    '{answer} is number two. So close to original. Not very close.',
    'Second most popular. The crowd says thanks for joining.',
    'Two places from safe. The traffic saved you a seat.',
  ],
  3: [
    '{answer} is number three. One place from safe. Ouch.',
    'So close. One fewer person and you were free.',
    'Third place. The traffic got you by a bumper.',
  ],
};
const FUEL = [
  'The clock won. It usually does.',
  'Out of fuel and out of ideas.',
  'Thinking is allowed. Thinking forever is not.',
];
const EARLY = [ // caught on the first question
  'Caught on question one. Bold strategy.',
  'That was a short drive.',
];

function pick(list, seed) {
  const i = Math.abs(Math.floor(seed)) % list.length;
  return list[i];
}

/**
 * A taunt for how the run ended.
 * @param {{ status: string, rank?: number|null, answer?: string|null, safeCount?: number }} end
 * @param {number} seed any number; the same seed gives the same line
 * @returns {string|null} null for a run that escaped
 */
export function tauntFor(end, seed = 0) {
  if (!end || end.status === 'escaped' || end.status === 'cleared') return null;
  if (end.status === 'outoffuel') return pick(FUEL, seed);
  const rank = [1, 2, 3].includes(end.rank) ? end.rank : 1;
  const answer = end.answer ? String(end.answer) : 'That';
  const pool = end.safeCount === 0 && rank === 1 ? [...CAUGHT[1], ...EARLY] : CAUGHT[rank];
  return pick(pool, seed).replaceAll('{answer}', answer);
}

/** The one line under the gridlock: how far from safe the answer was. */
export function placesFromSafe(rank) {
  if (rank === 3) return '3rd most popular. One place from safe.';
  if (rank === 2) return '2nd most popular. Two places from safe.';
  return 'The most popular answer. Everyone said it.';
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
