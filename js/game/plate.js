// The licence plate: a player's name on a plate whose colour shows the furthest area they've reached.
// Escaping the city earns a gold plate with the date. Pure: no DOM, no storage.

export const NAME_MIN = 3;
export const NAME_MAX = 12;
const NAME_RE = /^[A-Za-z0-9_]+$/;

// Rude words, checked after folding look-alike digits (0->o, 1->i, 3->e, 4->a, 5->s, 7->t, 8->b) and dropping "_".
// Kept short and blunt: version B can check names on a server.
const BLOCKED = [
  'fuck', 'fuk', 'fck', 'shit', 'cunt', 'bitch', 'bastard', 'dick', 'cock', 'penis', 'vagina', 'pussy', 'twat',
  'wank', 'prick', 'slut', 'whore', 'arse', 'ass', 'boob', 'tit', 'cum', 'sex', 'porn', 'nude', 'rape', 'nazi',
  'hitler', 'kkk', 'nigg', 'nigga', 'fag', 'retard', 'spaz', 'paki', 'chink', 'kill', 'suicide', 'piss', 'poo',
  'crap', 'bollock', 'tosser', 'damn', 'hell',
];
// Words that contain a blocked word but are fine (e.g. "class", "hello", "skill", "title").
const ALLOWED = ['class', 'pass', 'grass', 'glass', 'mass', 'bass', 'brass', 'hello', 'shell', 'skill', 'title', 'tito', 'scrap', 'cocktail', 'peacock', 'dickens', 'sussex', 'essex', 'assist', 'assassin', 'cumber', 'spoon', 'pool', 'poodle', 'hellen', 'helly'];

function fold(s) {
  return s.toLowerCase().replace(/_/g, '')
    .replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a')
    .replace(/5/g, 's').replace(/7/g, 't').replace(/8/g, 'b');
}

export function isRude(name) {
  let f = fold(String(name || ''));
  for (const ok of ALLOWED) f = f.split(ok).join('-');
  return BLOCKED.some((w) => f.includes(w));
}

/**
 * Checks a plate name. Returns { ok: true, name } or { ok: false, reason } with a reason a player can act on.
 */
export function validateUsername(input) {
  const name = String(input ?? '').trim();
  if (name.length < NAME_MIN) return { ok: false, reason: `At least ${NAME_MIN} characters.` };
  if (name.length > NAME_MAX) return { ok: false, reason: `${NAME_MAX} characters at most.` };
  if (!NAME_RE.test(name)) return { ok: false, reason: 'Only letters, numbers and _ are allowed.' };
  if (!/\d/.test(name)) return { ok: false, reason: 'Add at least one number.' };
  if (isRude(name)) return { ok: false, reason: 'Pick a different name.' };
  return { ok: true, name };
}

// Plate colour by the furthest area reached. Open Road (escaped) is the gold plate.
const TIERS = {
  none: { tier: 'none', label: 'Learner' },
  downtown: { tier: 'downtown', label: 'Downtown' },
  backstreets: { tier: 'backstreets', label: 'Back Streets' },
  overpass: { tier: 'overpass', label: 'The Overpass' },
  tunnels: { tier: 'tunnels', label: 'The Tunnels' },
  pass: { tier: 'pass', label: 'The Pass' },
  openroad: { tier: 'gold', label: 'Escaped' },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-12-27' -> '27 Dec 2026' (no time-zone shifts). */
export function plateDate(dateKey) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateKey || ''));
  if (!m) return null;
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}

/**
 * What the plate shows.
 * @param {{ username?: string|null, bestDistrictId?: string|null, escapedOn?: string|null }} p
 */
export function plateFor({ username = null, bestDistrictId = null, escapedOn = null } = {}) {
  const t = escapedOn ? TIERS.openroad : (TIERS[bestDistrictId] || TIERS.none);
  return {
    name: username || null,
    tier: t.tier,
    label: t.label,
    gold: t.tier === 'gold',
    date: escapedOn ? plateDate(escapedOn) : null,
  };
}

/** One line for share text, e.g. "🚗 ZOOM_42 · Back Streets plate". Null without a name. */
export function plateShareLine(plate) {
  if (!plate || !plate.name) return null;
  return plate.gold ? `🏆 ${plate.name} · gold plate, escaped ${plate.date}` : `🚗 ${plate.name} · ${plate.label} plate`;
}
