// The six game modes. Each is a small set of rules on top of an ordinary run (runs.js keeps the clock,
// the saving and the checks). What a mode needs to remember lives in the run's `extra`, and only what
// `show` and `view` return ever reaches the browser.
//
//   deal(today, freeSet)   the questions and starting `extra` for a new run
//   resumes                a run under way is picked up again, so reloading can't undo a bad answer
//   limit(index, extra)    ms allowed for a question, or null for no clock
//   ask(q, index, extra)   what to add to `extra` when a question is first shown
//   show(extra)            what goes out with the question
//   view(extra, state)     what goes out with the run
//   judge(...)             for modes played by tapping words: takes over the whole answer
//   check(...)             for typed modes: a result of the mode's own, or nothing
import { matchAnswer } from '../js/game/match.js';
import { normalize } from '../js/game/normalize.js';
import { ApiError } from './http.js';
import { endlessIds, questionsFor, shuffle } from './content.js';

const SEC = 1000;
const rand = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const pick = (list) => list[rand(list.length)];
const names = (list) => list.map((e) => e.answer);
const stock = (today, ok = () => true) => questionsFor(endlessIds(today, 'normal')).filter(ok);
const idsOf = (list, n) => list.slice(0, n).map((q) => q.id);
const ended = (s) => s.status !== 'playing';
const wrongWord = () => new ApiError(400, 'bad_request', 'That was not one of the words.');

/* ---------- Take the Exit ---------- */

export const EXIT_ROADS = 10;
/** Bad roads out of four, by how many you've passed. Only three answers are ever banned. */
export const badRoads = (index) => (index < 2 ? 1 : index < 5 ? 2 : 3);
/** The first safe road is worth one star, the second two, and so on. */
export const potAfter = (safe) => (safe * (safe + 1)) / 2;

const exit = {
  openEnded: true,
  resumes: true,
  deal: (today) => ({ ids: idsOf(stock(today, (q) => q.used.length >= 8), EXIT_ROADS), extra: {} }),
  limit: () => 12 * SEC,
  ask(q, index) {
    const bad = badRoads(index);
    const used = names(q.used);
    // Early on the safe words sound safe. Later they're the ones that nearly made the top three.
    const safe = index < 3 ? used.slice(4, 14) : used.slice(0, 5);
    return { words: shuffle([...shuffle(names(q.top3)).slice(0, bad), ...shuffle(safe).slice(0, 4 - bad)]) };
  },
  show: (x) => ({ words: x.words }),
  view: (x, s) => ({ pot: ended(s) && s.status === 'gridlocked' ? 0 : potAfter(s.safeCount), next: s.safeCount + 1, bad: badRoads(s.index), offer: !!x.offer, lost: s.status === 'gridlocked' || s.status === 'outoffuel' ? potAfter(s.safeCount) : 0 }),
  judge({ run, q, extra, body }) {
    if (!extra.words?.includes(body.input)) throw wrongWord();
    const res = run.submit(body.input, { as: body.input });
    const top = names(q.top3);
    return { result: res.result, answer: res.answer, rank: res.rank, bad: extra.words.filter((w) => top.includes(w)), extra: { offer: run.state.status === 'playing', words: null } };
  },
};

/* ---------- Lying Sat Nav ---------- */

/** It never lies on the first three questions: you have to trust it first. */
export const LIE_FROM = 3;
const satnav = {
  deal: (today) => ({ ids: idsOf(stock(today, (q) => q.used.length >= 8), 10), extra: { lieAt: LIE_FROM + rand(5), trusted: 0 } }),
  limit: () => 12 * SEC,
  ask(q, index, x) {
    if (index === x.lieAt) return { says: pick(names(q.top3)), lie: true };
    // The truth has to sound dodgy half the time, or the lie would stand out.
    const used = names(q.used);
    return { says: pick(rand(2) ? used.slice(0, 3) : used.slice(3, 12)), lie: false };
  },
  show: (x) => ({ says: x.says }),
  view: (x, s) => ({ trusted: x.trusted, ...(ended(s) ? { lied: s.index >= x.lieAt && (s.index > x.lieAt || !!x.lieWord) ? { question: x.lieAt + 1, word: x.lieWord, fell: s.status === 'gridlocked' && !!x.fell } : null } : {}) }),
  after: ({ res, extra: x }) => {
    const followed = res.answer === x.says;
    return { trusted: x.trusted + (followed && res.result === 'safe' ? 1 : 0), ...(x.lie ? { lieWord: x.says, fell: followed } : {}) };
  },
};

/* ---------- Same Road ---------- */

export const SAME_CRASHES = 3;
const same = {
  openEnded: true,
  deal: (today) => ({ ids: idsOf(stock(today, (q) => q.used.length >= 6), 30), extra: { crashes: 0 } }),
  limit: () => null,
  ask: (q) => ({ words: shuffle([...shuffle(names(q.top3)).slice(0, 2), ...shuffle(names(q.used).slice(0, 8)).slice(0, 4)]) }),
  show: (x) => ({ words: x.words }),
  view: (x) => ({ crashes: x.crashes, spare: SAME_CRASHES - x.crashes }),
  /** Both words arrive together, after the second player has picked. */
  judge({ run, q, extra, body }) {
    const { input: a, second: b } = body;
    if (!extra.words?.includes(a) || !extra.words.includes(b)) throw wrongWord();
    const bad = extra.words.filter((w) => names(q.top3).includes(w));
    if (a === b && !bad.includes(a)) {
      run.submit(a, { as: a });
      return { result: 'safe', answer: a, bad, extra: { words: null } };
    }
    const crashes = extra.crashes + 1;
    const how = { result: 'missed', answer: a === b ? a : `${a} / ${b}` };
    if (crashes >= SAME_CRASHES) run.fail(how.answer, how); else run.skip(how.answer, how);
    return { result: a === b ? 'both' : 'missed', bad, extra: { words: null, crashes } };
  },
};

/* ---------- Don't Look Back ---------- */

export const GAP_START = 18 * SEC;
export const GAP_MAX = 20 * SEC;
/** Seconds you pull away with each safe answer. It shrinks, so the truck always wins in the end. */
export const pullAway = (index) => Math.max(3.5, 8 - index * 0.35) * SEC;
/** The free questions of Don't Look Back: the same ten every time. They're never in a daily game. */
export const FREE_SET = Object.freeze([
  'ice-cream-flavour', 'vehicle', 'safari-animal', 'sandwich-filling', 'school-subject',
  'weather', 'beach-item', 'video-game', 'dinosaur', 'landmark',
]);
const mirror = {
  openEnded: true,
  deal: (today, freeSet) => ({ ids: freeSet ? [...FREE_SET] : endlessIds(today, 'normal'), extra: { gap: GAP_START, ...(freeSet ? { freeSet } : {}) } }),
  limit: (index, x) => x.gap,
  ask: () => ({}),
  show: () => ({ full: GAP_MAX / SEC }),
  view: (x) => (x.freeSet ? { freeSet: true } : {}),
  crash: (x) => ({ gap: Math.max(0, x.gap - 1.5 * SEC) }),
  after: ({ res, extra: x, index, spent }) => (res.result === 'safe' ? { gap: Math.min(GAP_MAX, Math.max(0, x.gap - spent) + pullAway(index)) } : {}),
};

/* ---------- Set the Trap ---------- */

const trap = {
  needsTrap: true,
  deal: (today) => ({ ids: idsOf(stock(today, (q) => q.used.length >= 8), 10), extra: {} }),
  limit: () => 15 * SEC,
  ask: () => ({}),
  show: () => ({}),
  view: (x, s) => ({ ...(ended(s) && x.trap ? { trap: x.trap } : {}), ...(x.dodged ? { dodged: x.dodged } : {}) }),
  check({ q, extra, input, as }) {
    const said = as || matchAnswer(input, q).answer;
    return said && said === extra.trap ? { result: 'trapped', answer: said } : null;
  },
  /** Once a question is passed its trap can be shown, and the next one is still to be set. */
  after: ({ res, extra: x }) => (res.result === 'safe' ? { trap: null, dodged: x.trap } : {}),
};

/* ---------- Flat Tyre ---------- */

/** Eight, not ten: with more letters gone there would be nothing left to say. */
export const FLAT_QUESTIONS = 8;
/** The letters an answer can no longer be typed with. Spaces and marks don't count. */
export const usesLost = (text, lost) => [...lost].filter((l) => normalize(text).toUpperCase().includes(l));
/** A question is fair while at least this many different safe answers can still be typed. */
export const FAIR = 4;
const typable = (q, lost) => q.used.filter((e) => [e.answer, ...e.aliases].some((w) => !usesLost(w, lost).length)).length;

/** Which letters go, and in what order: A, E and T are all gone by question six. */
function dealLetters() {
  const mild = shuffle([...'BFHKPVWY']);
  return [mild[0], ...shuffle(['A', 'T', mild[1], mild[2]]), 'E', mild[3], mild[4]].slice(0, FLAT_QUESTIONS);
}
function dealFlat(today) {
  const qs = stock(today);
  for (let go = 0; go < 60; go++) {
    const lost = dealLetters();
    const pool = qs.slice();
    const ids = [];
    // The last questions are the hardest to fill, so they choose first.
    for (let n = lost.length; n >= 1; n--) {
      const at = pool.findIndex((q) => typable(q, lost.slice(0, n)) >= FAIR);
      if (at < 0) break;
      ids.unshift(pool.splice(at, 1)[0].id);
    }
    if (ids.length === lost.length) return { ids, extra: { lost: lost.join('') } };
  }
  throw new Error('no fair Flat Tyre run could be dealt');
}
const flat = {
  deal: dealFlat,
  limit: () => 20 * SEC,
  ask: (q, index) => ({ gone: index + 1 }),
  show: (x) => ({ lost: x.lost.slice(0, x.gone) }),
  view: () => ({}),
  check({ extra, input }) {
    const letters = usesLost(input, extra.lost.slice(0, extra.gone));
    return letters.length ? { result: 'lost', letters } : null;
  },
  /** "Did you mean cat?" is no help when you can't type an A. */
  offers: (candidates, x) => candidates.filter((c) => !usesLost(c.answer, x.lost.slice(0, x.gone)).length),
};

export const GAMES = Object.freeze({ exit, satnav, same, mirror, trap, flat });
