// Home controller: scroll drives the city flight, pointer moves the traffic,
// returning players get a fast lane to today's run.
import { LAUNCH_DATE } from './data/catalog.js';
import { runNumberOn, msUntilNextRun } from './game/daily.js';
import { SUPPORTER_MODE, accessTo, newestFor, nextFree } from './game/releases.js';
import { modeById, DAILY_SIGN } from './game/modes.js';
import { getState } from './net.js';
import { DISTRICTS } from './game/districts.js';
import { createStore } from './game/storage.js';
import { mountChrome, safeCall, playedRuns } from './ui/chrome.js';
import { loadRoad } from './ui/drive.js';
import { prefersReducedMotion, wait } from './ui/motion.js';
import { startCountdown, formatHMS } from './ui/countdown.js';
import { sceneHTML, playScene } from './ui/scenes.js';
import { districtLineHTML } from './ui/route.js';
import { mountScores } from './ui/scores.js';
import { carColor } from './ui/city.js';
import { roadIcons } from './ui/icons.js';
import { setupAds } from './ui/ads.js';
import { mountLegal } from './ui/legal.js';
import { isBrandNew, markIntroSeen, showIntro } from './ui/intro.js';
import { playTour } from './ui/tour.js';

const reducedMotion = prefersReducedMotion();
const store = safeCall(() => createStore(), null) || memoryStore();
const runNumber = runNumberOn(new Date(), LAUNCH_DATE);

const chrome = mountChrome({ store, districts: DISTRICTS, runNumber, onIntro: () => playOpening({ tour: false }), onTour: () => playOpening({ film: false }) });

/* ---------- The two halves: today's game, and the newest mode ---------- */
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
  showNewest(state?.today ?? runNumber, supporter);
  if (supporter) {
    document.getElementById('supporter-h').textContent = "You're a supporter";
    document.getElementById('supporter-line').textContent = 'Thank you. You get new modes a week early, with no ads.';
    document.querySelector('#supporter-link span').textContent = 'Your supporter page';
  }
}

let stopNewest = () => {};
let newestKey = '';
const DAY = 24 * 60 * 60 * 1000;
const untilHTML = '<span class="num" data-until></span>';
/** "6 days 13:02:11", or just the clock on the last day. */
function untilText(ms) { const d = Math.floor(ms / DAY); return `${d ? `${d} ${d === 1 ? 'day' : 'days'} ` : ''}${formatHMS(ms % DAY)}`; }

function showNewest(today, supporter) {
  const key = `${today} ${supporter}`;
  if (key === newestKey) return;
  newestKey = key;
  stopNewest();
  const m = modeById(newestFor(today, supporter));
  const { early, days } = accessTo(m.id, today, supporter);
  const next = nextFree(today);
  const taster = !supporter && accessTo(SUPPORTER_MODE.id, today).state === 'free-set' ? modeById(SUPPORTER_MODE.id) : null;
  const until = early ? days : next?.days;
  const when = early ? (days ? `You're playing it early. It's free for everyone in ${untilHTML}` : 'Only supporters have this one.')
    : next ? `Next: <strong>${modeById(next.id).name}</strong>, free in ${untilHTML}` : '';
  const box = document.getElementById('newest');
  box.style.setProperty('--neon', m.neon);
  box.style.setProperty('--th', m.sign);
  box.style.setProperty('--th-ink', m.ink);
  box.innerHTML = `${sceneHTML(m.id)}
    <div class="newest__copy">
      <h2 class="newest__name">${m.name}</h2>
      <p class="newest__rule">${m.rule}</p>
      <a class="btn btn--sign btn--block" href="${m.href}"><span>Play ${m.name}</span></a>
      ${when ? `<p class="newest__when">${when}</p>` : ''}
      <p class="newest__more">${taster ? `<a class="link-btn" href="${taster.href}">Try ${taster.name}</a>` : ''}<a class="link-btn" href="/roads">More game modes</a></p>
    </div>`;
  const stopScene = playScene(box.querySelector('.scene'), m, { reduced: reducedMotion });
  const clock = box.querySelector('[data-until]');
  const tick = () => { clock.textContent = untilText(msUntilNextRun(new Date()) + (until - 1) * DAY); };
  if (clock && until) tick();
  const timer = clock && until ? setInterval(tick, 1000) : 0;
  stopNewest = () => { stopScene(); clearInterval(timer); };
}
showToday(null);
getState().then((state) => { chrome.setToday(state); showToday(state); setupAds(state); mountLegal(state); applyCar(); }, () => { /* the page works without it */ });

/* ---------- Open Road stop ---------- */
document.getElementById('run-number').textContent = `Game #${runNumber}`;
startCountdown(document.getElementById('countdown'), (now) => msUntilNextRun(now), () => {
  setTimeout(() => location.reload(), 1500);
});
document.getElementById('route-line').innerHTML = districtLineHTML(DISTRICTS);

/* ---------- The Pass: how people do, and today's leaderboard ---------- */
mountScores({ compare: document.getElementById('compare'), board: document.getElementById('board'), districts: DISTRICTS });

/* ---------- The road behind the page ---------- */
const canvas = document.getElementById('world');
let world = null;
let playing = false; // the opening has the camera while it plays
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
    if (world && !playing) world.setScroll(p);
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

/** The free part of the screen at the top of the page: above the words on a phone, left of the mode on a computer. */
function frameRoad() {
  if (!world || !world.stage || playing) return;
  const past = scrollY > innerHeight * 0.5;
  const newest = document.getElementById('newest').getBoundingClientRect();
  const wide = innerWidth >= 1000;
  if (past) world.stage.setFrame(0, 0, 500);
  else if (wide) world.stage.setFrame(40, innerHeight * 0.4, 500, Math.max(0, innerWidth - newest.left));
  else {
    const y = (sel) => document.querySelector(sel).getBoundingClientRect();
    world.stage.setFrame(Math.max(0, y('.today__mark').bottom + scrollY), Math.max(0, innerHeight - y('.today__pitch').top - scrollY) + 40, 500);
  }
}
let wasPast = null;
addEventListener('scroll', () => { const past = scrollY > innerHeight * 0.5; if (past !== wasPast) { wasPast = past; frameRoad(); } }, { passive: true });
addEventListener('resize', frameRoad);

const worldReady = loadRoad(canvas, { reduced: reducedMotion, store, sign: DAILY_SIGN }).then((w) => {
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

/* ---------- The rule, shown on the billboard ---------- */
const DEMO = {
  Pepperoni: { kind: 'banned', note: "Top 3 answer. You're out.", rank: 1 },
  Cheese: { kind: 'banned', note: "Top 3 answer. You're out.", rank: 2 },
  Mushroom: { kind: 'banned', note: "Top 3 answer. You're out.", rank: 3 },
  Ham: { kind: 'safe', road: 'close', note: 'Just outside the top 3. You get a star.' },
  Pineapple: { kind: 'safe', road: 'side', note: 'Safe' },
  'Truffle honey': { kind: 'deadend', note: 'Not on our list. Try another.' },
};
const SEQUENCE = ['Pepperoni', 'Cheese', 'Mushroom', 'Ham', 'Pineapple', 'Truffle honey'];
const board = document.getElementById('billboard');
const typed = document.getElementById('demo-typed');
const result = document.getElementById('demo-result');
let token = 0;

function signHTML(answer) {
  const d = DEMO[answer];
  if (d.kind === 'deadend') {
    return `<span class="sign sign--deadend"><span class="sign__word">${answer}</span><span class="sign__note">${d.note}</span></span>`;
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
