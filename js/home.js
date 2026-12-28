// The home page: today's game over the night road, the game modes, and how you compare.
import { LAUNCH_DATE } from './data/catalog.js';
import { runNumberOn, msUntilNextRun } from './game/daily.js';
import { inDays, newestFor, nextFree } from './game/releases.js';
import { modeById, modesFor, modeState } from './game/modes.js';
import { getState } from './net.js';
import { DISTRICTS } from './game/districts.js';
import { createStore } from './game/storage.js';
import { mountChrome, safeCall, playedRuns } from './ui/chrome.js';
import { loadRoad } from './ui/drive.js';
import { prefersReducedMotion } from './ui/motion.js';
import { formatHMS } from './ui/countdown.js';
import { mountScores } from './ui/scores.js';
import { carColor } from './ui/city.js';
import { setupAds } from './ui/ads.js';
import { mountLegal } from './ui/legal.js';
import { isBrandNew, markIntroSeen, showIntro } from './ui/intro.js';
import { playTour } from './ui/tour.js';
import { travel } from './ui/travel.js';
import { mountDeck } from './ui/deck.js';
import { sceneHTML } from './ui/scenes.js';

const reducedMotion = prefersReducedMotion();
const store = safeCall(() => createStore(), null) || memoryStore();
const runNumber = runNumberOn(new Date(), LAUNCH_DATE);

const chrome = mountChrome({ store, districts: DISTRICTS, runNumber, onIntro: () => playOpening({ tour: false }), onTour: () => playOpening({ film: false }) });

/* ---------- Today's game, and the modes that are out ---------- */
const streak = safeCall(() => store.streak(runNumber), 0) || 0;
const setCta = (label, href = './play.html') => document.querySelectorAll('[data-cta-label]').forEach((el) => {
  el.textContent = label;
  el.closest('a').setAttribute('href', href);
});

/** `state` is the server's word on today. Without it, the page goes by what this browser remembers. */
function showToday(state) {
  const done = state ? !!state.daily?.summary : !!safeCall(() => store.getResult(runNumber), null);
  const line = document.getElementById('today-line');
  const streakText = `Streak: <strong class="num">${streak}</strong>`;
  if (state?.redemption?.open) {
    line.innerHTML = "You can try today's questions again.";
    setCta('Try again', './play.html?mode=redemption');
  } else if (done) {
    line.innerHTML = `You've played today. ${streakText}`;
    setCta("See today's score");
  } else if (playedRuns(store) > 0 || streak > 0) line.innerHTML = `New questions are ready. ${streakText}`;
  const supporter = state ? state.supporter : !!safeCall(() => store.isSupporter(), false);
  showModes({ today: state?.today ?? runNumber, supporter });
  if (supporter) {
    document.getElementById('supporter-h').textContent = "You're a supporter";
    document.getElementById('supporter-line').textContent = 'Thank you. You get new modes a week early, with no ads.';
    document.querySelector('#supporter-link span').textContent = 'Your page';
  }
}

let modesKey = '';
const drawDeck = mountDeck(document.getElementById('deck'), { list: document.getElementById('modes'), names: document.getElementById('deck-names') });
let nextTimer = 0;
const DAY = 24 * 60 * 60 * 1000;
/** "6 days 13:02:11", or just the clock on the last day. */
function untilText(ms) { const d = Math.floor(ms / DAY); return `${d ? `${d} ${d === 1 ? 'day' : 'days'} ` : ''}${formatHMS(ms % DAY)}`; }

/** The newest mode beside the Play button, the first few in the list, and a countdown to the next one. */
function showModes(player) {
  const key = `${player.today} ${player.supporter}`;
  if (key === modesKey) return;
  modesKey = key;
  const newest = modeById(newestFor(player.today, player.supporter));
  const box = document.getElementById('newest');
  box.href = newest.href;
  box.style.setProperty('--th', newest.soft);
  box.innerHTML = `<span class="newest__tag">New</span><span class="newest__name">${newest.name}</span><span class="newest__rule">${newest.rule}</span>`;

  drawDeck(modesFor(player).slice(0, 4), (m) => {
    const { state: st, days } = modeState(m, player);
    const note = st === 'next' ? `Free ${inDays(days)}` : st === 'free-set' ? '10 free questions' : st === 'locked' ? 'For supporters' : '';
    const open = st === 'open' && m.href;
    return `<a class="mode glass" data-tilt href="${open ? m.href : `/roads#${m.id}`}" style="--th:${m.soft}"><strong class="mode__name">${m.name}</strong>${sceneHTML(m.id)}<span class="mode__rule">${m.rule}</span>${note ? `<span class="mode__note">${note}</span>` : ''}<span class="mode__go btn">${open ? 'Play' : 'See how it plays'}</span></a>`;
  });

  clearInterval(nextTimer);
  const next = nextFree(player.today);
  const line = document.getElementById('next-mode');
  line.innerHTML = next ? `${modeById(next.id).name} is free in <span class="num"></span>` : '';
  const clock = line.querySelector('.num');
  if (!clock) return;
  const tick = () => { clock.textContent = untilText(msUntilNextRun(new Date()) + (next.days - 1) * DAY); };
  tick();
  nextTimer = setInterval(tick, 1000);
}
showToday(null);
getState().then((state) => { chrome.setToday(state); showToday(state); setupAds(state); mountLegal(state); applyCar(); }, () => { /* the page works without it */ });

/* ---------- How people do, and today's leaderboard ---------- */
mountScores({ compare: document.getElementById('compare'), board: document.getElementById('board'), districts: DISTRICTS });

travel();

/* ---------- The road behind the page ---------- */
const canvas = document.getElementById('world');
let world = null;
let playing = false; // the opening has the camera while it plays
const stops = [...document.querySelectorAll('[data-stop]')];
let anchors = [];

function measure() {
  const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  anchors = stops.map((el) => Math.min(max, Math.max(0, el.getBoundingClientRect().top + scrollY)));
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

/** The words at the top go past on either side as you drive off. */
const heroWords = document.querySelector('.hero__foot'); const heroLogo = document.querySelector('.hero__logo');
function leaveHero(s) {
  if (reducedMotion || s > 1.1) return;
  const k = Math.max(0, s - 0.04);
  heroWords.style.transform = k ? `perspective(900px) translate3d(0, ${(-k * 90).toFixed(1)}px, ${(k * 420).toFixed(1)}px)` : '';
  heroWords.style.opacity = Math.max(0, 1 - k * 1.9).toFixed(3);
  heroLogo.style.transform = k ? `perspective(900px) translate3d(0, ${(k * 240).toFixed(1)}px, ${(-k * 900).toFixed(1)}px)` : '';
  heroLogo.style.opacity = Math.max(0, 1 - k * 2.2).toFixed(3);
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const y = scrollY;
    const p = progressFor(y);
    if (world && !playing) world.setScroll(p);
    document.body.classList.toggle('is-past-hero', y > innerHeight * 0.55);
    leaveHero(y / innerHeight);
  });
}

measure();
addEventListener('resize', () => { measure(); onScroll(); });
addEventListener('scroll', onScroll, { passive: true });
new ResizeObserver(() => { measure(); onScroll(); }).observe(document.body); // the lists arrive after the page does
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

/** The free part of the screen at the top of the page: between the logo and the words. */
function frameRoad() {
  if (!world || !world.stage || playing) return;
  if (scrollY > innerHeight * 0.5) { world.stage.setFrame(0, 0, 500); return; }
  world.stage.setFrame(Math.max(0, heroLogo.offsetTop + heroLogo.offsetHeight), Math.max(0, innerHeight - heroWords.offsetTop), 500);
}
let wasPast = null;
addEventListener('scroll', () => { const past = scrollY > innerHeight * 0.5; if (past !== wasPast) { wasPast = past; frameRoad(); } }, { passive: true });
addEventListener('resize', frameRoad);

const worldReady = loadRoad(canvas, { reduced: reducedMotion, store }).then((w) => {
  world = w;
  document.body.classList.toggle('is-fallback', !!w.isFallback);
  measure();
  world.setScroll(progressFor(scrollY));
  frameRoad();
  return w;
});

// Your car's light colour in the city (cars are earned in "Your city").
function applyCar(id) {
  const car = id || (safeCall(() => store.getUnlocks(), null) || {}).car || 'light';
  worldReady.then((w) => { if (w && typeof w.setHeadColor === 'function') w.setHeadColor(carColor(car)); });
}
applyCar();
addEventListener('detour:car', (e) => applyCar(e.detail));

/* ---------- The opening: a short film, then the tutorial ---------- */
// Both play by themselves the first time someone opens the game in this browser. Skip is always on screen.
// `next` is the page they were on their way to, if they came here from one.
async function playOpening({ film = true, tour = true, next = null } = {}) {
  if (playing) return;
  playing = true;
  markIntroSeen();
  scrollTo(0, 0);
  const w = await worldReady;
  if (film && w.stage) await showIntro(w.stage, { hold: tour });
  if (tour) {
    w.stage?.setPaused(true);
    await playTour({ playHref: next || './play.html', skipHref: next });
    w.stage?.setPaused(false);
  }
  playing = false;
  if (next && !tour) { location.href = next; return; }
  document.body.classList.remove('is-waiting');
  w.start?.();
  world.setScroll(progressFor(scrollY));
  frameRoad();
}
const introParams = new URLSearchParams(location.search);
const asked = ['intro', 'tour'].find((k) => introParams.get(k) === '1');
if (asked) {
  const fromPlay = introParams.get('from') === 'play';
  history.replaceState(null, '', location.pathname);
  const to = new URLSearchParams();
  for (const k of ['mode', 'run', 'kind']) if (introParams.has(k)) to.set(k, introParams.get(k));
  document.body.classList.add('is-waiting');
  playOpening({ film: asked === 'intro' && !reducedMotion, tour: asked === 'tour' || fromPlay, next: fromPlay ? `./play.html${to.size ? `?${to}` : ''}` : null });
} else if (isBrandNew()) {
  document.body.classList.add('is-waiting');
  playOpening({ film: !reducedMotion });
}

function memoryStore() {
  let settings = { sound: false, colorblind: false };
  return {
    getProfile: () => ({}), getResult: () => null, streak: () => 0, bestDistrict: () => null,
    tutorialSeen: () => false, markTutorialSeen() {}, saveResult() {}, getRedemption: () => null, getYesterday: () => null,
    getSettings: () => settings, setSettings: (p) => { settings = { ...settings, ...p }; },
  };
}
