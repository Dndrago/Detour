// "Your city": the map of secret roads found, the garage of cars, and the hall of shame.
import { CARS, BADGES, cityMap } from '../game/unlocks.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// A small seeded random, so each area's buildings and roads always sit in the same place.
function rng(seed) {
  let a = seed >>> 0 || 1;
  return () => { a ^= a << 13; a ^= a >>> 17; a ^= a << 5; return ((a >>> 0) % 10000) / 10000; };
}

const W = 320;
const AREA_H = 92;
const TOP_H = 64;

/** The map as SVG: Downtown at the bottom, the Open Road at the top. */
export function mapSVG(map) {
  const n = map.areas.length;
  const H = TOP_H + n * AREA_H;
  const yOf = (i) => TOP_H + (n - 1 - i) * AREA_H; // area i's top edge
  let body = '';
  // The Open Road, outside the city.
  body += `<g class="map__open${map.escaped ? ' is-lit' : ''}">
    <rect x="0" y="0" width="${W}" height="${TOP_H}" rx="10"/>
    <circle class="map__sun" cx="${W - 46}" cy="${TOP_H - 8}" r="16"/>
    <text x="14" y="26" class="map__name">Open Road</text>
    <text x="14" y="44" class="map__count">${map.escaped ? 'You left the city' : 'Leave the city to light this up'}</text>
  </g>`;
  map.areas.forEach((a, i) => {
    const y = yOf(i);
    const r = rng(a.index * 977 + 13);
    let blocks = '';
    for (let k = 0; k < 16; k++) {
      const bx = 8 + r() * (W - 40);
      const bw = 10 + r() * 22;
      const bh = 8 + r() * 26;
      if (Math.abs(bx + bw / 2 - W / 2) < 24) continue; // keep the main road clear
      blocks += `<rect class="map__block" x="${bx.toFixed(1)}" y="${(y + AREA_H - 10 - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="2"/>`;
    }
    let roads = '';
    a.roads.forEach((rd) => {
      const q = rng(rd.seed);
      const left = q() < 0.5;
      const x0 = W / 2 + (left ? -8 : 8);
      const x1 = left ? 20 + q() * 80 : W - 20 - q() * 80;
      const yy = y + 22 + q() * (AREA_H - 40);
      const cy = yy - 14 - q() * 16;
      // Unfound roads are faint dots; found ones are glowing skyways.
      roads += rd.found
        ? `<path class="map__secret is-found" d="M${x0} ${(yy + 10).toFixed(1)} Q${((x0 + x1) / 2).toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${yy.toFixed(1)}"/>`
        : `<circle class="map__dot" cx="${x1.toFixed(1)}" cy="${yy.toFixed(1)}" r="1.6"/>`;
    });
    body += `<g class="map__area${a.cleared ? ' is-cleared' : ''}">
      <rect class="map__ground" x="0" y="${y + 2}" width="${W}" height="${AREA_H - 4}" rx="10"/>
      ${blocks}${roads}
      <text x="14" y="${y + 22}" class="map__name">${esc(a.name)}</text>
      <text x="14" y="${y + 38}" class="map__count">${a.found} of ${a.roads.length} secret roads${a.cleared ? ' · driven through' : ''}</text>
    </g>`;
  });
  // The main road, winding up through the city.
  let d = `M${W / 2} ${H}`;
  for (let i = 0; i <= n; i++) {
    const yy = H - i * AREA_H - (i === n ? AREA_H - TOP_H + 20 : 0);
    d += ` S${W / 2 + (i % 2 ? 16 : -16)} ${yy + AREA_H / 2} ${W / 2} ${yy}`;
  }
  body += `<path class="map__main" d="${d}"/>`;
  return `<svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-label="Your city map: ${map.found} of ${map.total} secret roads found">${body}</svg>`;
}

const CAR_PATH = 'M6 30 L10 21 Q13 15 20 14 L34 13 Q40 13 45 18 L52 22 Q60 23 62 27 L62 31 Q62 33 60 33 L56 33 A6 6 0 0 0 44 33 L24 33 A6 6 0 0 0 12 33 L8 33 Q6 33 6 30 Z';
function carSVG(color, locked) {
  return `<svg class="car__art" viewBox="0 0 68 44" aria-hidden="true">
    <path d="${CAR_PATH}" fill="${locked ? '#2A3058' : color}"/>
    <path d="M22 16 L33 15.5 Q38 15.5 41 19 L43 21 L20 21 Z" fill="${locked ? '#1E2346' : 'rgba(15,18,44,0.55)'}"/>
    <circle cx="18" cy="33" r="5" fill="#0F122C"/><circle cx="50" cy="33" r="5" fill="#0F122C"/>
    ${locked ? '<text x="34" y="29" text-anchor="middle" class="car__q">?</text>' : `<circle cx="60" cy="27" r="2.2" fill="#FFF6D8"/>`}
  </svg>`;
}

function garageHTML(unlocks) {
  const have = new Set(['light', ...unlocks.cars]);
  return `<p class="city__lead">Cars are earned by nerve. Locked ones stay hidden: ask a friend how they got theirs.</p>
  <ul class="garage">${CARS.map((c) => {
    const got = have.has(c.id);
    const on = unlocks.car === c.id;
    return `<li><button class="car${got ? '' : ' is-locked'}${on ? ' is-on' : ''}" type="button" data-car="${c.id}" ${got ? '' : 'disabled'} aria-pressed="${on}">
      ${carSVG(c.color, !got)}
      <span class="car__name">${got ? esc(c.name) : 'Locked'}</span>
      <span class="car__how">${got ? (on ? 'Driving now' : esc(c.how)) : '???'}</span>
    </button></li>`;
  }).join('')}</ul>`;
}

function shameHTML(unlocks) {
  const have = new Set(unlocks.badges);
  return `<p class="city__lead">The hall of shame. Badges for your worst moments, to show off anyway.</p>
  <ul class="shame">${BADGES.map((b) => {
    const got = have.has(b.id);
    return `<li class="badge${got ? '' : ' is-locked'}">
      <span class="badge__medal" aria-hidden="true">${got ? esc(b.name[0] === 'T' && b.name.startsWith('The ') ? b.name[4] : b.name[0]) : '?'}</span>
      <span class="badge__name">${got ? esc(b.name) : 'Not yet'}</span>
      <span class="badge__how">${got ? esc(b.how) : 'Something has to go wrong first.'}</span>
    </li>`;
  }).join('')}</ul>`;
}

/**
 * Opens "Your city". store: getUnlocks, setCar, secretsFound, plateInfo. questions: every question.
 * onCar(id): called when the player picks a car.
 */
export function openCity(store, { questions = [], bestIndex = -1, tab = 'map', onCar = () => {} } = {}) {
  const d = document.createElement('dialog');
  d.className = 'sheet city';
  d.setAttribute('aria-labelledby', 'city-title');
  const render = (which) => {
    const unlocks = safe(() => store.getUnlocks(), { cars: [], badges: [], car: 'light' });
    const map = cityMap(questions, safe(() => store.secretsFound(), []), bestIndex);
    const tabs = [['map', 'Map'], ['garage', 'Garage'], ['shame', 'Hall of shame']];
    const counts = { map: `${map.found}/${map.total}`, garage: `${1 + unlocks.cars.length}/${CARS.length}`, shame: `${unlocks.badges.length}/${BADGES.length}` };
    d.innerHTML = `<div class="sheet__inner">
      <div class="sheet__head"><h2 id="city-title">Your city</h2><button class="sheet__close" type="button" data-close aria-label="Close">×</button></div>
      <div class="city__tabs" role="tablist">${tabs.map(([id, label]) => `<button type="button" role="tab" class="city__tab${which === id ? ' is-on' : ''}" aria-selected="${which === id}" data-tab="${id}">${label} <span class="num">${counts[id]}</span></button>`).join('')}</div>
      <div class="city__panel" role="tabpanel">
        ${which === 'map' ? `<p class="city__lead">Every secret road you find lights up here for good. Drive through an area and it glows.</p>${mapSVG(map)}` : which === 'garage' ? garageHTML(unlocks) : shameHTML(unlocks)}
      </div>
    </div>`;
  };
  function safe(fn, fb) { try { const v = fn(); return v ?? fb; } catch { return fb; } }
  let current = tab;
  render(current);
  d.addEventListener('click', (e) => {
    if (e.target === d || e.target.closest('[data-close]')) { d.close(); return; }
    const t = e.target.closest('[data-tab]');
    if (t) { current = t.dataset.tab; render(current); d.querySelector(`[data-tab="${current}"]`)?.focus(); return; }
    const c = e.target.closest('[data-car]');
    if (c && !c.disabled) { safe(() => store.setCar(c.dataset.car)); onCar(c.dataset.car); render('garage'); d.querySelector(`[data-car="${c.dataset.car}"]`)?.focus(); }
  });
  d.addEventListener('close', () => d.remove());
  document.body.appendChild(d);
  d.showModal();
  return d;
}

/** The colour of a car, for the headlight in the 3D city. */
export const carColor = (id) => (CARS.find((c) => c.id === id) || CARS[0]).color;
