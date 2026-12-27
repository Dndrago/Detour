// Cheeky lines for when a run ends, and the rare jumpscare decision. Pure: no DOM, no storage.
// The audience includes school children, so these tease the answer, never the player.

const CAUGHT = {
  1: [
    'Number one answer. Everyone said it. So did you.',
    '{answer}? The whole city said {answer}.',
    'Bold move. Saying exactly what everyone says.',
    'You and everyone else, bumper to bumper.',
  ],
  2: [
    '{answer} is number two. Original? Not quite.',
    'Second most popular. The crowd says thanks for joining.',
    'Two places from safe. The traffic saved you a seat.',
  ],
  3: [
    '{answer} is number three. One place from safe. Ouch.',
    'So close. A few fewer people and you\'d be free.',
    'Third place. Caught by a bumper.',
  ],
};
const RUSH = [ // fourth or fifth in Rush Hour
  '{answer} would have been safe on a normal day. This is Rush Hour.',
  'Safe most days. Not at this time of night.',
];
const FUEL = [
  'The fuel ran out. It usually does.',
  'Out of fuel. Out of ideas.',
  'Thinking is allowed. Thinking forever isn\'t.',
];
const EARLY = [ // caught on the first question
  'Gridlocked on question one. Bold strategy.',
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
  const answer = end.answer ? String(end.answer) : 'That';
  if (end.rank > 3) return pick(RUSH, seed).replaceAll('{answer}', answer);
  const rank = [1, 2, 3].includes(end.rank) ? end.rank : 1;
  const pool = end.safeCount === 0 && rank === 1 ? [...CAUGHT[1], ...EARLY] : CAUGHT[rank];
  return pick(pool, seed).replaceAll('{answer}', answer);
}

/** The one line under the gridlock: how far from safe the answer was.
 *  `cut` is how many answers are banned: three, or five in Rush Hour. */
export function placesFromSafe(rank, cut = 3) {
  if (cut !== 3) return rank === 1 ? 'The #1 answer. Everyone said it.' : `#${rank} answer. The top ${cut === 5 ? 'five' : cut} are banned.`;
  if (rank === 3) return '#3 answer. One place from safe.';
  if (rank === 2) return '#2 answer. Two places from safe.';
  return 'The #1 answer. Everyone said it.';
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
