// Classify a player's answer against a question's top three (banned) and used (safe) lists.
import { normalize, singular } from './normalize.js';

const MAX_INPUT = 80;

/** Matching forms of one normalised string: itself, singular, an "-es" strip, and space-free versions. */
function forms(n) {
  const out = new Set([n, singular(n)]);
  const words = n.split(' ');
  const last = words[words.length - 1];
  if (last.length > 3 && last.endsWith('es')) out.add([...words.slice(0, -1), last.slice(0, -2)].join(' '));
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

function entries(question) {
  const list = [];
  (question?.top3 || []).forEach((e, i) => list.push({ entry: e, banned: true, rank: i + 1 }));
  (question?.used || []).forEach((e) => list.push({ entry: e, banned: false, rank: null }));
  return list.map((item) => {
    const names = [item.entry.answer, ...(item.entry.aliases || [])].map(normalize).filter(Boolean);
    const all = new Set();
    for (const n of names) for (const f of forms(n)) all.add(f);
    return { ...item, forms: all };
  });
}

function hit(item) {
  return item.banned
    ? { result: 'banned', answer: item.entry.answer, rank: item.rank }
    : { result: 'safe', answer: item.entry.answer, rank: null };
}

/**
 * @returns {{ result: 'banned'|'safe'|'deadend'|'empty', answer: string|null, rank: number|null }}
 */
export function classifyAnswer(input, question) {
  const n = normalize(input);
  if (!n) return { result: 'empty', answer: null, rank: null };
  if (n.length > MAX_INPUT) return { result: 'deadend', answer: null, rank: null };

  const items = entries(question);
  const inputForms = forms(n);

  // 1. Exact, alias and plural matches. Top three first: it is the authoritative list.
  for (const item of items) {
    for (const f of inputForms) if (item.forms.has(f)) return hit(item);
  }

  // 2. Fuzzy. Inputs under 4 characters never match fuzzily.
  if (n.replace(/ /g, '').length < 4) return { result: 'deadend', answer: null, rank: null };
  let best = null;
  for (const item of items) {
    let d = Infinity;
    for (const target of item.forms) {
      const max = tolerance(target.length);
      if (max === 0) continue;
      for (const f of inputForms) {
        const dist = distance(f, target, max);
        if (dist <= max && dist < d) d = dist;
      }
    }
    if (d === Infinity) continue;
    if (!best || d < best.d || (d === best.d && best.item.banned && !item.banned)) best = { item, d };
  }
  return best ? hit(best.item) : { result: 'deadend', answer: null, rank: null };
}
