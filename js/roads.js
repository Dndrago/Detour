// "Game modes": one card at a time over the night road. Swiping changes the car's lane.
import { getState } from './net.js';
import { LAUNCH_DATE } from './data/catalog.js';
import { runNumberOn } from './game/daily.js';
import { inDays } from './game/releases.js';
import { modesFor, modeById, modeState } from './game/modes.js';
import { DISTRICTS } from './game/districts.js';
import { createStore } from './game/storage.js';
import { mountChrome, safeCall, esc } from './ui/chrome.js';
import { loadRoad, dress } from './ui/drive.js';
import { sceneHTML, playScene } from './ui/scenes.js';
import { icons } from './ui/icons.js';
import { announce } from './ui/announce.js';
import { prefersReducedMotion } from './ui/motion.js';

const reduced = prefersReducedMotion();
const store = createStore();
const chrome = mountChrome({ store, districts: DISTRICTS, homeHref: '/' });

const row = document.getElementById('row');
const lamps = document.getElementById('lamps');
const tabs = [...document.querySelectorAll('[data-who]')];
const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="4.5" y="10" width="15" height="11" rx="2.5" fill="currentColor"/></svg>';

let state = null; // null until the server answers; until then the page goes by what this browser remembers
const player = () => state || { today: runNumberOn(new Date(), LAUNCH_DATE), supporter: !!safeCall(() => store.isSupporter(), false) };
let shown = [];
let at = -1;
let stopScene = () => {};

/* ---------- Cards ---------- */

/** The one button on a card. */
function actionHTML(m, st) {
  if (state?.games?.left === 0 && st !== 'locked' && st !== 'next' && !['past', 'exit'].includes(m.id)) return `<p class="nsign__soon">You've played your ${state.games.limit} free games today. You get ${state.games.limit} more tomorrow.</p><a class="link-btn" href="/supporter">Play without a limit</a>`;
  if (st === 'locked' || st === 'next') return `<button class="btn" type="button" data-watch="${m.id}"><span>See how it plays</span></button>`;
  if (st === 'free-set') return `<a class="btn" href="${m.href}"><span>Play 10 free questions</span></a>`;
  if (!m.href) return `<button class="btn" type="button" data-pick="${m.id}"><span>${m.id === 'beyond' ? 'Pick a set' : 'Pick a game'}</span></button>`;
  return `<a class="btn" href="${m.href}"><span>Play</span></a>`;
}

function signHTML(m) {
  const { state: st, days, early } = modeState(m, player());
  const locked = st === 'locked';
  const when = st === 'next' ? `Free ${inDays(days)}.` : st === 'free-set' ? 'Supporters get new questions every game.' : early && days ? `Free for everyone ${inDays(days)}.` : early ? 'For supporters.' : '';
  return `<article class="nsign" data-mode="${m.id}" style="--th:${m.soft}" aria-labelledby="n-${m.id}">
    <div class="nsign__board">
      <h2 class="nsign__name" id="n-${m.id}">${m.name}${locked ? `<span class="nsign__lock">${LOCK}<span class="sr-only">, for supporters</span></span>` : ''}</h2>
      ${sceneHTML(m.id)}
      <p class="nsign__rule">${m.rule}</p>${when ? `
      <p class="nsign__when">${when}</p>` : ''}
      <div class="nsign__act">${actionHTML(m, st)}</div>
    </div>
  </article>`;
}

const step = () => { const a = row.querySelectorAll('.nsign'); return a.length > 1 ? a[1].offsetLeft - a[0].offsetLeft : row.clientWidth; };

/** Picks out one card and dims the rest. Only that one can be tabbed to. */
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
  steer();
  history.replaceState(null, '', `#${m.id}`);
  stopScene = playScene(signs[i].querySelector('.scene'), m, { reduced });
  if (!quiet) announce(`${m.name}. ${m.rule}`);
}

function go(i, smooth = true) {
  const n = Math.max(0, Math.min(shown.length - 1, i));
  row.scrollTo({ left: n * step(), behavior: smooth && !reduced ? 'smooth' : 'instant' });
}

/** Shows one tab, at the mode with this id if it's there. */
function draw(who, id = null) {
  const seen = modesFor(player());
  // Nothing for two players is out at launch, so there's nothing to choose between.
  document.querySelector('.lanes').hidden = !seen.some((m) => m.who === 'friend');
  shown = seen.filter((m) => m.who === who);
  const index = Math.max(0, shown.findIndex((m) => m.id === id));
  tabs.forEach((t) => { const on = t.dataset.who === who; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
  row.setAttribute('aria-labelledby', `tab-${who}`);
  row.innerHTML = shown.map(signHTML).join('');
  lamps.innerHTML = shown.map((m, i) => `<button type="button" data-lamp="${i}" aria-label="${m.name}"></button>`).join('');
  at = -1;
  go(index, false);
  light(index, { quiet: true });
  drive();
}

/* ---------- The road behind ---------- */

let world = null;
/** Each card along moves the car over a little. */
function steer() { world?.setPointer?.(shown.length > 1 ? (at / (shown.length - 1)) * 1.4 - 0.7 : null); }
loadRoad(document.getElementById('world'), { reduced, store, still: 2 }).then((w) => {
  world = w;
  steer();
});

addEventListener('detour:car', () => { if (world) dress(world, store); });

let queued = false;
/** Cards off to the side turn away and drop back, like signs you've passed or haven't reached. */
function turn() {
  if (reduced) return;
  const w = step(); [...row.querySelectorAll('.nsign__board')].forEach((b, i) => {
    const d = Math.max(-2, Math.min(2, i - row.scrollLeft / w));
    b.style.transform = Math.abs(d) < 0.004 ? '' : `translate3d(${(d * -26).toFixed(1)}px, ${(Math.abs(d) * 14).toFixed(1)}px, ${(Math.abs(d) * -190).toFixed(1)}px) rotateY(${(d * -34).toFixed(2)}deg)`;
  });
}
function drive() { turn(); light(Math.max(0, Math.min(shown.length - 1, Math.round(row.scrollLeft / step())))); }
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
// A dim card peeking in at the side is inert, so a tap on it lands on the row: go that way.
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

const endLine = (m) => { const { state: st, days } = modeState(m, player()); return st === 'next' ? `${m.name} is free ${inDays(days)}.` : `${m.name} is for supporters.`; };

/** A mode you can't play yet: the whole preview first, then when or how you can. */
function watch(m) {
  const d = sheet('watch', `${head(m.name)}
    ${sceneHTML(m.id)}
    <p class="watch__say" aria-live="polite"></p>
    <div class="watch__end" hidden>
      <p>${endLine(m)}</p>
      <div class="watch__acts"><a class="btn btn--quiet" href="/supporter"><span>What supporters get</span></a><button class="link-btn" type="button" data-again>Watch again</button></div>
    </div>`);
  d.style.setProperty('--th', m.soft);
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
  if (!p) return 'Not played yet';
  const s = p.summary || p;
  if (s.status === 'playing') return 'Part way through';
  return s.status === 'escaped' ? 'You got all 10' : `${s.safeCount} out of 10`;
};
const line = (href, name, note, locked = false) => `<li><a href="${href}"><span>${name}${locked ? `<span class="pick__lock">${LOCK}</span>` : ''}</span><span class="pick__note">${note}</span></a></li>`;

/** Past games and Beyond the City have more than one set, so their button opens a list. */
function pick(id) {
  if (id === 'beyond') {
    sheet('pick', `${head('Beyond the City')}<p class="pick__sub">New questions every week. 3 tries at each set.</p><ul class="pick">${state.beyond.map((b) => {
      const left = b.limit - b.tries;
      const note = b.escaped ? 'You got all 10' : b.playing ? 'Part way through' : b.tries ? `Best: ${b.best} out of 10, ${left || 'no'} ${left === 1 ? 'try' : 'tries'} left` : 'Not played yet';
      return line(`/play?mode=beyond&run=${b.run}`, `Set #${b.run}`, note);
    }).join('')}</ul>`);
    return;
  }
  const y = state.yesterday;
  const older = state.past.filter((p) => p.run < state.today - 1);
  sheet('pick', `${head('Past games')}<p class="pick__sub">These don't count for your streak.</p><ul class="pick">
    ${line('/play?mode=yesterday', y.run === 0 ? 'Warm-up' : 'Yesterday', result(y.played))}
    ${state.supporter ? older.map((p) => line(`/play?mode=past&run=${p.run}`, `Game #${p.run}`, result(p.played))).join('')
    : older.length ? line('/supporter', 'Older games', 'For supporters', true) : ''}</ul>`);
}

/* ---------- Start ---------- */

const wanted = modeById(location.hash.slice(1));
const first = modesFor(player()).find((m) => m.id === wanted?.id) || modesFor(player()).find((m) => m.who === 'solo') || modesFor(player())[0];
draw(first.who, first.id);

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
  chrome.setToday(state);
  draw(shown[at].who, shown[at].id);
  const g = state.games; const left = document.getElementById('games-left');
  left.hidden = !g; if (g) left.innerHTML = `<strong class="num">${g.left}</strong> of ${g.limit} free games left today`;
}
load();
// Coming back from a drive with the Back button should show today's truth.
addEventListener('pageshow', (e) => { if (e.persisted) load(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) stopScene(); else if (!document.querySelector('dialog[open]')) { at = -1; drive(); } });
