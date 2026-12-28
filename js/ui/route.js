// The kinds of road a run took, and the six-district route line.
import { roadIcons, ROAD_COPY, sized } from './icons.js';

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** Plain-language summary of the roads taken, for labels and legends. */
export function roadSummary(roads) {
  const c = { close: 0, side: 0, alley: 0, secret: 0 };
  roads.forEach((r) => { c[r] = (c[r] || 0) + 1; });
  const parts = [];
  if (c.close) parts.push(plural(c.close, 'answer just outside the top 3', 'answers just outside the top 3'));
  if (c.side) parts.push(plural(c.side, 'safe answer', 'safe answers'));
  if (c.alley) parts.push(plural(c.alley, 'uncommon answer', 'uncommon answers'));
  if (c.secret) parts.push(plural(c.secret, 'secret road', 'secret roads'));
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
