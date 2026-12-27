// Estimated odds of finding a secret road, e.g. "1 in 400 drivers".
//
// Version A has no player data, so these are estimates: a base rate by question difficulty,
// varied per answer with a stable hash so every secret has its own number. Version B replaces
// this with real counts (players who found it / players who answered the question).
import { normalize } from './normalize.js';

// Typical "1 in N" for a secret answer at each difficulty.
const BASE = { 1: 150, 2: 250, 3: 450, 4: 800, 5: 1500 };

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function round(n) {
  const step = n < 1000 ? 10 : 100;
  return Math.max(step, Math.round(n / step) * step);
}

/** Estimated N in "1 in N drivers find this road" for a secret answer of a question. */
export function secretOdds(question, answer) {
  const d = Math.min(5, Math.max(1, Math.round(Number(question?.difficulty) || 2)));
  const spread = 0.6 + hash(`${question?.id || ''}:${normalize(String(answer || ''))}`) * 1.4; // 0.6x to 2x
  return Math.min(5000, Math.max(50, round(BASE[d] * spread)));
}

export function formatOdds(n) {
  return `1 in ${Number(n).toLocaleString('en-GB')}`;
}
