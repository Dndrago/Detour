// "More roads": a night road you swipe along, one big sign per way to play.
import { SITE } from './site.js';
import { getState } from './net.js';
import { MODES, modeById, modeState } from './game/modes.js';
import { DISTRICTS } from './game/districts.js';
import { createStore } from './game/storage.js';
import { mountChrome, safeCall, esc } from './ui/chrome.js';
import { sceneHTML, playScene } from './ui/scenes.js';
import { carColor } from './ui/city.js';
import { icons } from './ui/icons.js';
import { announce } from './ui/announce.js';
import { prefersReducedMotion } from './ui/motion.js';

const reduced = prefersReducedMotion();
const store = createStore();
mountChrome({ store, districts: DISTRICTS, homeHref: '/' });

const row = document.getElementById('row');
const lamps = document.getElementById('lamps');
const tabs = [...document.querySelectorAll('[data-who]')];
const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="4.5" y="10" width="15" height="11" rx="2.5" fill="currentColor"/></svg>';

let state = null; // null until the server answers; signs that need it wait
let shown = [];
let at = -1;
let stopScene = () => {};

/* ---------- Signs ---------- */

/** The one button on a sign. */
function actionHTML(m, st) {
  if (st === 'soon') return '<p class="nsign__soon">Still being built</p>';
  if (st === 'locked') return `<button class="btn" type="button" data-watch="${m.id}"><span>See how it plays</span></button>`;
  if (st === 'free') return `<a class="btn" href="${m.href}"><span>Play today's free go</span></a>`;
  if (!m.href) return `<button class="btn" type="button" data-pick="${m.id}"><span>${m.id === 'beyond' ? 'Pick a drive' : 'Pick a run'}</span></button>`;
  return `<a class="btn" href="${m.href}"><span>${m.who === 'friend' ? 'Play together' : 'Start driving'}</span></a>`;
}

function signHTML(m) {
  const st = modeState(m, state || {});
  const locked = st === 'locked';
  return `<article class="nsign" data-mode="${m.id}" style="--neon:${m.neon}" aria-labelledby="n-${m.id}">
    <div class="nsign__board">
      <h2 class="nsign__name" id="n-${m.id}">${m.name}${locked ? `<span class="nsign__lock">${LOCK}<span class="sr-only">, part of ${esc(SITE.paidName)}</span></span>` : ''}</h2>
      ${sceneHTML(m.id)}
      <p class="nsign__rule">${m.rule}</p>
      <div class="nsign__act">${actionHTML(m, st)}</div>
    </div>
  </article>`;
}

const step = () => { const a = row.querySelectorAll('.nsign'); return a.length > 1 ? a[1].offsetLeft - a[0].offsetLeft : row.clientWidth; };

/** Lights one sign and leaves the rest dark. Only the lit one can be tabbed to. */
function light(i, { quiet = false } = {}) {
  if (i === at) return;
  at = i;
  stopScene();
  const signs = [...row.querySelectorAll('.nsign')];
  signs.forEach((s, n) => { s.classList.toggle('is-lit', n === i); s.inert = n !== i; });
  lamps.querySelectorAll('button').forEach((b, n) => (n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  document.querySelector('[data-go="-1"]').disabled = i === 0;
  document.querySelector('[data-go="1"]').disabled = i === shown.length - 1;
  const m = shown[i];
  document.documentElement.style.setProperty('--glow', m.neon);
  history.replaceState(null, '', `#${m.id}`);
  stopScene = playScene(signs[i].querySelector('.scene'), m, { reduced });
  if (!quiet) announce(`${m.name}. ${m.rule}`);
}

function go(i, smooth = true) {
  const n = Math.max(0, Math.min(shown.length - 1, i));
  row.scrollTo({ left: n * step(), behavior: smooth && !reduced ? 'smooth' : 'instant' });
}

function draw(who, index = 0) {
  shown = MODES.filter((m) => m.who === who);
  tabs.forEach((t) => { const on = t.dataset.who === who; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
  row.setAttribute('aria-labelledby', `tab-${who}`);
  row.innerHTML = shown.map(signHTML).join('');
  lamps.innerHTML = shown.map((m, i) => `<button type="button" data-lamp="${i}" style="--neon:${m.neon}" aria-label="${m.name}"></button>`).join('');
  at = -1;
  go(index, false);
  light(index, { quiet: true });
  drive();
  car.classList.remove('is-back'); // jumping here isn't reversing
}

/* ---------- Driving: the scenery follows the swipe ---------- */

const root = document.documentElement;
const car = document.getElementById('car');
let lastX = 0;
let queued = false;
function drive() {
  const x = row.scrollLeft;
  root.style.setProperty('--x', `${-x}px`);
  if (Math.abs(x - lastX) > 3) { car.classList.toggle('is-back', x < lastX); lastX = x; }
  const i = Math.max(0, Math.min(shown.length - 1, Math.round(x / step())));
  light(i);
}
row.addEventListener('scroll', () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; drive(); });
}, { passive: true });
addEventListener('resize', () => go(at, false));

row.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  go(at + (e.key === 'ArrowRight' ? 1 : -1));
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-go], [data-lamp], [data-who], [data-watch], [data-pick], .nsign:not(.is-lit)');
  if (!b) return;
  if (b.dataset.go) go(at + Number(b.dataset.go));
  else if (b.dataset.lamp) go(Number(b.dataset.lamp));
  else if (b.dataset.who) { if (b.getAttribute('aria-selected') !== 'true') draw(b.dataset.who); }
  else if (b.dataset.watch) watch(modeById(b.dataset.watch));
  else if (b.dataset.pick) pick(b.dataset.pick);
});
// A dark sign peeking in at the side is inert, so a tap on it lands on the row: drive that way.
row.addEventListener('click', (e) => {
  if (e.target.closest('.is-lit')) return;
  const lit = row.querySelector('.is-lit')?.getBoundingClientRect();
  if (lit && e.clientX > lit.right) go(at + 1);
  else if (lit && e.clientX < lit.left) go(at - 1);
});
document.querySelector('[role="tablist"]').addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const other = tabs.find((t) => t.getAttribute('aria-selected') !== 'true');
  draw(other.dataset.who);
  other.focus();
});

/* ---------- Sheets ---------- */

function sheet(cls, html) {
  const d = document.createElement('dialog');
  d.className = `sheet ${cls}`;
  d.innerHTML = `<div class="sheet__inner">${html}</div>`;
  document.body.appendChild(d);
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  d.addEventListener('close', () => { d.remove(); at = -1; drive(); });
  stopScene();
  d.showModal();
  return d;
}
const head = (title) => `<div class="sheet__head"><h2>${title}</h2><button class="sheet__close" type="button" data-close aria-label="Close">${icons.close}</button></div>`;

/** A locked road: the whole preview first, the price after it. */
function watch(m) {
  const d = sheet('watch', `${head(m.name)}
    ${sceneHTML(m.id)}
    <p class="watch__say" aria-live="polite"></p>
    <div class="watch__end" hidden>
      <p>${m.name} is part of ${esc(SITE.paidName)}. It's ${esc(SITE.priceLabel)} once, for every road here.</p>
      <div class="watch__acts"><a class="btn btn--quiet" href="/full-tank"><span>See what's in it</span></a><button class="link-btn" type="button" data-again>Watch again</button></div>
    </div>`);
  d.style.setProperty('--neon', m.neon);
  const say = d.querySelector('.watch__say');
  const end = d.querySelector('.watch__end');
  let stop = () => {};
  const run = () => {
    end.hidden = true;
    stop = playScene(d.querySelector('.scene'), m, { once: true, reduced, onStep: (i, s) => { say.textContent = s.say; }, onEnd: () => { end.hidden = false; } });
  };
  d.addEventListener('close', () => stop());
  d.querySelector('[data-again]').addEventListener('click', run);
  run();
}

const result = (p) => {
  if (!p) return 'Not driven yet';
  const s = p.summary || p;
  if (s.status === 'playing') return 'Part way through';
  return s.status === 'escaped' ? 'Left the city' : `${s.safeCount} of 10 safe`;
};
const line = (href, name, note, locked = false) => `<li><a href="${href}"><span>${name}${locked ? `<span class="pick__lock">${LOCK}</span>` : ''}</span><span class="pick__note">${note}</span></a></li>`;

/** Past runs and Beyond the City have more than one drive, so their button opens a list. */
function pick(id) {
  if (id === 'beyond') {
    sheet('pick', `${head('Beyond the City')}<p class="pick__sub">A new drive every week. Three tries at each.</p><ul class="pick">${state.beyond.map((b) => {
      const left = b.limit - b.tries;
      const note = b.escaped ? 'You reached the last star' : b.playing ? 'Part way through' : b.tries ? `Best ${b.best} of 10, ${left || 'no'} ${left === 1 ? 'try' : 'tries'} left` : 'Not driven yet';
      return line(`/play?mode=beyond&run=${b.run}`, `Drive #${b.run}`, note);
    }).join('')}</ul>`);
    return;
  }
  const y = state.yesterday;
  const older = state.past.filter((p) => p.run < state.today - 1);
  sheet('pick', `${head('Past runs')}<p class="pick__sub">None of these change your streak.</p><ul class="pick">
    ${line('/play?mode=yesterday', y.run === 0 ? 'Warm-up run' : 'Yesterday', result(y.played))}
    ${state.tank ? older.map((p) => line(`/play?mode=past&run=${p.run}`, `Run #${p.run}`, result(p.played))).join('')
    : older.length ? line('/full-tank', 'Older runs', `Part of ${esc(SITE.paidName)}`, true) : ''}</ul>`);
}

/* ---------- Start ---------- */

car.style.setProperty('--beam', carColor((safeCall(() => store.getUnlocks(), null) || {}).car || 'light'));
const wanted = modeById(location.hash.slice(1));
const start = wanted || MODES[0];
draw(start.who, MODES.filter((m) => m.who === start.who).indexOf(start));

/** Redraws the signs once the server has said what this player owns, without moving them. */
async function load() {
  row.classList.add('is-waiting');
  try { state = await getState(); } catch (e) {
    announce(e.message);
    row.querySelectorAll('.nsign__act').forEach((a) => { a.innerHTML = `<p class="nsign__soon">${esc(e.message)}</p><button class="link-btn" type="button">Try again</button>`; a.lastElementChild.onclick = load; });
    row.classList.remove('is-waiting');
    return;
  }
  row.classList.remove('is-waiting');
  draw(shown[at].who, at);
}
load();
// Coming back from a drive with the Back button should show today's truth.
addEventListener('pageshow', (e) => { if (e.persisted) load(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) stopScene(); else if (!document.querySelector('dialog[open]')) { at = -1; drive(); } });
