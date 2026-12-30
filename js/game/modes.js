// Every road on the "More roads" page, in the order you drive past them.
// `supporters` modes are for supporters only. The six in releases.js come out one at a time.
// `soft` is its colour: only ever its name and small marks, never a whole background.
// `steps` are the beats of its preview: how long each lasts (ms) and the caption in the full-size version.
import { RELEASES, SUPPORTER_MODE, accessTo } from './releases.js';

export const MODES = Object.freeze([
  {
    id: 'exit', name: 'Take the Exit', who: 'solo', soft: '#6FC3FF',
    rule: "Pick one of 4 answers. If it's one of the 3 most popular, you lose all your stars.",
    href: '/play?mode=exit',
    steps: [
      { ms: 1900, say: 'You get 4 answers. Some of them are top 3.' },
      { ms: 1500, say: 'Pick one that isn\'t top 3 and you win stars.' },
      { ms: 2200, say: 'You can stop and keep your stars, or keep going to win more.' },
      { ms: 1900, say: 'Pick a top 3 answer and you lose all your stars.' },
    ],
  },
  {
    id: 'endless', name: 'Endless', who: 'solo', soft: '#FFC654',
    rule: 'The questions keep coming until you\'re out.',
    href: '/play?mode=endless',
    steps: [{ ms: 800 }, { ms: 800 }, { ms: 800 }, { ms: 1300 }],
  },
  {
    id: 'satnav', name: 'Lying Sat Nav', who: 'solo', soft: '#FF86CB',
    rule: 'The sat nav gives you the answers, but one of them is a top 3 answer.',
    lose: 'You lose if you say a top 3 answer or run out of time.',
    href: '/play?mode=satnav',
    steps: [
      { ms: 2000, say: 'The sat nav gives you an answer to every question.' },
      { ms: 1500, say: 'Most of them are safe.' },
      { ms: 2100, say: 'One of them is a top 3 answer.' },
      { ms: 1900, say: "Say that one and you're out." },
    ],
  },
  {
    id: 'mirror', name: "Don't Look Back", who: 'solo', soft: '#FF8F8F',
    rule: 'As the timer goes down, the truck gets closer. The timer never resets.',
    lose: 'You lose if it reaches you or you say a top 3 answer.',
    href: '/play?mode=mirror',
    steps: [
      { ms: 1700, say: "There's a truck behind you." },
      { ms: 1500, say: 'As the timer goes down, the truck gets closer.' },
      { ms: 1500, say: 'Each answer gives you some time back, but less every time.' },
      { ms: 1400, say: "If it reaches you, you're out. There's a loud jumpscare." },
    ],
  },
  {
    id: 'flat', name: 'Flat Tyre', who: 'solo', soft: '#FF9F57',
    rule: "Every question, there's one more letter you can't use.",
    lose: 'You lose if you say a top 3 answer or run out of time.',
    href: '/play?mode=flat',
    steps: [
      { ms: 1700, say: "Every question, there's one more letter you can't use." },
      { ms: 1900, say: "You can't say cat without an A or a T." },
      { ms: 2000, say: 'Dog still works.' },
    ],
  },
  {
    id: 'rush', name: 'Rush Hour', who: 'solo', supporters: true, soft: '#F6E267',
    rule: 'The top 5 answers are banned and you get less time.',
    href: '/play?mode=endless&kind=rush',
    steps: [
      { ms: 1500, say: 'Normally, the top 3 answers are banned.' },
      { ms: 1700, say: 'Here, the top 5 are banned.' },
      { ms: 1700, say: 'You get less time to answer too.' },
    ],
  },
  {
    id: 'beyond', name: 'Beyond the City', who: 'solo', supporters: true, soft: '#C9B8FF',
    rule: '10 harder questions, with a new set every week.',
    href: null, // opens a list of drives
    steps: [
      { ms: 1700, say: '10 harder questions. The first few are by the coast.' },
      { ms: 1700, say: 'Then you reach the desert.' },
      { ms: 2000, say: 'The last ones are in outer space.' },
    ],
  },
  {
    id: 'past', name: 'Past games', who: 'solo', soft: '#7FE3DA',
    rule: "Play the questions from days you missed.",
    href: null, // opens a list of runs
    steps: [{ ms: 1300 }, { ms: 1300 }, { ms: 1500 }],
  },
  {
    id: 'same', name: 'Same Road', who: 'friend', soft: '#8FF0A8',
    rule: 'You both have to pick the same answer without talking.',
    lose: 'You lose after 3 wrong goes.',
    href: '/play?mode=same',
    steps: [
      { ms: 1800, say: 'You each pick an answer in secret.' },
      { ms: 1700, say: 'Pick the same one and you get a point.' },
      { ms: 1500, say: 'It can\'t be a top 3 answer.' },
      { ms: 1800, say: "Get it wrong 3 times and you're out." },
    ],
  },
  {
    id: 'trap', name: 'Set the Trap', who: 'friend', soft: '#FF7FA6',
    rule: "Your friend guesses what you'll say. If they're right, you lose.",
    lose: 'You also lose if you say a top 3 answer or run out of time.',
    href: '/play?mode=trap',
    steps: [
      { ms: 2000, say: "Your friend picks the answer they think you'll give." },
      { ms: 1700, say: "You answer without knowing what they picked." },
      { ms: 1800, say: "If you say their answer, you're out." },
    ],
  },
]);

/** The soft colour for a page's game. Today's game is the logo's orange. */
export const softFor = (id, kind) => MODES.find((x) => x.id === (kind === 'rush' ? 'rush' : id === 'yesterday' ? 'past' : id))?.soft || '#FFC48F';

export const modeById = (id) => MODES.find((m) => m.id === id) || null;

const RELEASED = [SUPPORTER_MODE.id, ...RELEASES.map((r) => r.id)];

/**
 * { state, days } for one player: 'open', 'free-set', 'next', 'hidden' (see releases.js) or 'locked' (supporters only).
 */
export function modeState(mode, { supporter = false, today = 1 } = {}) {
  if (RELEASED.includes(mode.id)) return accessTo(mode.id, today, supporter);
  return { state: mode.supporters && !supporter ? 'locked' : 'open', days: null, early: false };
}

/** The modes a player can see: newest first, then the one coming next, then the older extras. */
export function modesFor(player) {
  const seen = MODES.filter((m) => modeState(m, player).state !== 'hidden');
  const rank = (m) => {
    if (!RELEASED.includes(m.id)) return 2;
    if (modeState(m, player).state === 'next') return 1;
    return -1 - RELEASES.findIndex((r) => r.id === m.id); // 0 for the supporters' mode
  };
  return seen.sort((a, b) => rank(a) - rank(b));
}
