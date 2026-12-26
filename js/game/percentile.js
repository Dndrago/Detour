// "You beat X% of drivers": an ESTIMATE against a fixed model of daily outcomes. Pure.
// Replace MODEL with real player data once it exists (version B). The UI must label this "estimated".

/** Players are ranked by district reached (safe answers), then stars, then gold stars as a tie-break. */
export function rankScore(summary) {
  const safe = Number(summary?.safeCount) || 0;
  const stars = Number(summary?.stars) || 0;
  const gold = Number(summary?.goldStars) || 0;
  return safe * 100 + (stars + gold) * 10 + gold;
}

// Model distribution of daily outcomes.
// 1. Where runs end, by district (matches the home page chart):
//      Downtown 41%, Back Streets 27%, The Overpass 16%, The Tunnels 10%, The Pass 5%, Open Road 1%.
//    Each district's share is split evenly between its two safe counts (0/1, 2/3, 4/5, 6/7, 8/9); 10 is Open Road.
// 2. Stars within a run: each safe answer earns a star (close call or secret road) with probability 0.3,
//    so stars ~ Binomial(safeCount, 0.3). Gold stars are not modelled separately (counted as 0), so a gold star
//    only ever helps.
// Each entry: { safeCount, stars, p, score }.
const DISTRICT_SHARE = [0.41, 0.27, 0.16, 0.10, 0.05];
const OPEN_ROAD_SHARE = 0.01;
const STAR_RATE = 0.3;

function choose(n, k) {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return r;
}

function buildModel() {
  const out = [];
  for (let safeCount = 0; safeCount <= 10; safeCount++) {
    const pSafe = safeCount === 10 ? OPEN_ROAD_SHARE : DISTRICT_SHARE[Math.floor(safeCount / 2)] / 2;
    for (let stars = 0; stars <= safeCount; stars++) {
      const pStars = choose(safeCount, stars) * STAR_RATE ** stars * (1 - STAR_RATE) ** (safeCount - stars);
      const p = pSafe * pStars;
      out.push(Object.freeze({ safeCount, stars, p, score: rankScore({ safeCount, stars, goldStars: 0 }) }));
    }
  }
  return Object.freeze(out);
}

export const MODEL = buildModel();

/**
 * Share of modelled drivers this summary strictly beats, as a whole percent clamped to 1..99.
 * Monotonic: a higher rankScore never gives a lower result.
 */
export function estimatePercentile(summary) {
  const score = rankScore(summary);
  let beaten = 0;
  for (const m of MODEL) if (m.score < score) beaten += m.p;
  return Math.min(99, Math.max(1, Math.round(beaten * 100)));
}
