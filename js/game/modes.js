// Every road on the "More roads" page, in the order you drive past them.
// `paid` needs the paid version. `ready` is false until a mode can be played: its sign says so.
// `steps` are the beats of its preview: how long each lasts (ms) and the caption in the full-size version.
export const MODES = Object.freeze([
  {
    id: 'exit', name: 'Take the Exit', who: 'solo', paid: true, ready: false, neon: '#6FC3FF',
    freeDaily: true,
    rule: 'Four roads. Pick a safe one, then leave with your stars or risk them all.',
    href: '/play?mode=exit',
    steps: [
      { ms: 1900, say: 'Four roads. Only some are safe.' },
      { ms: 1500, say: 'Pick a safe one and win stars.' },
      { ms: 2200, say: 'Now choose. Take the exit and keep them, or drive on for more.' },
      { ms: 1900, say: 'Pick a bad road and the lot is gone.' },
    ],
  },
  {
    id: 'endless', name: 'Endless drive', who: 'solo', paid: false, ready: true, neon: '#FFC654',
    rule: "Keep going until you're gridlocked. With or without a timer.",
    href: '/play?mode=endless',
    steps: [{ ms: 800 }, { ms: 800 }, { ms: 800 }, { ms: 1300 }],
  },
  {
    id: 'satnav', name: 'Lying Sat Nav', who: 'solo', paid: true, ready: false, neon: '#FF86CB',
    rule: 'It tells you what to say. Once a run, it lies.',
    href: '/play?mode=satnav',
    steps: [
      { ms: 2000, say: 'Your sat nav gives you an answer.' },
      { ms: 1500, say: "It's right. So you start to trust it." },
      { ms: 2100, say: 'Then, once a run, it lies.' },
      { ms: 1900, say: "You'll never know when." },
    ],
  },
  {
    id: 'mirror', name: "Don't Look Back", who: 'solo', paid: true, ready: false, neon: '#FF6464',
    rule: "There's a truck in your mirror. Don't let it catch you.",
    href: '/play?mode=mirror',
    steps: [
      { ms: 1700, say: "There's a truck in your mirror." },
      { ms: 1500, say: 'Every second you wait, it gets closer.' },
      { ms: 1500, say: 'Answer fast to pull away.' },
      { ms: 1400, say: "If it catches you, you'll know about it. Jumpscare every time." },
    ],
  },
  {
    id: 'flat', name: 'Flat Tyre', who: 'solo', paid: true, ready: false, neon: '#FF9F57',
    rule: 'You lose a letter every question. Good luck with the animals.',
    href: '/play?mode=flat',
    steps: [
      { ms: 1700, say: 'Every question, you lose another letter.' },
      { ms: 1900, say: "Cat? You haven't got an A. Or a T." },
      { ms: 2000, say: 'Dog. Still rolling.' },
    ],
  },
  {
    id: 'rush', name: 'Rush Hour', who: 'solo', paid: true, ready: true, neon: '#F6E267',
    rule: 'Top five banned, and the fuel goes fast.',
    href: '/play?mode=endless&kind=rush',
    steps: [
      { ms: 1500, say: 'The top three are always banned.' },
      { ms: 1700, say: 'In Rush Hour, so are fourth and fifth.' },
      { ms: 1700, say: 'And your fuel goes much faster.' },
    ],
  },
  {
    id: 'beyond', name: 'Beyond the City', who: 'solo', paid: true, ready: true, neon: '#C9B8FF',
    rule: 'Ten harder questions a week, from the coast to outer space.',
    href: null, // opens a list of drives
    steps: [
      { ms: 1700, say: 'Past the last street light there is a coast.' },
      { ms: 1700, say: 'After the coast, a desert.' },
      { ms: 2000, say: 'After the desert, outer space.' },
    ],
  },
  {
    id: 'past', name: 'Past runs', who: 'solo', paid: false, ready: true, neon: '#7FE3DA',
    rule: "Missed a day? Yesterday's run is free.",
    href: null, // opens a list of runs
    steps: [{ ms: 1300 }, { ms: 1300 }, { ms: 1500 }],
  },
  {
    id: 'same', name: 'Same Road', who: 'friend', paid: true, ready: false, neon: '#8FF0A8',
    rule: 'Two of you, one phone. Secretly say the same safe answer.',
    href: '/play?mode=same',
    steps: [
      { ms: 1800, say: 'You both answer in secret.' },
      { ms: 1700, say: 'Same safe answer? You both drive on.' },
      { ms: 1500, say: 'Next question. No talking.' },
      { ms: 1800, say: 'Different answers? You both crash.' },
    ],
  },
  {
    id: 'trap', name: 'Set the Trap', who: 'friend', paid: true, ready: false, neon: '#FF7FA6',
    rule: 'Your friend picks one word. Say it and the truck hits you.',
    href: '/play?mode=trap',
    steps: [
      { ms: 2000, say: "Your friend sets a trap on the word they think you'll say." },
      { ms: 1700, say: "You answer. You can't see it." },
      { ms: 1800, say: 'They know you too well.' },
    ],
  },
]);

export const modeById = (id) => MODES.find((m) => m.id === id) || null;

/** 'open', 'free' (today's free go is waiting), 'locked' or 'soon'. */
export function modeState(mode, { tank = false, freeLeft = {} } = {}) {
  if (!mode.ready) return 'soon';
  if (!mode.paid || tank) return 'open';
  return mode.freeDaily && freeLeft[mode.id] ? 'free' : 'locked';
}
