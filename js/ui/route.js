// Route drawings: the bendy road a run took, the endless road strip, and the six-district route line.
import { roadIcons, ROAD_COPY, sized } from './icons.js';

const W = 640;
const H = 190;

function points() {
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    pts.push([34 + i * 57.2, 96 + Math.sin(i * 1.25 + 0.4) * 52]);
  }
  return pts;
}

// Catmull-Rom through points, as cubic beziers.
function smooth(pts) {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

const STAR_PATH = (r) => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
};

/** One stop marker per road kind. Shapes differ (circle, star, ring, outlined star), never colour alone. */
function stopMark(kind, x, y) {
  const t = `translate(${x.toFixed(1)} ${y.toFixed(1)})`;
  if (kind === 'close') return `<g transform="${t}"><path d="${STAR_PATH(15)}" fill="var(--amber)" stroke="var(--asphalt)" stroke-width="2.5" stroke-linejoin="round"/></g>`;
  if (kind === 'secret') return `<g transform="${t}"><circle r="20" fill="none" stroke="var(--secret)" stroke-width="2" stroke-dasharray="2 5"/><path d="${STAR_PATH(16)}" fill="var(--gold)" stroke="var(--secret)" stroke-width="2.5" stroke-linejoin="round"/></g>`;
  if (kind === 'alley') return `<g transform="${t}"><circle r="8" fill="var(--asphalt)" stroke="#fff" stroke-width="2.5"/><circle r="3" fill="var(--green)"/></g>`;
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="var(--green)" stroke="#fff" stroke-width="3"/>`;
}

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

function roadsFor(safeCount, roads) {
  return Array.from({ length: safeCount }, (_, i) => (Array.isArray(roads) && roads[i]) || 'side');
}

/** Plain-language summary of the roads taken, for labels and legends. */
export function roadSummary(roads) {
  const c = { close: 0, side: 0, alley: 0, secret: 0 };
  roads.forEach((r) => { c[r] = (c[r] || 0) + 1; });
  const parts = [];
  if (c.close) parts.push(plural(c.close, 'answer just outside the top 3', 'answers just outside the top 3'));
  if (c.side) parts.push(plural(c.side, 'safe answer', 'safe answers'));
  if (c.alley) parts.push(plural(c.alley, 'uncommon answer', 'uncommon answers'));
  if (c.secret) parts.push(plural(c.secret, 'rare answer', 'rare answers'));
  return { counts: c, text: parts.join(', ') };
}

/** Legend for the kinds that appear in this run, in game order. */
export function roadLegendHTML(roads) {
  const { counts } = roadSummary(roads);
  const kinds = ['close', 'side', 'alley', 'secret'].filter((k) => counts[k]);
  if (!kinds.length) return '';
  return `<ul class="road-legend" aria-label="Your answers by type">${kinds.map((k) =>
    `<li class="road-legend__item road--${k}"><span class="road-ico">${sized(roadIcons[k], 16)}</span><span>${ROAD_COPY[k].tag}</span><span class="num road-legend__n">${counts[k]}</span></li>`).join('')}</ul>`;
}

/**
 * routeMapSVG({ safeCount, status, roads }) -> SVG string.
 * Amber: the road you drove. Faint dashes: the road still ahead.
 * Each stop is marked by its road kind; a secret road lifts off as a skyway arc.
 */
export function routeMapSVG({ safeCount = 0, status = 'gridlocked', roads = [] } = {}) {
  const pts = points();
  const n = Math.max(0, Math.min(10, safeCount | 0));
  const kinds = roadsFor(n, roads);
  const driven = smooth(pts.slice(0, n + 1));
  const ahead = smooth(pts.slice(n));
  const end = pts[n];
  // Caught on the next question: mark it there, so the last safe stop stays visible.
  const caughtAt = pts[Math.min(10, n + 1)];
  const { text } = roadSummary(kinds);
  const label = status === 'escaped'
    ? `You got all 10: ${text}.`
    : `You got ${n} out of 10${n ? ` (${text})` : ''}, then ${status === 'outoffuel' ? 'ran out of time' : 'said a top 3 answer'}.`;

  // Skyways: a violet arc above each secret segment.
  const skyways = kinds.map((k, i) => {
    if (k !== 'secret') return '';
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const top = Math.min(y0, y1) - 44;
    return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}C${(x0 + 12).toFixed(1)} ${top.toFixed(1)} ${(x1 - 12).toFixed(1)} ${top.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="var(--secret)" stroke-width="3" stroke-dasharray="1 6" stroke-linecap="round"/>`;
  }).join('');

  const stops = pts.slice(1, n + 1).map(([x, y], i) => stopMark(kinds[i], x, y)).join('');

  let endMark = '';
  if (status === 'escaped') {
    endMark = `<g transform="translate(${end[0]} ${end[1]})"><circle r="16" fill="var(--amber)"/><path d="M-9 4h18M0 -9v3M-6.5 -5.5l2 2M6.5 -5.5l-2 2" stroke="var(--amber-ink)" stroke-width="2.4" stroke-linecap="round"/><path d="M-5 4a5 5 0 0 1 10 0" fill="var(--amber-ink)"/></g>`;
  } else if (status === 'outoffuel') {
    endMark = `<g transform="translate(${caughtAt[0]} ${caughtAt[1]})"><rect x="-14" y="-14" width="28" height="28" rx="6" fill="var(--asphalt)" stroke="var(--warn)" stroke-width="3"/><path d="M-5 7V-6h7v13M-7 7h11M2 -2h2.5v6" stroke="var(--warn)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  } else {
    endMark = `<g transform="translate(${caughtAt[0]} ${caughtAt[1]})"><rect x="-14" y="-14" width="28" height="28" rx="6" fill="var(--red)" stroke="#fff" stroke-width="2.5"/><path d="M-5.5 -5.5l11 11M5.5 -5.5l-11 11" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
  }

  return `<svg class="routemap" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <path d="${smooth(pts)}" fill="none" stroke="var(--asphalt)" stroke-width="22" stroke-linecap="round"/>
    <path d="${ahead}" fill="none" stroke="rgba(238,240,246,0.28)" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"/>
    ${n > 0 ? `<path class="routemap__driven" d="${driven}" fill="none" stroke="var(--amber)" stroke-width="5" stroke-linecap="round" pathLength="1"/>` : ''}
    ${skyways}
    <circle cx="${pts[0][0]}" cy="${pts[0][1].toFixed(1)}" r="6" fill="var(--amber)"/>
    ${stops}
    <circle cx="${pts[10][0].toFixed(1)}" cy="${pts[10][1].toFixed(1)}" r="5" fill="none" stroke="rgba(238,240,246,0.5)" stroke-width="2"/>
    ${endMark}
  </svg>`;
}

/**
 * roadStripHTML(roads, status) -> a wrapping row of road marks, one per safe answer, then how it ended.
 * Used by endless, where a run has no fixed length.
 */
export function roadStripHTML(roads = [], status = 'gridlocked') {
  const { text } = roadSummary(roads);
  const end = status === 'cleared' ? 'no questions left' : status === 'outoffuel' ? 'out of time' : 'a banned answer';
  const label = roads.length ? `${roads.length} in a row (${text}), then ${end}.` : `None in a row, then ${end}.`;
  const marks = roads.map((r) => `<li class="strip__mark road--${r}">${sized(roadIcons[r] || roadIcons.side, 16)}</li>`).join('');
  const endCls = status === 'cleared' ? 'is-clear' : status === 'outoffuel' ? 'is-fuel' : 'is-jam';
  return `<div class="strip" role="img" aria-label="${label}"><ol class="strip__marks" aria-hidden="true">${marks}<li class="strip__end ${endCls}"></li></ol></div>`;
}

/**
 * districtLineHTML(districts, { reachedIndex }) -> <ol> of the six districts on one road.
 */
export function districtLineHTML(districts, { reachedIndex = -1 } = {}) {
  return `<ol class="district-line">${districts.map((d, i) => `
    <li class="district-line__stop${i <= reachedIndex ? ' is-reached' : ''}${i === districts.length - 1 ? ' is-exit' : ''}">
      <span class="district-line__dot" aria-hidden="true"></span>
      <span class="district-line__name">${d.name}</span>
      <span class="district-line__meta">${i === 0 ? 'Start' : i === districts.length - 1 ? 'All 10' : `After ${d.minSafe}`}</span>
    </li>`).join('')}</ol>`;
}
