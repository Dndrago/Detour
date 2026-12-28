// The licence plate: a player's name on a plate whose colour shows the furthest area they've reached.
// Escaping the city earns a gold plate with the date. Pure: no DOM, no storage.

export const NAME_MIN = 3;
export const NAME_MAX = 12;
const NAME_RE = /^[A-Za-z0-9_]+$/;

// Rude words. Folded first: look-alike digits become letters (0->o, 1->i, 3->e, 4->a, 5->s, 7->t, 8->b).
// Long, unambiguous words are blocked anywhere in the name. Short ones (which hide inside ordinary names,
// like "hell" in Michelle or "tit" in Titan) only count as a whole part of the name, or at its start or end,
// after known innocent words are taken out. Kept blunt: version B can check names on a server.
const ANYWHERE = [
  'fuck', 'fuk', 'fck', 'shit', 'cunt', 'bitch', 'bastard', 'penis', 'vagina', 'pussy', 'twat', 'wank', 'slut',
  'whore', 'porn', 'rape', 'nazi', 'hitler', 'nigg', 'retard', 'bollock', 'tosser', 'dildo', 'wanker',
];
const SHORT = [
  'ass', 'arse', 'tit', 'tits', 'cum', 'sex', 'poo', 'poop', 'dick', 'cock', 'hell', 'kill', 'piss', 'crap', 'damn',
  'boob', 'fag', 'spaz', 'paki', 'chink', 'kkk', 'prick', 'nude', 'suicide', 'butt', 'balls', 'knob', 'turd',
];
const INNOCENT = [
  'michelle', 'rochelle', 'cassie', 'cassidy', 'pooja', 'arsenal', 'titan', 'hancock', 'peacock', 'scunthorpe',
  'cumbria', 'cumber', 'kassim', 'lassie', 'hellboy', 'dickinson', 'dickens', 'sextant', 'class', 'pass', 'grass',
  'glass', 'mass', 'bass', 'brass', 'hello', 'shell', 'skill', 'title', 'scrap', 'cocktail', 'assist', 'assassin',
  'spoon', 'pool', 'poodle', 'essex', 'sussex', 'titanic', 'helen', 'button', 'butter', 'knobby', 'shitake',
  'cockpit', 'dickson', 'hellas', 'sassy', 'jessica', 'vanessa', 'melissa', 'larissa', 'clarissa', 'nicholas',
  'thomas', 'douglas', 'cumming', 'buttercup', 'grasshopper', 'compass', 'bassist', 'massive', 'passion',
];

function fold(s) {
  return s.toLowerCase()
    .replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a')
    .replace(/5/g, 's').replace(/7/g, 't').replace(/8/g, 'b');
}

export function isRude(name) {
  const raw = String(name || '');
  // Parts split on "_", with digits at the ends dropped (Michelle1 -> michelle, sh1t22 -> sh1t).
  const parts = raw.split('_').map((p) => fold(p.replace(/^\d+|\d+$/g, ''))).filter(Boolean);
  const whole = parts.join('');
  let cleaned = whole;
  for (const ok of INNOCENT) cleaned = cleaned.split(ok).join('-');
  if (ANYWHERE.some((w) => cleaned.includes(w))) return true;
  for (let part of [...parts, whole]) {
    for (const ok of INNOCENT) part = part.split(ok).join('-');
    for (const seg of part.split('-').filter(Boolean)) {
      if (SHORT.some((w) => seg === w || seg === `${w}s` || seg.startsWith(w) && /^(er|ers|ed|ing|y|hole|head|face|wipe)$/.test(seg.slice(w.length)) || seg.endsWith(w) && seg.length - w.length <= 4)) return true;
    }
  }
  return false;
}

/** Six digits or more could be a phone number or a birthday, so those never go on the leaderboard. */
export const readsLikeNumber = (name) => (String(name).match(/\d/g) || []).length >= 6;

/**
 * Checks a plate name. Returns { ok: true, name } or { ok: false, reason } with a reason a player can act on.
 */
export function validateUsername(input) {
  const name = String(input ?? '').trim();
  if (name.length < NAME_MIN) return { ok: false, reason: `Too short: ${NAME_MIN} or more.` };
  if (name.length > NAME_MAX) return { ok: false, reason: `Too long: ${NAME_MAX} at most.` };
  if (!NAME_RE.test(name)) return { ok: false, reason: 'Letters, numbers and _ only.' };
  if (!/\d/.test(name)) return { ok: false, reason: 'Add a number.' };
  if (isRude(name)) return { ok: false, reason: "That name isn't allowed. Try another." };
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
 * @param {{ username?: string|null, bestDistrictId?: string|null, escapedOn?: string|null, supporter?: boolean }} p
 */
export function plateFor({ username = null, bestDistrictId = null, escapedOn = null, supporter = false } = {}) {
  const t = escapedOn ? TIERS.openroad : (TIERS[bestDistrictId] || TIERS.none);
  return {
    name: username || null,
    tier: t.tier,
    label: t.label,
    gold: t.tier === 'gold',
    supporter: !!supporter,
    date: escapedOn ? plateDate(escapedOn) : null,
  };
}

/** One line for share text, e.g. "🚗 ZOOM_42 · Back Streets plate". Null without a name. */
export function plateShareLine(plate) {
  if (!plate || !plate.name) return null;
  return plate.gold ? `🏆 ${plate.name} · all 10 on ${plate.date}` : `🚗 ${plate.name} · ${plate.label} plate`;
}
