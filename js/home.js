// Home controller: scroll drives the city flight, pointer moves the traffic,
// returning players get a fast lane to today's run.
import { LAUNCH_DATE } from './data/catalog.js';
import { runNumberOn, msUntilNextRun } from './game/daily.js';
import { SITE } from './site.js';
import { getState } from './net.js';
import { DISTRICTS } from './game/districts.js';
import { createStore } from './game/storage.js';
import { mountChrome, safeCall, playedRuns } from './ui/chrome.js';
import { loadWorld } from './ui/fallback.js';
import { prefersReducedMotion, wait } from './ui/motion.js';
import { startCountdown } from './ui/countdown.js';
import { districtLineHTML } from './ui/route.js';
import { compareChartHTML, leaderboardHTML } from './ui/placeholders.js';
import { carColor } from './ui/city.js';
import { roadIcons } from './ui/icons.js';
import { setupAds } from './ui/ads.js';
import { mountLegal } from './ui/legal.js';
import { isBrandNew, playTour, markTourAsked } from './ui/tour.js';

const reducedMotion = prefersReducedMotion();
const store = safeCall(() => createStore(), null) || memoryStore();
const runNumber = runNumberOn(new Date(), LAUNCH_DATE);

mountChrome({ store, districts: DISTRICTS, runNumber, onTour: () => startTour() });

/* ---------- Returning players ---------- */
const streak = safeCall(() => store.streak(runNumber), 0) || 0;

/** `state` is the server's word on today. Without it, the page goes by what this browser remembers. */
function showToday(state) {
  const done = state ? !!state.daily?.summary : !!safeCall(() => store.getResult(runNumber), null);
  const setCta = (label, href = './play.html') => document.querySelectorAll('[data-cta-label]').forEach((el) => {
    el.textContent = label;
    el.closest('a').setAttribute('href', href);
  });
  if (done) setCta('See your route');
  const lane = document.getElementById('fastlane');
  if (done || playedRuns(store) > 0 || streak > 0) {
    const text = document.getElementById('fastlane-text');
    const cta = document.getElementById('fastlane-cta');
    if (state?.redemption?.open) {
      text.innerHTML = `Gridlocked on run <strong class="num">#${runNumber}</strong>? Your redemption run is waiting.`;
      cta.href = './play.html?mode=redemption';
      cta.querySelector('span').textContent = 'Take my redemption';
      setCta('Take my redemption run', './play.html?mode=redemption');
    } else if (done) {
      text.innerHTML = `Run <strong class="num">#${runNumber}</strong> done. Streak: <strong class="num">${streak}</strong>`;
      cta.querySelector('span').textContent = 'See your route';
    } else {
      text.innerHTML = `Run <strong class="num">#${runNumber}</strong> is ready. Your streak: <strong class="num">${streak}</strong>`;
    }
    lane.hidden = false;
  }
  // Other ways to play stay out of sight until a first run is done, so a new player has one thing to press.
  const more = done || playedRuns(store) > 0 || !!state?.tank;
  document.querySelectorAll('[data-more]').forEach((a) => { a.hidden = !more; });
  if (state?.tank) {
    document.getElementById('tank-line').textContent = `You have ${SITE.paidName}. Every drive is open.`;
    document.querySelector('#tank-link span').textContent = 'Pick a drive';
  }
}
showToday(null);
getState().then((state) => { showToday(state); setupAds(state); mountLegal(state); }, () => { /* the page works without it */ });

/* ---------- Open Road stop ---------- */
document.getElementById('run-number').textContent = `Run #${runNumber}`;
startCountdown(document.getElementById('countdown'), (now) => msUntilNextRun(now), () => {
  setTimeout(() => location.reload(), 1500);
});
document.getElementById('route-line').innerHTML = districtLineHTML(DISTRICTS);

/* ---------- The Pass: example compare chart + leaderboard ---------- */
document.getElementById('compare').innerHTML = compareChartHTML(DISTRICTS);
document.getElementById('board').innerHTML = leaderboardHTML();

/* ---------- The 3D city ---------- */
const canvas = document.getElementById('world');
let world = null;
let touring = false; // the tour drives the camera while it plays
const stops = [...document.querySelectorAll('[data-stop]')];
const tunnels = document.querySelector('.stop--tunnels');
let anchors = [];

function measure() {
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  anchors = stops.map((el, i) => {
    const top = el.getBoundingClientRect().top + scrollY;
    // Tunnels is tall and sticky: arrive a little into it so the dive lands on the line.
    const a = i === 3 ? top + innerHeight * 0.15 : top;
    return Math.min(max, Math.max(0, a));
  });
  anchors[0] = 0;
  anchors[anchors.length - 1] = max;
}

function progressFor(y) {
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i];
    const b = anchors[i + 1];
    if (y <= b || i === anchors.length - 2) {
      const t = b > a ? Math.min(1, Math.max(0, (y - a) / (b - a))) : 1;
      return (i + t) / (anchors.length - 1);
    }
  }
  return 1;
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const y = scrollY;
    const p = progressFor(y);
    if (world && !touring) world.setScroll(p);
    document.body.classList.toggle('is-past-hero', y > innerHeight * 0.55);
    // Tunnels: the second line arrives as you sink in.
    const r = tunnels.getBoundingClientRect();
    const span = Math.max(1, r.height - innerHeight);
    const local = Math.min(1, Math.max(0, -r.top / span));
    const tb = reducedMotion ? 1 : smoothstep(0.05, 0.4, local);
    tunnels.style.setProperty('--tb', tb.toFixed(3));
    tunnels.style.setProperty('--tp', (1 - smoothstep(0.55, 0.95, local) * 0.6).toFixed(3));
  });
}
const smoothstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

measure();
addEventListener('resize', () => { measure(); onScroll(); });
addEventListener('scroll', onScroll, { passive: true });
document.fonts && document.fonts.ready.then(() => { measure(); onScroll(); });
onScroll();

// Pointer and touch steer the traffic. y is up-positive, like three.js NDC.
function toNDC(x, y) { return [(x / innerWidth) * 2 - 1, -((y / innerHeight) * 2 - 1)]; }
addEventListener('pointermove', (e) => {
  if (!world || e.pointerType === 'touch') return;
  const [nx, ny] = toNDC(e.clientX, e.clientY);
  world.setPointer(nx, ny);
}, { passive: true });
document.addEventListener('pointerleave', () => world && world.setPointer(null));
addEventListener('blur', () => world && world.setPointer(null));
addEventListener('touchstart', touch, { passive: true });
addEventListener('touchmove', touch, { passive: true });
addEventListener('touchend', () => world && world.setPointer(null), { passive: true });
function touch(e) {
  if (!world || !e.touches[0]) return;
  const [nx, ny] = toNDC(e.touches[0].clientX, e.touches[0].clientY);
  world.setPointer(nx, ny);
}

const worldReady = loadWorld(canvas, { mode: 'home', reducedMotion }).then((w) => {
  world = w;
  document.body.classList.toggle('is-fallback', !!w.isFallback);
  measure();
  world.setScroll(progressFor(scrollY));
  return w;
});

// Your car's light colour in the city (cars are earned in "Your city").
function applyCar(id) {
  const car = id || (safeCall(() => store.getUnlocks(), null) || {}).car || 'light';
  worldReady.then((w) => { if (w && typeof w.setHeadColor === 'function') w.setHeadColor(carColor(car)); });
}
applyCar();
addEventListener('detour:car', (e) => applyCar(e.detail));

/* ---------- First-visit tour ---------- */
// Starts by itself the first time someone opens Detour in this browser (Skip is always on screen).
async function startTour({ skipHref = null, playHref } = {}) {
  if (touring) return;
  touring = true;
  markTourAsked('watched');
  scrollTo(0, 0);
  await worldReady;
  await playTour({ world, skipHref, playHref });
  touring = false;
  scrollTo(0, 0);
  if (world) { safeCall(() => world.reset()); world.setScroll(progressFor(scrollY)); }
}
const tourParams = new URLSearchParams(location.search);
if (tourParams.get('tour') === '1') {
  const fromPlay = tourParams.get('from') === 'play';
  history.replaceState(null, '', location.pathname);
  const to = new URLSearchParams();
  for (const k of ['mode', 'run', 'kind']) if (tourParams.has(k)) to.set(k, tourParams.get(k));
  const playHref = `./play.html${to.size ? `?${to}` : ''}`;
  startTour({ skipHref: fromPlay ? playHref : null, playHref });
} else if (isBrandNew()) {
  setTimeout(() => startTour(), reducedMotion ? 200 : 700);
}

/* ---------- The rule, shown on the billboard ---------- */
const DEMO = {
  Pepperoni: { kind: 'banned', note: 'Top three. Gridlocked.', rank: 1 },
  Cheese: { kind: 'banned', note: 'Top three. Gridlocked.', rank: 2 },
  Mushroom: { kind: 'banned', note: 'Top three. Gridlocked.', rank: 3 },
  Ham: { kind: 'safe', road: 'close', note: 'Close call. One star.' },
  Pineapple: { kind: 'safe', road: 'side', note: 'Side street.' },
  'Truffle honey': { kind: 'deadend', note: 'Nobody said that. Try another.' },
};
const SEQUENCE = ['Pepperoni', 'Cheese', 'Mushroom', 'Ham', 'Pineapple', 'Truffle honey'];
const board = document.getElementById('billboard');
const typed = document.getElementById('demo-typed');
const result = document.getElementById('demo-result');
let token = 0;

function signHTML(answer) {
  const d = DEMO[answer];
  if (d.kind === 'deadend') {
    return `<span class="sign sign--deadend"><span class="sign__word">Crash</span><span class="sign__note">${answer}: ${d.note}</span></span>`;
  }
  const cls = d.kind === 'safe' ? 'sign--safe' : 'sign--banned';
  const word = d.kind === 'banned' ? `#${d.rank} ${answer}` : answer;
  const note = d.road ? `<span class="sign__road road--${d.road}"><span class="road-ico">${roadIcons[d.road]}</span>${d.note}</span>` : d.note;
  return `<span class="sign ${cls}"><span class="sign__word">${word}</span><span class="sign__note">${note}</span></span>`;
}

async function showAnswer(answer, my, { fast = false } = {}) {
  result.innerHTML = '';
  board.classList.remove('is-flash');
  typed.textContent = '';
  if (!reducedMotion) {
    for (const ch of answer) {
      if (my !== token) return false;
      typed.textContent += ch;
      await wait(fast ? 38 : 62);
    }
    await wait(180);
  } else {
    typed.textContent = answer;
  }
  if (my !== token) return false;
  result.innerHTML = signHTML(answer);
  if (DEMO[answer].kind === 'banned') board.classList.add('is-flash');
  return true;
}

async function autoplay() {
  const my = ++token;
  while (my === token) {
    for (const a of SEQUENCE) {
      const banned = DEMO[a].kind === 'banned';
      if (!(await showAnswer(a, my, { fast: banned }))) return;
      await wait(banned ? 900 : 2100);
      if (my !== token) return;
    }
    await wait(1200);
  }
}

let demoVisible = false;
new IntersectionObserver(([entry]) => {
  const vis = entry.isIntersecting;
  if (vis === demoVisible) return;
  demoVisible = vis;
  if (vis && !board.dataset.manual) autoplay();
  if (!vis) token++;
}, { threshold: 0.35 }).observe(board);

board.querySelectorAll('[data-try]').forEach((btn) => {
  btn.addEventListener('click', () => {
    board.dataset.manual = '1';
    board.querySelectorAll('[data-try]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    showAnswer(btn.dataset.try, ++token, { fast: true });
  });
});

/* ---------- Rail of signs ---------- */
const rail = document.getElementById('rail');
const railBtns = [...document.querySelectorAll('[data-rail]')];
function railStep() { const p = rail.querySelector('.plate'); return p ? p.getBoundingClientRect().width + 16 : 300; }
railBtns.forEach((b) => b.addEventListener('click', () => {
  rail.scrollBy({ left: Number(b.dataset.rail) * railStep(), behavior: reducedMotion ? 'auto' : 'smooth' });
}));
function railState() {
  const max = rail.scrollWidth - rail.clientWidth - 2;
  railBtns[0].disabled = rail.scrollLeft <= 2;
  railBtns[1].disabled = rail.scrollLeft >= max;
  railBtns[0].parentElement.style.visibility = max <= 0 ? 'hidden' : '';
}
addEventListener('resize', railState);
rail.addEventListener('scroll', railState, { passive: true });
railState();

function memoryStore() {
  let settings = { sound: false, colorblind: false };
  return {
    getProfile: () => ({}), getResult: () => null, streak: () => 0, bestDistrict: () => null,
    tutorialSeen: () => false, markTutorialSeen() {}, saveResult() {}, getRedemption: () => null, getYesterday: () => null,
    getSettings: () => settings, setSettings: (p) => { settings = { ...settings, ...p }; },
  };
}
