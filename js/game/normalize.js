// Text normalisation for answer matching. Pure, no DOM.

const ARTICLE = /^(the|a|an) (?=\S)/;

/** Lower-case, trim, strip accents and punctuation, drop a leading article, collapse spaces. */
export function normalize(str) {
  if (str === null || str === undefined) return '';
  let s = String(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  s = s.replace(/&/g, ' and ');
  s = s.replace(/['’‘`´]/g, '');
  s = s.replace(/[^a-z0-9]+/g, ' ');
  s = s.trim().replace(/\s+/g, ' ');
  return s.replace(ARTICLE, '');
}

function singularWord(w) {
  if (w.length <= 3) return w;
  if (w.endsWith('ies') && w.length > 4) return w.slice(0, -3) + 'y';
  if (/(ss|us|is)$/.test(w)) return w;
  if (/(x|z|ch|sh|ss)es$/.test(w)) return w.slice(0, -2);
  if (w.endsWith('s')) return w.slice(0, -1);
  return w;
}

/** Light plural stripping, applied to each word of an already normalised string. */
export function singular(str) {
  return String(str ?? '').split(' ').map(singularWord).join(' ');
}
