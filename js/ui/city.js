// "Your collection": the map of secret roads found, the garage of cars, and the hall of shame.
import { CARS, BADGES, cityMap } from '../game/unlocks.js';
import { garageHTML as picksHTML, wireGarage } from './garage.js';
import { lookOf } from '../game/garage.js';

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
    <text x="14" y="44" class="map__count">${map.escaped ? 'You got all 10' : 'Get all 10 to light this up'}</text>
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
      <text x="14" y="${y + 38}" class="map__count">${a.found} of ${a.roads.length} secret roads</text>
    </g>`;
  });
  // The main road, winding up through the city.
  let d = `M${W / 2} ${H}`;
  for (let i = 0; i <= n; i++) {
    const yy = H - i * AREA_H - (i === n ? AREA_H - TOP_H + 20 : 0);
    d += ` S${W / 2 + (i % 2 ? 16 : -16)} ${yy + AREA_H / 2} ${W / 2} ${yy}`;
  }
  body += `<path class="map__main" d="${d}"/>`;
  return `<svg class="map" viewBox="0 0 ${W} ${H}" role="img" aria-label="Your map: ${map.found} of ${map.total} secret roads found">${body}</svg>`;
}

const CAR_PATH = 'M6 30 L10 21 Q13 15 20 14 L34 13 Q40 13 45 18 L52 22 Q60 23 62 27 L62 31 Q62 33 60 33 L56 33 A6 6 0 0 0 44 33 L24 33 A6 6 0 0 0 12 33 L8 33 Q6 33 6 30 Z';
/** The Premium car: its paint, with its own light under it. */
function superSVG({ paint, glow }) {
  return `<svg class="car__art" viewBox="0 0 68 44" aria-hidden="true">
    ${glow ? `<ellipse cx="34" cy="37" rx="31" ry="4.5" fill="${glow}" opacity="0.75"/>` : ''}
    <path d="M3 28 L4 22 L2 17 L12 17.5 L20 18.5 Q26 13 36 13.5 L48 20 Q58 21.5 65 27 L65 33 L59 34 A6 6 0 0 0 47 34 L23 34 A6.4 6.4 0 0 0 10.2 34 L4 33 Z" fill="${paint}" stroke="rgba(214,220,255,0.45)" stroke-width="0.8"/>
    <path d="M22 19 Q28 14.8 35.5 15 L45 20.5 L30 21 Z" fill="rgba(10,12,28,0.85)"/><path d="M24 26 L31 24 L29 29 Z" fill="rgba(5,6,14,0.8)"/>
    <circle cx="16.6" cy="33.6" r="5" fill="#0b0c14" stroke="#9aa3ba" stroke-width="1.4"/><circle cx="53" cy="33.6" r="5" fill="#0b0c14" stroke="#9aa3ba" stroke-width="1.4"/>
    <path d="M59 25.5 L64.5 27.5" stroke="#fff" stroke-width="1.6"/><path d="M3.4 24.5 L4 28" stroke="#ff2a35" stroke-width="1.8"/>
  </svg>`;
}
function carSVG(color, locked) {
  return `<svg class="car__art" viewBox="0 0 68 44" aria-hidden="true">
    <path d="${CAR_PATH}" fill="${locked ? '#2A3058' : color}"/>
    <path d="M22 16 L33 15.5 Q38 15.5 41 19 L43 21 L20 21 Z" fill="${locked ? '#1E2346' : 'rgba(15,18,44,0.55)'}"/>
    <circle cx="18" cy="33" r="5" fill="#0F122C"/><circle cx="50" cy="33" r="5" fill="#0F122C"/>
    ${locked ? '<text x="34" y="29" text-anchor="middle" class="car__q">?</text>' : `<circle cx="60" cy="27" r="2.2" fill="#FFF6D8"/>`}
  </svg>`;
}

function garageHTML(unlocks, garage) {
  const have = new Set(['light', ...unlocks.cars]);
  return `<p class="city__lead">Unlock cars as you play. Tap one to use it.</p>
  <ul class="garage">${CARS.map((c) => {
    const got = have.has(c.id);
    const on = unlocks.car === c.id;
    return `<li><button class="car${got ? '' : ' is-locked'}${on ? ' is-on' : ''}" type="button" data-car="${c.id}" ${got ? '' : 'disabled'} aria-pressed="${on}">
      ${c.supporters ? superSVG(lookOf('supporter', garage)) : carSVG(c.color, !got)}
      <span class="car__name">${got || c.supporters ? esc(c.name) : 'Locked'}</span>
      <span class="car__how">${got ? (on ? 'In use' : esc(c.how)) : c.supporters ? esc(c.how) : '???'}</span>
    </button></li>`;
  }).join('')}</ul>${unlocks.car === 'supporter' ? `<h3 class="city__sub">Your garage</h3>${picksHTML(garage)}` : ''}`;
}

function shameHTML(unlocks) {
  const have = new Set(unlocks.badges);
  return `<p class="city__lead">Badges for losing badly.</p>
  <ul class="shame">${BADGES.map((b) => {
    const got = have.has(b.id);
    return `<li class="badge${got ? '' : ' is-locked'}">
      <span class="badge__medal" aria-hidden="true">${got ? esc(b.name[0] === 'T' && b.name.startsWith('The ') ? b.name[4] : b.name[0]) : '?'}</span>
      <span class="badge__name">${got ? esc(b.name) : 'Locked'}</span>
      <span class="badge__how">${got ? esc(b.how) : ''}</span>
    </li>`;
  }).join('')}</ul>`;
}

/**
 * Opens "Your collection". store: getUnlocks, setCar, secretsFound, plateInfo. questions: every question.
 * onCar(id): called when the player picks a car.
 */
export function openCity(store, { questions = [], bestIndex = -1, tab = 'map', onCar = () => {} } = {}) {
  const d = document.createElement('dialog');
  d.className = 'sheet city';
  d.setAttribute('aria-labelledby', 'city-title');
  const render = (which) => {
    const unlocks = safe(() => store.getUnlocks(), { cars: [], badges: [], car: 'light' });
    const map = cityMap(questions, safe(() => store.secretsFound(), []), bestIndex);
    const tabs = [['map', 'Map'], ['garage', 'Cars'], ['shame', 'Badges']];
    const counts = { map: `${map.found}/${map.total}`, garage: `${1 + unlocks.cars.length}/${CARS.length}`, shame: `${unlocks.badges.length}/${BADGES.length}` };
    d.innerHTML = `<div class="sheet__inner">
      <div class="sheet__head"><h2 id="city-title">Your collection</h2><button class="sheet__close" type="button" data-close aria-label="Close">×</button></div>
      <div class="city__tabs" role="tablist">${tabs.map(([id, label]) => `<button type="button" role="tab" class="city__tab${which === id ? ' is-on' : ''}" aria-selected="${which === id}" data-tab="${id}">${label} <span class="num">${counts[id]}</span></button>`).join('')}</div>
      <div class="city__panel" role="tabpanel">
        ${which === 'map' ? `<p class="city__lead">Rare answers open secret roads. Each one you find lights up here.</p>${mapSVG(map)}` : which === 'garage' ? garageHTML(unlocks, safe(() => store.getGarage(), null)) : shameHTML(unlocks)}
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
  wireGarage(d, (part) => {
    safe(() => store.setGarage(part)); onCar('supporter');
    const key = Object.keys(part)[0]; const scroller = d.querySelector('.sheet__inner'); const y = scroller.scrollTop; render('garage');
    d.querySelector('.sheet__inner').scrollTop = y; d.querySelector(key === 'engine' ? '[data-pick-engine]' : `[data-pick-look="${key}"]:checked`)?.focus({ preventScroll: true });
  });
  d.addEventListener('close', () => d.remove());
  document.body.appendChild(d);
  d.showModal();
  return d;
}

