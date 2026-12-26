// Route drawings: the bendy road a run took, and the six-district route line.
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

/**
 * routeMapSVG({ safeCount, status }) -> SVG string.
 * Amber: the road you drove. Faint dashes: the road still ahead.
 */
export function routeMapSVG({ safeCount = 0, status = 'gridlocked' } = {}) {
  const pts = points();
  const n = Math.max(0, Math.min(10, safeCount | 0));
  const driven = smooth(pts.slice(0, n + 1));
  const ahead = smooth(pts.slice(n));
  const end = pts[n];
  const label = status === 'escaped'
    ? 'Your route: all ten turns, out of the city.'
    : `Your route: ${n} safe ${n === 1 ? 'turn' : 'turns'}, then ${status === 'outoffuel' ? 'out of fuel' : 'gridlocked'}.`;

  const stops = pts.slice(1, n + 1).map(([x, y]) =>
    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="var(--green)" stroke="#fff" stroke-width="2.5"/>`).join('');

  let endMark = '';
  if (status === 'escaped') {
    endMark = `<g transform="translate(${end[0]} ${end[1]})"><circle r="16" fill="var(--amber)"/><path d="M-9 4h18M0 -9v3M-6.5 -5.5l2 2M6.5 -5.5l-2 2" stroke="var(--amber-ink)" stroke-width="2.4" stroke-linecap="round"/><path d="M-5 4a5 5 0 0 1 10 0" fill="var(--amber-ink)"/></g>`;
  } else if (status === 'outoffuel') {
    endMark = `<g transform="translate(${end[0]} ${end[1]})"><rect x="-14" y="-14" width="28" height="28" rx="6" fill="var(--asphalt)" stroke="var(--warn)" stroke-width="3"/><path d="M-5 7V-6h7v13M-7 7h11M2 -2h2.5v6" stroke="var(--warn)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  } else {
    endMark = `<g transform="translate(${end[0]} ${end[1]})"><rect x="-14" y="-14" width="28" height="28" rx="6" fill="var(--red)" stroke="#fff" stroke-width="2.5"/><path d="M-5.5 -5.5l11 11M5.5 -5.5l-11 11" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
  }

  return `<svg class="routemap" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <path d="${smooth(pts)}" fill="none" stroke="var(--asphalt)" stroke-width="22" stroke-linecap="round"/>
    <path d="${ahead}" fill="none" stroke="rgba(238,240,246,0.28)" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"/>
    ${n > 0 ? `<path class="routemap__driven" d="${driven}" fill="none" stroke="var(--amber)" stroke-width="5" stroke-linecap="round" pathLength="1"/>` : ''}
    <circle cx="${pts[0][0]}" cy="${pts[0][1].toFixed(1)}" r="6" fill="var(--amber)"/>
    ${stops}
    ${endMark}
    <circle cx="${pts[10][0].toFixed(1)}" cy="${pts[10][1].toFixed(1)}" r="5" fill="none" stroke="rgba(238,240,246,0.5)" stroke-width="2"/>
  </svg>`;
}

/**
 * districtLineHTML(districts, { reachedIndex }) -> <ol> of the six districts on one road.
 */
export function districtLineHTML(districts, { reachedIndex = -1 } = {}) {
  return `<ol class="district-line">${districts.map((d, i) => `
    <li class="district-line__stop${i <= reachedIndex ? ' is-reached' : ''}${i === districts.length - 1 ? ' is-exit' : ''}">
      <span class="district-line__dot" aria-hidden="true"></span>
      <span class="district-line__name">${d.name}</span>
      <span class="district-line__meta">${i === districts.length - 1 ? 'All ten safe' : `From ${d.minSafe} safe`}</span>
    </li>`).join('')}</ol>`;
}
