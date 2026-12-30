// Classify a player's answer against a question's top three (banned), used and secret (safe) lists.
import { normalize, singular } from './normalize.js';
import { SYNONYMS, NUMBERS, FILLERS } from '../data/synonyms.js';

const MAX_INPUT = 80;
/** "seven" and "7" are the same word, both ways. */
const NUMBER_SWAP = new Map(NUMBERS.flatMap((w, i) => [[w, String(i)], [String(i), w]]));

/** Matching forms of one normalised string: itself, singular, an "-es" strip, and space-free versions. */
function forms(n) {
  const out = new Set([n, singular(n)]);
  const words = n.split(' ');
  const last = words[words.length - 1];
  if (last.length > 3 && last.endsWith('es')) out.add([...words.slice(0, -1), last.slice(0, -2)].join(' '));
  for (const f of [...out]) {
    const swapped = f.split(' ').map((w) => NUMBER_SWAP.get(w) ?? w).join(' ');
    if (swapped !== f) out.add(swapped);
  }
  for (const f of [...out]) if (f.includes(' ')) out.add(f.replace(/ /g, ''));
  return out;
}

/** Typos allowed for a target of this length. */
function tolerance(len) {
  if (len < 4) return 0;
  if (len <= 8) return 1;
  return 2;
}

/** Optimal-string-alignment Damerau-Levenshtein distance, giving up past `max`. */
export function distance(a, b, max = Infinity) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const rows = [];
  for (let i = 0; i <= a.length; i++) {
    rows.push(new Array(b.length + 1).fill(0));
    rows[i][0] = i;
  }
  for (let j = 0; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, rows[i - 2][j - 2] + 1);
      rows[i][j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
  }
  return rows[a.length][b.length];
}

/** Road kind for the safe answer at index `i` of a used list of length `n` (most popular first). */
function roadFor(i, n) {
  const close = n < 6 ? 2 : 3;
  if (i < close) return 'close';
  if (n >= 6 && i >= n - Math.floor(n / 3)) return 'alley';
  return 'side';
}

/** Loose spelling: UK/US endings, doubled letters, -ing and a final e, number words. Both sides get it. */
const NUM = new Map(NUMBERS.map((w, i) => [w, String(i)]));
function canonWord(w) {
  if (NUM.has(w)) return NUM.get(w);
  if (w.length > 4) {
    w = w.replace(/isation$/, 'ization').replace(/is(e|ed|es|ing)$/, 'iz$1').replace(/yse$/, 'yze')
      .replace(/our$/, 'or').replace(/ours$/, 'ors').replace(/tre$/, 'ter').replace(/bre$/, 'ber')
      .replace(/ogue$/, 'og').replace(/ae/g, 'e');
  }
  w = w.replace(/(.)\1+/g, '$1');
  if (w.length > 5 && w.endsWith('ing')) w = w.slice(0, -3);
  if (w.length > 3 && w.endsWith('e')) w = w.slice(0, -1);
  return w;
}
export function canon(n) {
  return n.split(' ').map(canonWord).join(' ');
}

const FILLER_RE = new RegExp(`^(?:(?:${FILLERS.join('|')}) )+`);
function stripFillers(n) {
  const out = n.replace(FILLER_RE, '');
  return out || n;
}

/** Synonym groups by every normalised form of every member. */
const GROUPS = new Map();
for (const group of SYNONYMS) {
  const members = group.map(normalize).filter(Boolean);
  for (const m of members) for (const f of forms(m)) {
    if (!GROUPS.has(f)) GROUPS.set(f, new Set());
    for (const other of members) GROUPS.get(f).add(other);
  }
}

function looseOf(rawForms) {
  const out = new Set();
  for (const f of rawForms) { out.add(canon(f)); out.add(canon(f).replace(/ /g, '')); }
  return out;
}

const cache = new WeakMap();
function entries(question) {
  if (question && cache.has(question)) return cache.get(question);
  const list = [];
  (question?.top3 || []).forEach((e, i) => list.push({ entry: e, banned: true, rank: i + 1, road: null }));
  const used = question?.used || [];
  used.forEach((e, i) => list.push({ entry: e, banned: false, rank: null, road: roadFor(i, used.length) }));
  (question?.secret || []).forEach((e) => list.push({ entry: e, banned: false, rank: null, road: 'secret' }));
  // Answers other players added by crashing on them. Nobody planned for these, so they're back alleys: safe, no star.
  (question?.found || []).forEach((e) => list.push({ entry: e, banned: false, rank: null, road: 'alley', found: true }));
  const items = list.map((item) => {
    // Which real word each form came from, so "Did you mean…?" offers the word the
    // player nearly typed ("hen"), never a different word for the same answer ("Chicken").
    const word = new Map();
    const say = (f, w) => { if (!word.has(f)) word.set(f, w); };
    const spelled = [item.entry.answer, ...(item.entry.aliases || [])].filter((w) => normalize(w));
    const raw = new Set();
    for (const w of spelled) for (const f of forms(normalize(w))) { raw.add(f); say(f, w); }
    for (const w of spelled) for (const f of looseOf(forms(normalize(w)))) say(f, w);
    // Synonyms join through any raw form of this answer.
    const syn = new Set();
    for (const f of raw) for (const m of GROUPS.get(f) || []) for (const g of forms(m)) { syn.add(g); say(g, m); for (const l of looseOf([g])) say(l, m); }
    for (const f of raw) syn.delete(f);
    const loose = new Set([...looseOf(raw), ...syn, ...looseOf(syn)]);
    return { ...item, forms: raw, syn, loose, word };
  });
  // A loose form or synonym that fits two answers is too risky to use for either.
  // An added answer never takes a form away from one of ours: it gives way instead.
  const ours = new Set(items.filter((it) => !it.found).flatMap((it) => [...it.forms, ...it.loose]));
  for (const it of items) if (it.found) for (const f of [...it.loose]) if (ours.has(f)) it.loose.delete(f);
  const owners = new Map();
  items.forEach((it, i) => {
    for (const f of it.found ? [...it.forms].filter((x) => !ours.has(x)) : it.forms) (owners.get(f) || owners.set(f, new Set()).get(f)).add(i);
    for (const f of it.loose) (owners.get(f) || owners.set(f, new Set()).get(f)).add(i);
  });
  items.forEach((it, i) => {
    for (const f of [...it.loose]) {
      const o = owners.get(f);
      if (it.forms.has(f)) { it.loose.delete(f); continue; }
      if (o.size > 1) it.loose.delete(f);
    }
    it.fuzzy = it.forms;
  });
  if (question && typeof question === 'object') cache.set(question, items);
  return items;
}

const miss = (result) => ({ result, answer: null, rank: null, road: null });

function hit(item) {
  return item.banned
    ? { result: 'banned', answer: item.entry.answer, rank: item.rank, road: null }
    : { result: 'safe', answer: item.entry.answer, rank: null, road: item.road };
}

/** Typos worth asking about (one more than we accept on our own). */
function askTolerance(len) {
  if (len < 4) return 0;
  if (len === 4) return 1;
  if (len <= 8) return 2;
  return 3;
}

/** Order options by spelling only, never by safe or banned. */
const shuffleSafe = (list) => [...list].sort((a, b) => (a.word || a.item.entry.answer).localeCompare(b.word || b.item.entry.answer));
const asCandidate = (c) => ({ answer: c.item.entry.answer, word: cap(c.word || c.item.entry.answer), banned: c.item.banned, rank: c.item.rank, d: c.d });
const cap = (w) => String(w).replace(/^\s*\S/, (x) => x.toUpperCase());
const wordFor = (item, f) => item.word.get(f) || item.entry.answer;
const better = (a, b) => a.d - b.d || (a.item.banned === b.item.banned ? a.i - b.i : a.item.banned ? 1 : -1);

/**
 * Full matcher used by runs. Besides the four classic fields it gives:
 *   via: 'exact' | 'synonym' | 'typo' (how the answer was read), and for
 *   result 'unclear', candidates to offer as "Did you mean…?", best first.
 * A typo never lands on a top-three answer without asking, and never picks
 * between two answers on its own.
 */
export function matchAnswer(input, question) {
  const n0 = normalize(input);
  if (!n0) return { ...miss('empty'), via: null };
  if (n0.length > MAX_INPUT) return { ...miss('deadend'), via: null };
  const n = stripFillers(n0);
  const items = entries(question);
  const inputForms = new Set([...forms(n), ...forms(n0)]);
  const inputLoose = new Set([...inputForms, ...looseOf(inputForms)]);

  // 1. Exact, alias and plural matches. Top three first: it is the authoritative list.
  for (const item of items) for (const f of inputForms) if (item.forms.has(f)) return { ...hit(item), via: 'exact' };

  // 2. Loose spelling and synonyms, only where they point at one answer.
  const loose = items.filter((item) => [...inputLoose].some((f) => item.loose.has(f) || item.forms.has(f)));
  if (loose.length === 1) {
    const item = loose[0];
    const bySynonym = [...inputForms].some((f) => item.syn.has(f));
    if (bySynonym) return { ...hit(item), via: 'synonym' };
    // A spelling slip: always check first, safe or not, so the question gives nothing away.
    const f = [...inputLoose].find((x) => item.loose.has(x) || item.forms.has(x));
    const c = asCandidate({ item, d: 0, word: wordFor(item, f) });
    return { ...miss('unclear'), via: 'typo', candidates: [c], tol: 0, best: c };
  }

  // 3. Typos.
  const compact = n.replace(/ /g, '');
  const scored = [];
  if (compact.length >= 4) {
    items.forEach((item, i) => {
      let d = Infinity;
      let tol = 0;
      let near = null;
      for (const target of item.fuzzy) {
        const max = askTolerance(target.length);
        if (max === 0) continue;
        for (const f of inputForms) {
          const dist = distance(f, target, max);
          if (dist <= max && dist < d) { d = dist; tol = tolerance(target.length); near = target; }
        }
      }
      if (d !== Infinity) scored.push({ item, i, d, tol, word: wordFor(item, near) });
    });
  }
  scored.sort(better);
  if (scored.length) {
    const best = scored[0];
    const near = scored.filter((c) => c.d <= best.d + 1).slice(0, 3);
    // Every typo asks, safe or top three, and the options are in alphabetical order,
    // so "Did you mean…?" never hints at which answers are dangerous.
    return { ...miss('unclear'), via: 'typo', candidates: shuffleSafe(near).map(asCandidate), tol: best.tol, best: asCandidate(best) };
  }

  // 4. A known answer inside a longer phrase ("ham and pineapple", "a big pizza with ham").
  const padded = ` ${n} `;
  const inside = items
    .map((item, i) => ({ item, i, d: 0, f: [...item.forms, ...item.loose].filter((f) => f.length >= 3 && f !== n && padded.includes(` ${f} `)) }))
    .filter((c) => c.f.length)
    .map((c) => ({ ...c, word: wordFor(c.item, c.f.sort((a, b) => b.length - a.length)[0]) }));
  if (inside.length) return { ...miss('unclear'), via: 'phrase', candidates: shuffleSafe(inside.sort(better).slice(0, 3)).map(asCandidate) };
  return { ...miss('deadend'), via: null };
}

/**
 * Lists checked: top3 (banned), used (safe, road by position), optional secret (safe, secret road).
 * Best guess, never asks: used by the practice round and tests.
 * @returns {{ result: 'banned'|'safe'|'deadend'|'empty', answer: string|null, rank: number|null,
 *   road: 'close'|'side'|'alley'|'secret'|null }}
 */
export function classifyAnswer(input, question) {
  const m = matchAnswer(input, question);
  if (m.result === 'unclear') {
    const c = m.via === 'typo' ? m.best : null;
    if (c && c.d <= m.tol) {
      const item = entries(question).find((it) => it.entry.answer === c.answer);
      return hit(item);
    }
    return miss('deadend');
  }
  return { result: m.result, answer: m.answer, rank: m.rank, road: m.road };
}

/** Classify by a chosen canonical answer (after "Did you mean…?"). */
export function answerByName(name, question) {
  const item = entries(question).find((it) => it.entry.answer === name);
  return item ? hit(item) : miss('deadend');
}
