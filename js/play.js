// Play controller: tutorial, the daily run, redemption, yesterday's run, endless mode, results, already-played.
import { QUESTIONS, SCHEDULE, ENDLESS, LAUNCH_DATE, DEMO_QUESTION } from './data/questions.js';
import { getDaily, msUntilNextRun } from './game/daily.js';
import { secretOdds, formatOdds } from './game/odds.js';
import { DISTRICTS, districtFor, ENDLESS_DISTRICT } from './game/districts.js';
import { createRun, redemptionAvailable, blockedFromSummary } from './game/run.js';
import { classifyAnswer } from './game/match.js';
import { normalize, singular } from './game/normalize.js';
import { createStore } from './game/storage.js';
import { shareText } from './game/share.js';
import { estimatePercentile } from './game/percentile.js';
import { mountChrome, safeCall, esc, playedRuns } from './ui/chrome.js';
import { loadWorld } from './ui/fallback.js';
import { prefersReducedMotion, wait } from './ui/motion.js';
import { announce } from './ui/announce.js';
import { sound, bonk, startHum, stopHum, scareQuiet, scareHit } from './ui/sound.js';
import { splitRoads, climb, crashFx, jumpscare } from './ui/reveal.js';
import { tauntFor, placesFromSafe, shouldScare } from './game/taunts.js';
import { startCountdown } from './ui/countdown.js';
import { routeMapSVG, roadLegendHTML, roadStripHTML } from './ui/route.js';
import { compareChartHTML, leaderboardHTML } from './ui/placeholders.js';
import { icons, roadIcons, ROAD_COPY, sized } from './ui/icons.js';
import { isBrandNew } from './ui/tour.js';
import { plateFor, plateShareLine } from './game/plate.js';
import { plateHTML, openNameSheet } from './ui/plate.js';
import { carColor } from './ui/city.js';
import { earnedBy, CARS, BADGES } from './game/unlocks.js';

const reducedMotion = prefersReducedMotion();
const params = new URLSearchParams(location.search);
const replay = params.get('replay') === '1';
const forcedDay = params.has('day') ? Number.parseInt(params.get('day'), 10) : null;
const MODE = ['endless', 'redemption', 'yesterday'].includes(params.get('mode')) ? params.get('mode') : 'daily';
const endless = MODE === 'endless';
const redemption = MODE === 'redemption';
const yesterday = MODE === 'yesterday';
const store = safeCall(() => createStore(), null) || memoryStore();

/* ---------- Today's run ---------- */
const daily = getDaily({
  date: new Date(), questions: QUESTIONS, days: SCHEDULE, launchDate: LAUNCH_DATE,
  ...(Number.isInteger(forcedDay) ? { dayIndex: forcedDay } : {}),
});
const runNumber = daily.runNumber;
const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
// Yesterday's set is the previous schedule entry. On run #1 there is no yesterday: it wraps to the last set, a warm-up.
const prevIndex = (daily.dayIndex - 1 + SCHEDULE.length) % SCHEDULE.length;
const warmUp = runNumber <= 1;
const yesterdayName = warmUp ? 'Warm-up run' : "Yesterday's run";
let questions = endless ? endlessQuestions()
  : yesterday ? SCHEDULE[prevIndex].map((id) => byId.get(id)).filter(Boolean)
  : daily.questions;
const districtOf = endless ? ENDLESS_DISTRICT : districtFor;
// Secret roads the results screen counts: every daily question, or every question for endless.
// Every question that can turn up in a run (the tour's demo question can't).
const secretPool = QUESTIONS.filter((q) => q.id !== DEMO_QUESTION);
const secretTotal = secretPool.reduce((n, q) => n + (q.secret || []).length, 0);
if (endless) document.title = 'Endless drive · Detour';
if (redemption) document.title = 'Redemption run · Detour';
if (yesterday) document.title = `${yesterdayName} · Detour`;

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Endless pool first (never in a daily run), then past days only. Never today's or a future day's questions. */
function endlessQuestions() {
  const pool = shuffle(ENDLESS.map((id) => byId.get(id)).filter(Boolean));
  // Yesterday's set stays out too, so endless cannot spoil yesterday's run.
  const pastIds = SCHEDULE.slice(0, Math.max(0, daily.dayIndex)).filter((_, i) => i !== prevIndex).flat();
  const past = shuffle(pastIds.map((id) => byId.get(id)).filter(Boolean));
  return [...pool, ...past];
}
const chrome = mountChrome({ store, districts: DISTRICTS, runNumber });
const canSave = MODE === 'daily' && !Number.isInteger(forcedDay);

/* ---------- Today's daily result, redemption and yesterday state ---------- */
const savedDaily = () => {
  const r = safeCall(() => store.getResult(runNumber), null);
  return r ? (r.summary || r) : null;
};
const redemptionRecord = () => safeCall(() => store.getRedemption(runNumber), null);
/** True while the player may still take today's redemption. */
function redemptionOpen(dailySummary = savedDaily()) {
  const r = redemptionRecord();
  return !!safeCall(() => redemptionAvailable(dailySummary, { declined: !!r?.declined, used: !!r?.summary }), false);
}
const yesterdayRecord = () => safeCall(() => store.getYesterday(runNumber), null);
const yesterdayLink = (id, cls = 'btn btn--quiet') => {
  const done = !!yesterdayRecord();
  const label = done ? `See your ${warmUp ? 'warm-up' : "yesterday's"} result` : warmUp ? 'Play the warm-up run' : "Play yesterday's run";
  return `<a class="${cls}" id="${id}" href="./play.html?mode=yesterday"><span>${label}</span></a>`;
};
let blocked = {};

/* ---------- Elements ---------- */
const $ = (id) => document.getElementById(id);
const screens = {
  loading: $('screen-loading'),
  start: $('screen-start'),
  question: $('screen-question'),
  results: $('screen-results'),
};
const el = {
  district: $('q-district'), count: $('q-count'), stars: $('q-stars'), prompt: $('q-prompt'),
  form: $('q-form'), well: $('q-well'), input: $('q-input'), go: $('q-go'),
  gauge: $('gauge'), fill: $('gauge-fill'), secs: $('gauge-secs'),
  feedback: $('q-feedback'), progress: $('progress'),
  callout: $('callout'), calloutText: $('callout-text'), skip: $('tut-skip'),
  moment: $('moment'), momentName: $('moment-name'),
  escape: $('escape'), escapeRun: $('escape-run'), escapeGo: $('escape-go'),
  results: $('results'),
};

let world = null;
const worldReady = loadWorld($('world'), { mode: 'game', reducedMotion }).then((w) => {
  world = w;
  safeCall(() => w.goToDistrict(0, { instant: true }));
  return w;
});
const W = (fn) => { if (world) { try { return fn(world); } catch (e) { console.warn('[detour] world call failed', e); } } return undefined; };

function show(name) {
  Object.entries(screens).forEach(([k, s]) => { s.hidden = k !== name; });
  document.body.classList.toggle('is-driving', name === 'question');
  W((w) => w.setDim(name === 'question'));
}

/* ---------- Helpers ---------- */
const districtId = (d) => (d && typeof d === 'object' ? d.id : d);
const districtIndex = (d) => Math.max(0, DISTRICTS.findIndex((x) => x.id === districtId(d)));
const districtObj = (d) => DISTRICTS[districtIndex(d)] || DISTRICTS[0];
const signHTML = (kind, word, note) => `<span class="sign sign--${kind}"><span class="sign__word">${esc(word)}</span>${note ? `<span class="sign__note">${esc(note)}</span>` : ''}</span>`;
const titleCase = (s) => String(s || '').replace(/^\s*\S/, (c) => c.toUpperCase());

/** The green safe sign, with the road kind as an icon and words. */
function safeSignHTML(answer, road) {
  const kind = ROAD_COPY[road] ? road : 'side';
  const burst = kind === 'secret' ? `<span class="burst" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<i style="--a:${i * 30}deg;--d:${(i % 3) * 14}px"></i>`).join('')}</span>` : '';
  return `<span class="sign sign--safe sign--road-${kind}">${burst}<span class="sign__word">${esc(answer)}</span><span class="sign__note sign__road road--${kind}"><span class="road-ico">${roadIcons[kind]}</span>${ROAD_COPY[kind].line}</span></span>`;
}

/** "arugula" read as Rocket: shown when what was typed isn't the answer's own name. */
function readAsHTML(typed, answer) {
  if (!typed || !answer) return '';
  const a = singular(normalize(typed)).replace(/ /g, '');
  const b = singular(normalize(answer)).replace(/ /g, '');
  if (a === b) return '';
  return `<span class="sign__readas">You typed “${esc(String(typed).trim().slice(0, 40))}”</span>`;
}

const SECRET_TAGLINE = 'Hardly anyone finds this one.';
/** Estimated odds for a found secret answer, e.g. "1 in 400". Null if unknown. */
function oddsFor(questionId, answer) {
  const q = byId.get(questionId);
  if (!q || !answer) return null;
  return safeCall(() => formatOdds(secretOdds(q, answer)), null);
}

function renderProgress(safeCount, index, roads = []) {
  // Endless loops Downtown to The Pass every ten safe answers; show the current loop.
  const base = endless ? Math.floor(safeCount / 10) * 10 : 0;
  const ticks = [];
  for (let i = 0; i < 10; i++) {
    const boundary = DISTRICTS.some((d) => d.minSafe === i && i > 0);
    const n = base + i;
    const road = roads[n];
    const cls = n < safeCount ? `is-safe${road === 'secret' ? ' is-secret' : road === 'close' ? ' is-star' : ''}` : (index >= 0 && n === safeCount) ? 'is-now' : '';
    ticks.push(`<span class="progress__tick ${cls}${boundary ? ' is-gap' : ''}"></span>`);
  }
  const ends = endless ? '<span>Downtown</span><span>The Pass, then round again</span>' : '<span>Downtown</span><span>Open Road</span>';
  el.progress.innerHTML = `<div class="progress__inner"><div class="progress__ticks">${ticks.join('')}</div>
    <div class="progress__labels">${ends}</div></div>`;
}

/* ---------- Stars in the header ---------- */
const starState = { stars: 0, gold: 0 };
function renderStars(stars, gold, { bump = null } = {}) {
  starState.stars = stars; starState.gold = gold;
  const say = `${stars} ${stars === 1 ? 'star' : 'stars'}${gold ? `, ${gold} gold ${gold === 1 ? 'star' : 'stars'}` : ''}`;
  el.stars.setAttribute('aria-label', say);
  el.stars.innerHTML = `<span class="hud-star${bump === 'star' ? ' is-bump' : ''}"><span class="star-ico">${icons.star}</span><span class="num">${stars}</span></span>`
    + (gold ? `<span class="hud-star hud-star--gold${bump === 'gold' ? ' is-bump' : ''}"><span class="star-ico">${icons.goldStar}</span><span class="num">${gold}</span></span>` : '');
}

function hudCount(s) {
  if (redemption) return `<span class="q__mode">Redemption</span> Question ${s.index + 1} of ${questions.length}`;
  if (yesterday) return `<span class="q__mode">${warmUp ? 'Warm-up' : 'Yesterday'}</span> Question ${s.index + 1} of ${questions.length}`;
  if (!endless) return `Question ${s.index + 1} of ${questions.length}`;
  const best = Math.max(endlessBest, s.safeCount);
  return `Safe in a row: <strong class="num">${s.safeCount}</strong> <span class="q__best">Best: <span class="num">${best}</span></span>`;
}
let endlessBest = endless ? (safeCall(() => store.endlessBest(), 0) || 0) : 0;

function setPrompt(text) {
  el.prompt.textContent = text;
  el.prompt.classList.remove('is-entering');
  void el.prompt.offsetWidth;
  if (!reducedMotion) el.prompt.classList.add('is-entering');
}

function lockInput(locked) {
  el.input.disabled = locked;
  el.go.disabled = locked;
}

function focusInput() {
  el.input.focus({ preventScroll: true });
}

function shake() {
  el.well.classList.remove('is-shake');
  void el.well.offsetWidth;
  if (!reducedMotion) el.well.classList.add('is-shake');
}

/** An answer nobody gave: a bonk into the barrier. Short, so it costs little of the clock. */
function crash() {
  crashFx(el.feedback, { reduced: reducedMotion });
  el.well.classList.remove('is-crash', 'is-shake');
  void el.well.offsetWidth;
  if (!reducedMotion) el.well.classList.add('is-crash');
  bonk();
  W((w) => (w.crash ? w.crash() : w.deadEnd()));
}

const names = (list) => (list || []).map((e) => (typeof e === 'string' ? e.split('|')[0] : e?.answer || ''));
const sameAnswer = (e, answer) => names([e])[0].toLowerCase() === String(answer || '').toLowerCase();

/**
 * The reveal before the result: the climb when it's close (close calls, #2 and #3), split roads otherwise.
 * Both hide the result until the last beat.
 */
async function revealAnswer(q, res, value) {
  const word = titleCase(res.answer || value);
  const top3 = names(q.top3);
  try {
    if (res.result === 'banned' && res.rank >= 2) {
      await climb(el.feedback, { word, rows: [...top3, ...names(q.used)], finalRank: res.rank, reduced: reducedMotion, onTick: (k) => sound.climbTick(k) });
    } else if (res.result === 'safe' && res.road === 'close') {
      const i = Math.max(0, (q.used || []).findIndex((e) => sameAnswer(e, res.answer)));
      await climb(el.feedback, { word, rows: [...top3, ...names(q.used)], finalRank: 4 + i, reduced: reducedMotion, onTick: (k) => sound.climbTick(k) });
    } else {
      await splitRoads(el.feedback, { word, top3, caughtRank: res.result === 'banned' ? res.rank : null, kind: res.road, reduced: reducedMotion, onThud: (last) => sound.thud(last) });
    }
  } catch { /* the reveal is decoration; the result still shows */ }
}

function flash() {
  document.body.classList.add('is-flash');
  setTimeout(() => document.body.classList.remove('is-flash'), 650);
}

async function districtMoment(name, small = 'Entering') {
  el.momentName.textContent = name;
  el.moment.querySelector('.moment__small').textContent = small;
  el.moment.hidden = false;
  el.moment.classList.remove('is-on');
  void el.moment.offsetWidth;
  el.moment.classList.add('is-on');
  document.body.classList.add('is-moment');
  announce(small === 'Entering' ? `Entering ${name}` : `Round again. Back to ${name}.`);
  await wait(reducedMotion ? 700 : 1300);
  el.moment.hidden = true;
  el.moment.classList.remove('is-on');
  document.body.classList.remove('is-moment');
}

/* ---------- Timer ---------- */
const timer = {
  raf: 0, end: 0, total: 0, onEnd: null, lastSec: -1,
  start(seconds, onEnd) {
    this.stop();
    this.total = seconds * 1000;
    this.end = performance.now() + this.total;
    this.onEnd = onEnd;
    this.lastSec = -1;
    el.gauge.classList.remove('is-low', 'is-practice');
    el.gauge.setAttribute('aria-label', `Fuel left, ${seconds} seconds`);
    const loop = (t) => {
      if (this.paused) return;
      const left = Math.max(0, this.end - t);
      el.fill.style.transform = `scaleX(${(left / this.total).toFixed(4)})`;
      const sec = Math.ceil(left / 1000);
      if (sec !== this.lastSec) {
        this.lastSec = sec;
        el.secs.textContent = sec;
        const low = sec <= 5 && left > 0;
        el.gauge.classList.toggle('is-low', low);
        if (low) sound.heartbeat(sec <= 3);
        if (sec === 5) announce('Five seconds of fuel left');
      }
      if (left <= 0) { this.raf = 0; const cb = this.onEnd; this.onEnd = null; cb && cb(); return; }
      this.raf = requestAnimationFrame(loop);
    };
    this.loop = loop;
    this.paused = false;
    this.raf = requestAnimationFrame(loop);
  },
  /** Freeze the fuel while the player answers "Did you mean…?". */
  pause() {
    if (!this.raf || this.paused) return;
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.paused = true;
    this.left = Math.max(0, this.end - performance.now());
    el.gauge.classList.add('is-paused');
  },
  resume() {
    if (!this.paused) return;
    this.paused = false;
    el.gauge.classList.remove('is-paused');
    this.end = performance.now() + this.left;
    if (this.loop && this.onEnd) this.raf = requestAnimationFrame(this.loop);
  },
  stop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; this.onEnd = null; this.paused = false; el.gauge.classList.remove('is-paused'); },
  practice() {
    this.stop();
    el.gauge.classList.remove('is-low');
    el.gauge.classList.add('is-practice');
    el.fill.style.transform = 'scaleX(1)';
    el.secs.textContent = 'No timer';
  },
};

/* ======================================================================
   Tutorial: one practice question, three short callouts.
   ====================================================================== */
const PRACTICE = {
  id: 'practice-rainbow',
  prompt: 'Name a colour of the rainbow',
  topic: 'everyday',
  difficulty: 1,
  top3: [
    { answer: 'Red', aliases: [] },
    { answer: 'Blue', aliases: [] },
    { answer: 'Green', aliases: [] },
  ],
  used: [
    { answer: 'Orange', aliases: [] },
    { answer: 'Yellow', aliases: [] },
    { answer: 'Purple', aliases: [] },
    { answer: 'Violet', aliases: [] },
    { answer: 'Indigo', aliases: [] },
  ],
};

const TUT_STEPS = [
  { want: 'safe', text: '<strong>Practice round.</strong> Say a colour people say, but not the most obvious. Try <strong>orange</strong>.' },
  { want: 'banned', text: 'Close call: popular, but not top three. Star! Now try the crowd\'s favourite. Type <strong>red</strong>.',
    other: 'Safe! Answers just below the top three are close calls, and earn a star. Now try the crowd\'s favourite. Type <strong>red</strong>.' },
  { want: 'deadend', text: 'Gridlocked. In a real run, that\'s game over. Last one: say something nobody says, like <strong>plaid</strong>.' },
];

let tut = null;

function startTutorial() {
  stopRunUI();
  tut = { step: 0 };
  show('question');
  el.district.textContent = 'Practice';
  el.count.textContent = 'Practice round';
  renderStars(0, 0);
  setPrompt(PRACTICE.prompt);
  el.feedback.innerHTML = '';
  el.input.value = '';
  lockInput(false);
  timer.practice();
  renderProgress(0, 0);
  el.callout.hidden = false;
  el.callout.classList.remove('is-final');
  el.skip.hidden = false;
  setCallout(TUT_STEPS[0].text);
  el.prompt.focus({ preventScroll: true });
  setTimeout(focusInput, 60);
}

function setCallout(html) {
  el.calloutText.innerHTML = html;
  el.callout.style.animation = 'none';
  void el.callout.offsetWidth;
  el.callout.style.animation = '';
}

async function tutorialSubmit(value) {
  const res = classifyAnswer(value, PRACTICE);
  const want = TUT_STEPS[tut.step]?.want;
  if (res.result === 'empty') { shake(); focusInput(); return; }
  if (res.result === 'safe') {
    const road = res.road || 'side';
    el.feedback.innerHTML = safeSignHTML(res.answer, road);
    announce(`Safe. ${res.answer}. ${ROAD_COPY[road].say}`);
    if (road === 'close') { sound.star(1); renderStars(starState.stars + 1, 0, { bump: 'star' }); } else if (road === 'secret') sound.secret(); else sound.safe(1);
    W((w) => w.takeSideStreet(road));
  } else if (res.result === 'banned') {
    el.feedback.innerHTML = signHTML('banned', `#${res.rank} answer: ${res.answer}`, 'Top three. Gridlocked.');
    announce(`Gridlocked. ${res.answer} is the number ${res.rank} answer.`);
    sound.gridlock();
    flash();
  } else {
    el.feedback.innerHTML = signHTML('deadend', 'Crash', 'Nobody said that. Try another.');
    announce('Crash. Nobody said that. Try another.');
    crash();
  }
  el.input.value = '';
  if (res.result !== want) {
    focusInput();
    return;
  }
  tut.step += 1;
  if (tut.step < TUT_STEPS.length) {
    const nextStep = TUT_STEPS[tut.step];
    setCallout(nextStep.other && res.road !== 'close' ? nextStep.other : nextStep.text);
    focusInput();
    return;
  }
  // Done: dead end seen.
  lockInput(true);
  el.skip.hidden = true;
  el.callout.classList.add('is-final');
  el.calloutText.innerHTML = endless
    ? 'A crash only costs fuel. In Endless the questions never stop. Keep going until you\'re gridlocked.'
    : 'A crash only costs fuel. That\'s it: ten questions, and you get less fuel the further you go.';
  const btn = document.createElement('button');
  btn.className = 'btn btn--block';
  btn.type = 'button';
  btn.innerHTML = `<span>${endless ? 'Start endless drive' : `Start run #${runNumber}`}</span>`;
  btn.addEventListener('click', () => { finishTutorial(); beginRun(); });
  el.callout.appendChild(btn);
  btn.focus();
}

function finishTutorial() {
  safeCall(() => store.markTutorialSeen());
  tut = null;
  el.callout.hidden = true;
  el.callout.querySelectorAll('.btn').forEach((b) => b.remove());
}

el.skip.addEventListener('click', () => { finishTutorial(); showStart(); });

/* ======================================================================
   The run
   ====================================================================== */
let run = null;
let busy = false;

function stopRunUI() {
  timer.stop();
  document.body.classList.remove('is-gridlock', 'is-flash');
  W((w) => w.reset && w.reset());
}

function showStart() {
  show('start');
  if (endless) {
    $('start-title').textContent = 'Endless drive';
    $('start-line').textContent = "Keep going until you're gridlocked. No streak, no pressure.";
    $('start-go').querySelector('span').textContent = 'Start driving';
    $('start-date').textContent = endlessBest ? `Your best: ${endlessBest} safe in a row` : 'No question limit. The fuel still runs out.';
  } else if (redemption) {
    $('start-title').textContent = 'Redemption run';
    $('start-line').textContent = "Same ten questions. Your old answers are blocked.";
    $('start-go').querySelector('span').textContent = 'Start redemption';
    $('start-date').textContent = `Run #${runNumber}, one chance. Your daily result stays as it is.`;
    $('start-practice').hidden = true;
  } else if (yesterday) {
    $('start-title').textContent = yesterdayName;
    $('start-line').textContent = warmUp
      ? 'Ten questions to warm up. Doesn\'t count for your streak.'
      : `Run #${runNumber - 1}'s ten questions, a day late. Doesn't count for your streak.`;
    $('start-go').querySelector('span').textContent = warmUp ? 'Start the warm-up' : "Start yesterday's run";
    $('start-date').textContent = 'One go a day. You can still share it.';
  } else {
    $('start-title').textContent = `Run #${runNumber}`;
    $('start-go').querySelector('span').textContent = `Start run #${runNumber}`;
    $('start-date').textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const extra = $('start-yesterday');
    if (extra) extra.outerHTML = yesterdayLink('start-yesterday', 'link-btn start__yesterday');
  }
  $('start-go').focus({ preventScroll: true });
}

$('start-go').addEventListener('click', beginRun);
$('start-practice').addEventListener('click', startTutorial);

// Counted during a run for the hall of shame.
let crashesThisQuestion = 0;
/** "Did you mean…?" pauses the fuel once per question, for a few seconds only. */
const DYM_PAUSE_MS = 3000;
let dymPauseUsed = false;
let dymTimer = 0;
let runCtx = { maxCrashes: 0, blockedTries: 0 };

function beginRun() {
  stopRunUI();
  runCtx = { maxCrashes: 0, blockedTries: 0 };
  if (endless && run) questions = endlessQuestions(); // a fresh shuffle for "Drive again"
  newSecrets = 0;
  newBest = false;
  run = createRun({ questions, mode: MODE, blocked });
  renderStars(0, 0);
  run.start();
  busy = false;
  show('question');
  el.callout.hidden = true;
  W((w) => w.goToDistrict(0, { instant: true }));
  nextQuestion();
}

function nextQuestion() {
  const q = run.current();
  const s = run.state;
  crashesThisQuestion = 0;
  dymPauseUsed = false;
  el.district.textContent = districtObj(districtOf(s.safeCount)).name;
  safeCall(() => startHum(districtObj(districtOf(s.safeCount)).id));
  el.count.innerHTML = hudCount(s);
  setPrompt(q.prompt);
  el.feedback.innerHTML = '';
  el.input.value = '';
  lockInput(false);
  renderProgress(s.safeCount, s.index, roadsSoFar());
  focusInput();
  announce(endless
    ? `${s.safeCount} safe in a row. ${q.prompt}. ${run.timeLimit()} seconds.`
    : `Question ${s.index + 1}. ${q.prompt}. ${run.timeLimit()} seconds.`);
  timer.start(run.timeLimit(), onOutOfFuel);
}

async function runSubmit(value, opts) {
  if (busy || !run || run.state.status !== 'playing') return;
  const q = run.current();
  const res = run.submit(value, opts);
  if (res.result === 'empty') { shake(); focusInput(); return; }
  sound.submit();

  if (res.result === 'unclear') {
    askDidYouMean(value, res.candidates || []);
    return;
  }

  if (res.result === 'blocked') {
    // Redemption: an answer from this morning. No advance, the clock keeps running.
    el.feedback.innerHTML = `<span class="sign sign--blocked"><span class="sign__word">${esc(titleCase(res.answer || value))}</span><span class="sign__note">You used that today. Try another.</span></span>`;
    announce('You used that today. Try another.');
    runCtx.blockedTries += 1;
    sound.deadend();
    shake();
    W((w) => w.deadEnd());
    el.input.value = '';
    focusInput();
    return;
  }

  if (res.result === 'deadend') {
    crashesThisQuestion += 1;
    runCtx.maxCrashes = Math.max(runCtx.maxCrashes, crashesThisQuestion);
    el.feedback.innerHTML = signHTML('deadend', 'Crash', 'Nobody said that. Try another.');
    announce("Crash. Nobody's said that. Try another.");
    crash();
    el.input.value = '';
    focusInput();
    return;
  }

  busy = true;
  timer.stop();
  lockInput(true);
  el.feedback.innerHTML = '';
  await revealAnswer(q, res, value);

  if (res.result === 'banned') {
    el.feedback.insertAdjacentHTML('beforeend', signHTML('banned', `#${res.rank} answer: ${res.answer}`, 'Top three. Gridlocked.'));
    el.feedback.querySelector('.sign--banned')?.insertAdjacentHTML('beforeend', readAsHTML(value, res.answer));
    el.feedback.querySelector('.sign--banned .sign__note')?.insertAdjacentHTML('beforeend', `<span class="gridlock-line">${esc(placesFromSafe(res.rank))}</span>`);
    announce(`Gridlocked. ${res.answer} is the number ${res.rank} answer. Run over.`);
    sound.gridlock();
    document.body.classList.add('is-gridlock');
    W((w) => w.gridlock());
    await wait(reducedMotion ? 1100 : 2600);
    endRun(q);
    return;
  }

  // Safe: the road kind decides the feedback and the world's turn.
  const road = ROAD_COPY[res.road] ? res.road : 'side';
  el.feedback.insertAdjacentHTML('beforeend', safeSignHTML(res.answer, road));
  el.feedback.querySelector('.sign--safe')?.insertAdjacentHTML('beforeend', readAsHTML(value, res.answer));
  const sc = run.state.safeCount;
  const where = endless ? `${sc} safe in a row.` : `${sc} of ${questions.length}.`;
  announce(`Safe. ${res.answer}. ${ROAD_COPY[road].say} ${where}`);
  if (road === 'secret') {
    sound.secret();
    renderStars(starState.stars, starState.gold + 1, { bump: 'gold' });
    const last = run.state.answers.slice(-1)[0];
    const odds = last ? oddsFor(last.questionId, last.answer) : null;
    if (odds) announce(`Secret road. Only ${odds} drivers find it, estimated.`);
    secretMoment(odds);
  } else if (road === 'close') {
    sound.star(sc);
    renderStars(starState.stars + 1, starState.gold, { bump: 'star' });
  } else sound.safe(sc);
  if (endless) el.count.innerHTML = hudCount(run.state);
  renderProgress(sc, -1, roadsSoFar());
  await wait(reducedMotion ? 150 : road === 'secret' ? 420 : 220);
  await Promise.resolve(W((w) => w.takeSideStreet(road)));
  if (!reducedMotion) await wait(road === 'secret' ? 360 : 120);

  if (res.status === 'escaped') {
    busy = false;
    W((w) => w.goToDistrict(districtIndex('openroad')));
    escapeCity();
    return;
  }
  if (res.status === 'cleared') {
    busy = false;
    endRun(null);
    return;
  }
  if (res.districtChanged) {
    const d = districtObj(res.district);
    const p = Promise.resolve(W((w) => w.goToDistrict(districtIndex(d))));
    el.district.textContent = d.name;
    // Endless loops back from The Pass to Downtown.
    const looped = endless && d.index === 0;
    await Promise.all([districtMoment(d.name, looped ? 'Round again' : 'Entering'), p]);
  }
  busy = false;
  nextQuestion();
}

/** "Did you mean…?" The fuel stops until the player picks. Nothing is lost by saying no. */
function askDidYouMean(value, candidates) {
  const pausing = !dymPauseUsed;
  dymPauseUsed = true;
  clearTimeout(dymTimer);
  if (pausing) {
    timer.pause();
    dymTimer = setTimeout(() => { timer.resume(); const n = el.feedback.querySelector('.dym__note'); if (n) n.textContent = 'Fuel running again.'; }, DYM_PAUSE_MS);
  }
  lockInput(true);
  const opts = candidates.map((c, i) => `<button class="btn dym__opt" type="button" data-i="${i}"><span>${esc(c.answer)}</span></button>`).join('');
  el.feedback.innerHTML = `<div class="dym" role="group" aria-labelledby="dym-q">
    <p class="dym__q" id="dym-q">Did you mean${candidates.length > 1 ? ' one of these' : ''}?</p>
    <div class="dym__opts">${opts}</div>
    <button class="dym__none" type="button">No, I'll try something else</button>
    <p class="dym__note">${pausing ? 'Fuel paused for 3 seconds.' : 'Fuel still running.'}</p>
  </div>`;
  const first = candidates[0]?.answer;
  announce(`Did you mean ${candidates.map((c) => c.answer).join(' or ')}? ${pausing ? 'Fuel paused for 3 seconds.' : 'Fuel still running.'}`);
  el.feedback.querySelectorAll('.dym__opt').forEach((b) => b.addEventListener('click', () => {
    const pick = candidates[Number(b.dataset.i)];
    clearTimeout(dymTimer);
    el.feedback.innerHTML = '';
    timer.resume();
    lockInput(false);
    runSubmit(value, { as: pick.answer });
  }, { once: true }));
  el.feedback.querySelector('.dym__none').addEventListener('click', () => {
    clearTimeout(dymTimer);
    el.feedback.innerHTML = '';
    timer.resume();
    lockInput(false);
    el.input.value = '';
    focusInput();
  }, { once: true });
  const btn = el.feedback.querySelector('.dym__opt');
  if (btn && first) btn.focus({ preventScroll: true });
}

function roadsSoFar() {
  return run ? run.state.answers.filter((a) => a.result === 'safe').map((a) => a.road || 'side') : [];
}

/** A short beat for a secret road: the sign lifts and glints, the header gold star pops. */
function secretMoment(odds) {
  document.body.classList.add('is-secret');
  const sign = el.feedback.querySelector('.sign');
  if (sign) {
    const line = document.createElement('span');
    line.className = 'sign__tagline';
    if (odds) {
      const big = document.createElement('strong');
      big.className = 'sign__odds';
      big.textContent = `Only ${odds} drivers find this road.`;
      const est = document.createElement('small');
      est.className = 'sign__est';
      est.textContent = ' (estimated)';
      line.append(big, est);
    } else line.textContent = SECRET_TAGLINE;
    sign.appendChild(line);
  }
  setTimeout(() => document.body.classList.remove('is-secret'), reducedMotion ? 400 : 1100);
}

function onOutOfFuel() {
  if (!run || run.state.status !== 'playing') return;
  clearTimeout(dymTimer);
  const q = run.current();
  busy = true;
  lockInput(true);
  safeCall(() => run.timeout());
  el.feedback.innerHTML = `<span class="sign sign--deadend sign--fuel"><span class="sign__word">Out of fuel</span><span class="sign__note">Your tank's empty. Run over.</span></span>`;
  announce('Out of fuel. Run over.');
  sound.gridlock();
  setTimeout(() => endRun(q), reducedMotion ? 900 : 1400);
}

// A soft key click for every letter typed.
el.input.addEventListener('input', (e) => {
  if (e.inputType && e.inputType.startsWith('delete')) sound.backspace(); else sound.key();
});

el.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = el.input.value;
  if (tut) tutorialSubmit(v);
  else runSubmit(v);
});

/* ---------- Escape ---------- */
async function escapeCity() {
  const summary = run.summary();
  saveSummary(summary);
  timer.stop();
  document.body.classList.remove('is-driving');
  W((w) => w.setDim(false));
  stopHum();
  sound.escape();
  el.escapeRun.textContent = redemption ? `Run #${runNumber} redemption` : yesterday ? yesterdayName : `Run #${runNumber}`;
  el.escape.hidden = false;
  announce('You left the city. All ten safe.');
  W((w) => w.escape());
  setTimeout(() => $('escape-title').focus({ preventScroll: true }), 300);
  el.escapeGo.onclick = () => {
    el.escape.hidden = true;
    showModeResults(summary, { justPlayed: true });
    askForPlateName();
  };
}

/* ---------- Save and results ---------- */
let newSecrets = 0;
let newBest = false;
let newUnlocks = { cars: [], badges: [] };
function saveSummary(summary) {
  newUnlocks = safeCall(() => store.addUnlocks(earnedBy(summary, runCtx)), null) || { cars: [], badges: [] };
  // Secret roads count in every mode, even practice days; the daily result and streak only for today's real run.
  newSecrets = safeCall(() => store.addSecrets(summary.secrets || []), 0) || 0;
  if (endless) {
    const before = endlessBest;
    endlessBest = safeCall(() => store.saveEndlessBest(summary.safeCount), Math.max(before, summary.safeCount)) || 0;
    newBest = summary.safeCount > before;
    return;
  }
  if (redemption) { safeCall(() => store.saveRedemption(runNumber, summary)); return; }
  if (yesterday) { safeCall(() => store.saveYesterday(runNumber, summary)); return; }
  if (!canSave) return;
  safeCall(() => store.saveResult(runNumber, daily.dateKey, summary));
  chrome.refresh();
}

let pendingTaunt = null;
const SCARE_KEY = 'detour:scare';

async function endRun(caughtQuestion) {
  stopHum();
  const summary = run.summary();
  const runsBefore = playedRuns(store);
  saveSummary(summary);
  const e = summary.endedOn || {};
  pendingTaunt = redemption ? null : tauntFor({ status: summary.status, rank: e.rank, answer: e.answer && titleCase(e.answer), safeCount: summary.safeCount }, Math.floor(Math.random() * 1000));
  if (summary.status !== 'escaped') {
    const today = new Date().toISOString().slice(0, 10);
    const settings = safeCall(() => store.getSettings(), {}) || {};
    let last = null;
    try { last = localStorage.getItem(SCARE_KEY); } catch { /* ignore */ }
    if (shouldScare({ enabled: settings.scares !== false, reducedMotion, runsPlayed: runsBefore, lastScareDay: last, today, roll: Math.random() })) {
      try { localStorage.setItem(SCARE_KEY, today); } catch { /* ignore */ }
      await jumpscare({ quiet: scareQuiet, hit: scareHit });
    }
  }
  busy = false;
  if (endless) showEndlessResults(summary, { caughtQuestion });
  else showModeResults(summary, { justPlayed: true, caughtQuestion });
  askForPlateName();
}

/** After a player's first run, offer them a plate name once. They can skip and pick one later. */
function askForPlateName() {
  if (safeCall(() => store.usernameAsked(), true) || safeCall(() => store.getUsername(), null)) return;
  setTimeout(() => { if (!document.querySelector('dialog[open]')) editPlate({ first: true }); }, reducedMotion ? 1500 : 4000);
}

/** Daily and redemption both land on today's daily results; yesterday has its own. */
function showModeResults(summary, opts = {}) {
  if (yesterday) { showYesterdayResults(summary, opts); return; }
  if (redemption) {
    const d = savedDaily();
    showResults(d || summary, { justPlayed: false, redemptionSummary: summary, justRedeemed: true });
    return;
  }
  showResults(summary, opts);
}

/** New cars and shame badges from the run that just ended, shown once on the results. */
function unlocksHTML() {
  const u = newUnlocks;
  newUnlocks = { cars: [], badges: [] };
  const cars = u.cars.map((id) => CARS.find((c) => c.id === id)).filter(Boolean);
  const badges = u.badges.map((id) => BADGES.find((b) => b.id === id)).filter(Boolean);
  if (!cars.length && !badges.length) return '';
  const item = (kind, x, extra = '') => `<li class="unlock unlock--${kind}"${extra}><span class="unlock__kind">${kind === 'car' ? 'New car' : 'Hall of shame badge'}</span><strong class="unlock__name">${esc(x.name)}</strong><span class="unlock__how">${esc(x.how)}</span></li>`;
  return `<section class="r-panel r-unlocks" aria-labelledby="r-unl-h">
    <h2 class="r-h" id="r-unl-h">${redemption ? 'Unlocked on your redemption run' : 'Unlocked'}</h2>
    <ul class="unlocks">${cars.map((c) => item('car', c, ` style="--car:${c.color}"`)).join('')}${badges.map((b) => item('badge', b)).join('')}</ul>
    <button class="btn btn--quiet" type="button" data-city="${cars.length ? 'garage' : 'shame'}"><span>${cars.length ? 'Go to your garage' : 'See your hall of shame'}</span></button>
  </section>`;
}

/** The taunt for a run that just ended, shown once under the results title. */
function takeTaunt() {
  const t = pendingTaunt;
  pendingTaunt = null;
  return t ? `<p class="r-taunt">${esc(t)}</p>` : '';
}

function findQuestion(summary, fallback) {
  if (fallback) return fallback;
  const prompt = summary?.endedOn?.prompt;
  if (!prompt) return null;
  return questions.find((q) => q.prompt === prompt) || QUESTIONS.find((q) => q.prompt === prompt) || null;
}

function headline(summary, dName) {
  if (summary.status === 'escaped') return 'You left the city.';
  if (summary.status === 'outoffuel') return `Out of fuel in ${dName}.`;
  return `Gridlocked in ${dName}.`;
}

function endlessHeadline(summary) {
  const n = summary.safeCount || 0;
  const turns = `${n} safe ${n === 1 ? 'answer' : 'answers'}`;
  if (summary.status === 'cleared') return 'You cleared every question.';
  if (n === 0) return summary.status === 'outoffuel' ? 'Out of fuel on question one.' : 'Gridlocked on question one.';
  if (summary.status === 'outoffuel') return `Out of fuel after ${turns}.`;
  return `Gridlocked after ${turns}.`;
}

function normalizeSummary(raw) {
  // Saved results may be the summary itself or wrapped with metadata.
  const s = raw && raw.summary ? raw.summary : raw;
  return s || null;
}

const starTotal = (s) => (Number(s.stars) || 0) + (Number(s.goldStars) || 0);
const starsSay = (s) => {
  const n = starTotal(s);
  const g = Number(s.goldStars) || 0;
  return `${n} ${n === 1 ? 'star' : 'stars'}${g ? `, ${g} of them gold` : ''}`;
};
// Saved summaries from before roads existed have no road list: treat every safe answer as a side street.
const summaryRoads = (s) => (Array.isArray(s.roads) && s.roads.length === (s.safeCount || 0) ? s.roads : Array(s.safeCount || 0).fill('side'));

function answerRows(summary) {
  const list = Array.isArray(summary.answers) ? summary.answers : [];
  if (!list.length) return '<p class="r-sub">No answers given.</p>';
  return `<ol class="r-answers">${list.map((a, i) => {
    const prompt = a.prompt || questions[a.index ?? a.questionIndex ?? i]?.prompt || '';
    const input = a.input ?? a.text ?? a.answer ?? '';
    const result = a.result || 'safe';
    const road = ROAD_COPY[a.road] ? a.road : 'side';
    const tag = result === 'safe'
      ? `<span class="tag tag--safe tag--road-${road}"><span class="road-ico">${roadIcons[road]}</span>${ROAD_COPY[road].tag}${road === 'secret' && oddsFor(a.questionId, a.answer) ? `, est. ${oddsFor(a.questionId, a.answer)}` : ''}</span>`
      : result === 'banned'
        ? `<span class="tag tag--banned">${sized(icons.cross, 12)} Top three${a.rank ? `, #${a.rank}` : ''}</span>`
        : result === 'timeout' || result === 'outoffuel'
          ? '<span class="tag tag--fuel">Out of fuel</span>'
          : '<span class="tag tag--deadend">Crash</span>';
    return `<li>${prompt ? `<span class="q-text">${esc(prompt)}</span>` : ''}<span class="a-text">${esc(input || 'No answer')}</span>${tag}</li>`;
  }).join('')}</ol>`;
}

function caughtHTML(summary, q, { hide = false } = {}) {
  const status = summary.status;
  const endedOn = summary.endedOn || null;
  if (!q || status === 'escaped' || status === 'cleared') return '';
  const used = (q.used || []).map((u) => u.answer);
  const yourAnswer = endedOn && (endedOn.answer || endedOn.input);
  const safeSuggestions = used.filter((a) => !yourAnswer || a.toLowerCase() !== String(yourAnswer).toLowerCase()).slice(0, 4);
  const yours = status === 'gridlocked' && endedOn
    ? `<div class="r-caught__you"><p class="r-sub">You said</p><div class="sign-row">${signHTML('banned', `#${endedOn.rank || '?'} ${titleCase(endedOn.answer || endedOn.input)}`, 'Top three')}</div></div>`
    : status === 'outoffuel' ? '<div class="r-caught__you"><p class="r-sub">Your fuel ran out before a safe answer.</p></div>' : '';
  return `<section class="r-panel r-caught" aria-labelledby="r-caught-h">
    <h2 class="r-h" id="r-caught-h">${status === 'outoffuel' ? 'Where the fuel ran out' : 'What caught you'}</h2>
    <p class="r-caught__q">${esc(q.prompt)}</p>
    ${yours}
    ${hide
    ? `<p class="r-hidden-note">The answers stay hidden until you play or skip your redemption run.</p>`
    : `<p class="r-label">The top three</p>
    <div class="sign-row">${(q.top3 || []).map((t, i) => signHTML('banned', `#${i + 1} ${t.answer}`)).join('')}</div>
    ${safeSuggestions.length ? `<p class="r-label">These were safe</p><div class="sign-row">${safeSuggestions.map((a) => signHTML('safe', a)).join('')}</div>` : ''}`}
  </section>`;
}

/** "Secret roads found: X of N", counting only the pool this screen is about. */
function secretsHTML() {
  const ids = new Set(secretPool.map((q) => q.id));
  const found = (safeCall(() => store.secretsFound(), []) || []).filter((k) => ids.has(String(k).split(':')[0])).length;
  const pct = secretTotal ? Math.min(100, (found / secretTotal) * 100) : 0;
  const note = newSecrets
    ? `${newSecrets === 1 ? 'New secret road found!' : `${newSecrets} new secret roads found!`}`
    : endless ? 'Every question hides one or two. Clever answers find them.' : 'Every question hides one or two. Clever answers find them.';
  return `<section class="r-panel r-secrets" aria-labelledby="r-sec-h">
    <span class="r-secrets__ico road--secret" aria-hidden="true"><span class="road-ico">${roadIcons.secret}</span></span>
    <div class="r-secrets__body">
      <h2 class="r-h" id="r-sec-h">Secret roads found: <span class="num">${found}</span> of <span class="num">${secretTotal}</span></h2>
      <div class="r-secrets__meter" aria-hidden="true"><span style="width:${pct.toFixed(1)}%"></span></div>
      <p class="r-sub">${note}</p>
      <button class="link-btn" type="button" data-city="map">See them on your map</button>
    </div>
  </section>`;
}

const endlessLink = (id) => `<a class="btn btn--quiet" id="${id}" href="./play.html?mode=endless">${sized(icons.loop, 20)}<span>Play Endless</span></a>`;

/** "Redemption: reached The Tunnels, 3★" */
function redemptionLine(r) {
  const n = starTotal(r);
  const where = r.status === 'escaped' ? 'left the city' : `reached ${districtObj(r.district || districtFor(r.safeCount || 0)).name}`;
  return { text: `${where}, ${n}★`, say: `Redemption: ${where}, ${starsSay(r)}.` };
}

function redemptionOfferHTML() {
  return `<section class="r-panel r-redeem" id="r-redeem" aria-labelledby="r-redeem-h">
    <div class="r-redeem__lane" aria-hidden="true"></div>
    <div class="r-redeem__body">
      <h2 class="r-h" id="r-redeem-h">Bad luck. One redemption run.</h2>
      <p class="r-redeem__line">Same questions. Your old answers are blocked.</p>
      <p class="r-sub">Your first result still counts. This one's just for you.</p>
      <div class="r-redeem__acts">
        <a class="btn" id="r-redeem-go" href="./play.html?mode=redemption"><span>Take my redemption</span></a>
        <button class="link-btn" type="button" id="r-redeem-skip">Skip redemption</button>
      </div>
    </div>
  </section>`;
}

function redemptionResultHTML(r, { isNew = false } = {}) {
  const line = redemptionLine(r);
  return `<div class="r-redeemed${isNew ? ' is-new' : ''}" id="r-redeemed" tabindex="-1">
      <p class="r-redeemed__line"><span class="r-redeemed__label">Redemption:</span> <span aria-label="${esc(line.say)}">${esc(line.text)}</span></p>
      <button class="link-btn" type="button" id="r-red-share">Share redemption</button>
      <span class="r-copied" id="r-red-copied" role="status" aria-live="polite"></span>
    </div>`;
}

function showResults(rawSummary, { justPlayed = false, caughtQuestion = null, redemptionSummary = null, justRedeemed = false } = {}) {
  stopRunUI();
  document.body.classList.remove('is-gridlock');
  const summary = normalizeSummary(rawSummary) || { safeCount: 0, status: 'gridlocked', answers: [] };
  const isToday = !Number.isInteger(forcedDay);
  const offer = isToday && redemptionOpen(summary);
  const redSummary = redemptionSummary || (isToday ? redemptionRecord()?.summary : null) || null;
  const safeCount = summary.safeCount ?? 0;
  const total = summary.total ?? questions.length ?? 10;
  const dObj = summary.district ? districtObj(summary.district) : districtObj(districtFor(safeCount));
  const status = summary.status || 'gridlocked';
  const q = status === 'escaped' ? null : findQuestion(summary, caughtQuestion);
  const roads = summaryRoads(summary);
  const pct = safeCall(() => estimatePercentile(summary), 1);
  const stars = starTotal(summary);
  W((w) => w.setDim(false));
  W((w) => w.goToDistrict(districtIndex(dObj), { instant: !justPlayed }));

  const streakNow = safeCall(() => store.streak(runNumber), 0) || 0;
  el.results.innerHTML = `
    <section class="r-panel r-head" aria-labelledby="r-title">
      <p class="r-run">Run <strong class="num">#${runNumber}</strong>${justPlayed || justRedeemed ? '' : ', already driven today'}</p>
      <h1 class="r-title" id="r-title" tabindex="-1">${esc(headline(summary, dObj.name))}</h1>${takeTaunt()}
      <p class="r-rank"><span class="r-rank__stars num" aria-label="${starsSay(summary)}">${stars}★</span> · You beat <strong class="num">${pct}%</strong> of drivers <span class="r-rank__est">(estimated)</span></p>
      ${redSummary ? redemptionResultHTML(redSummary, { isNew: justRedeemed }) : ''}
      ${offer ? '<p class="r-redeem-jump"><a href="#r-redeem">Gridlocked? Your redemption run is below.</a></p>' : ''}
      ${plateBlockHTML()}
      <dl class="r-stats">
        <div class="r-stat"><dt>Reached</dt><dd>${esc(dObj.name)}</dd></div>
        <div class="r-stat"><dt>Safe answers</dt><dd class="num">${safeCount}/${total}</dd></div>
        <div class="r-stat"><dt>Stars</dt><dd class="num">${summary.stars || 0}${summary.goldStars ? `<span class="r-stat__gold"> + ${summary.goldStars} gold</span>` : ''}</dd></div>
      </dl>
      <div class="r-route">
        ${routeMapSVG({ safeCount, status, roads })}
        <div class="r-route__ends" aria-hidden="true"><span>Downtown</span><span>Open Road</span></div>
        ${roadLegendHTML(roads)}
      </div>
      <p class="r-est-note">The percentage is a guess for now. Real numbers arrive when online play launches. Ranked by how far you got, then stars.</p>
      <div class="r-actions">
        <button class="btn" type="button" id="r-share">${sized(icons.share, 20)}<span>Share your route</span></button>
        <span class="r-copied" id="r-copied" role="status" aria-live="polite"></span>
      </div>
    </section>

    ${offer ? redemptionOfferHTML() : ''}

    ${caughtHTML(summary, q, { hide: offer })}

    ${unlocksHTML()}
    ${secretsHTML()}

    <section class="r-panel" aria-labelledby="r-ans-h">
      <h2 class="r-h" id="r-ans-h">Your answers</h2>
      ${answerRows(summary)}
      ${redSummary ? `<details class="r-more"${justRedeemed ? ' open' : ''}><summary>Your redemption answers</summary>${answerRows(redSummary)}</details>` : ''}
    </section>

    <section class="r-panel r-next" aria-label="Next run">
      <div>
        <p class="r-sub">Next run in</p>
        <p class="r-next__time"><time class="num" id="r-countdown">0:00:00</time></p>
        <p class="r-done-note">One daily run. Streak: <span class="num">${streakNow}</span></p>
      </div>
      <div class="r-next__go">
        ${yesterdayLink('r-yesterday')}
        ${endlessLink('r-endless')}
        <a class="link-btn" href="./"><span>Back to the city</span></a>
      </div>
    </section>

    <div class="r-grid">
      ${compareChartHTML(DISTRICTS, { youId: dObj.id, title: 'How you compare' })}
      ${leaderboardHTML()}
    </div>

    <aside class="ad-slot" aria-label="Advertisement space, empty"><span class="ad-slot__label">Ad space</span></aside>
  `;
  show('results');
  scrollTo(0, 0);
  startCountdown($('r-countdown'), (now) => msUntilNextRun(now), () => {
    const t = $('r-countdown');
    if (t) t.textContent = 'New run ready. Refresh to play.';
  });
  $('r-share').addEventListener('click', () => share(withOdds(shareText({ runNumber, summary, streak: streakNow, percentile: pct }), summary), `Detour #${runNumber}`));
  if (redSummary) {
    $('r-red-share').addEventListener('click', () => share(withOdds(shareText({ runNumber, summary: { ...redSummary, mode: 'redemption' } }), redSummary), `Detour #${runNumber} redemption`, 'r-red-copied'));
  }
  if (offer) {
    $('r-redeem-skip').addEventListener('click', () => {
      safeCall(() => store.declineRedemption(runNumber));
      showResults(summary, { justPlayed, caughtQuestion });
      const h = $('r-caught-h');
      if (h) {
        h.setAttribute('tabindex', '-1');
        h.closest('section').scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
        h.focus({ preventScroll: true });
      }
      announce('Redemption skipped. Here are the answers you missed.');
    });
  }
  const say = `${headline(summary, dObj.name)} ${starsSay(summary)}. You beat ${pct}% of drivers, estimated.`;
  if (justRedeemed && redSummary) {
    $('r-redeemed').focus({ preventScroll: true });
    announce(`${redemptionLine(redSummary).say} Your daily result stays: ${say}`);
  } else {
    $('r-title').focus({ preventScroll: true });
    announce(`${say}${offer ? ' One redemption run is available.' : ''}`);
  }
}

function showYesterdayResults(rawSummary, { justPlayed = false, caughtQuestion = null } = {}) {
  stopRunUI();
  document.body.classList.remove('is-gridlock');
  const summary = normalizeSummary(rawSummary) || { safeCount: 0, status: 'gridlocked', answers: [] };
  const safeCount = summary.safeCount ?? 0;
  const total = summary.total ?? questions.length ?? 10;
  const dObj = summary.district ? districtObj(summary.district) : districtObj(districtFor(safeCount));
  const status = summary.status || 'gridlocked';
  const q = status === 'escaped' ? null : findQuestion(summary, caughtQuestion);
  const roads = summaryRoads(summary);
  const stars = starTotal(summary);
  W((w) => w.setDim(false));
  W((w) => w.goToDistrict(districtIndex(dObj), { instant: !justPlayed }));
  const shareTitle = warmUp ? 'Detour warm-up run' : `Detour #${runNumber - 1}, played a day late`;
  el.results.innerHTML = `
    <section class="r-panel r-head" aria-labelledby="r-title">
      <p class="r-run">${warmUp ? 'Warm-up run' : `Yesterday's run, <strong class="num">#${runNumber - 1}</strong>, played a day late`}${justPlayed ? '' : '. Already driven today'}</p>
      <h1 class="r-title" id="r-title" tabindex="-1">${esc(headline(summary, dObj.name))}</h1>${takeTaunt()}
      <p class="r-rank"><span class="r-rank__stars num" aria-label="${starsSay(summary)}">${stars}★</span> · ${safeCount} of ${total} safe</p>
      <div class="r-route">
        ${routeMapSVG({ safeCount, status, roads })}
        <div class="r-route__ends" aria-hidden="true"><span>Downtown</span><span>Open Road</span></div>
        ${roadLegendHTML(roads)}
      </div>
      <div class="r-actions">
        <button class="btn btn--quiet" type="button" id="r-share">${sized(icons.share, 20)}<span>Share</span></button>
        <span class="r-copied" id="r-copied" role="status" aria-live="polite"></span>
      </div>
      <p class="r-est-note">${warmUp ? 'The warm-up' : "Yesterday's run"} doesn't count for your streak or today's result. One go a day.</p>
    </section>

    ${caughtHTML(summary, q)}

    ${unlocksHTML()}
    ${secretsHTML()}

    <section class="r-panel" aria-labelledby="r-ans-h">
      <h2 class="r-h" id="r-ans-h">Your answers</h2>
      ${answerRows(summary)}
    </section>

    <section class="r-panel r-next" aria-label="Today's run">
      <p class="r-done-note">${todayPlayed() ? `Run #${runNumber} is done for today. Next one at midnight.` : `Run #${runNumber} is waiting. That's the one that counts.`}</p>
      <div class="r-next__go">
        <a class="btn${todayPlayed() ? ' btn--quiet' : ''}" href="./play.html"><span>${todayPlayed() ? 'See today\'s result' : `Play run #${runNumber}`}</span></a>
        ${endlessLink('r-endless')}
        <a class="link-btn" href="./"><span>Back to the city</span></a>
      </div>
    </section>
  `;
  show('results');
  scrollTo(0, 0);
  $('r-share').addEventListener('click', () => {
    const text = shareText({ runNumber: runNumber - 1, summary: { ...summary, mode: 'yesterday' } }).replace(/^[^\n]*/, shareTitle);
    share(withOdds(text, summary), shareTitle);
  });
  $('r-title').focus({ preventScroll: true });
  announce(`${yesterdayName}. ${headline(summary, dObj.name)} ${starsSay(summary)}.`);
}

function showEndlessResults(summary, { caughtQuestion = null } = {}) {
  stopRunUI();
  document.body.classList.remove('is-gridlock');
  const roads = summaryRoads(summary);
  const q = findQuestion(summary, caughtQuestion);
  const stars = starTotal(summary);
  W((w) => w.setDim(false));
  el.results.innerHTML = `
    <section class="r-panel r-head" aria-labelledby="r-title">
      <p class="r-run">Endless drive${newBest ? ' <span class="r-best-badge">New best</span>' : ''}</p>
      <h1 class="r-title" id="r-title" tabindex="-1">${esc(endlessHeadline(summary))}</h1>${takeTaunt()}
      <p class="r-rank"><span class="r-rank__stars num" aria-label="${starsSay(summary)}">${stars}★</span> · Your best: <strong class="num">${endlessBest}</strong> safe in a row</p>
      ${plateBlockHTML()}
      <dl class="r-stats">
        <div class="r-stat"><dt>Safe in a row</dt><dd class="num">${summary.safeCount}</dd></div>
        <div class="r-stat"><dt>Stars</dt><dd class="num">${summary.stars || 0}${summary.goldStars ? `<span class="r-stat__gold"> + ${summary.goldStars} gold</span>` : ''}</dd></div>
        <div class="r-stat"><dt>Best</dt><dd class="num">${endlessBest}</dd></div>
      </dl>
      <div class="r-route">
        ${roadStripHTML(roads, summary.status)}
        ${roadLegendHTML(roads)}
      </div>
      <div class="r-actions">
        <button class="btn" type="button" id="r-again"><span>Drive again</span></button>
        <button class="btn btn--quiet" type="button" id="r-share">${sized(icons.share, 20)}<span>Share</span></button>
        <span class="r-copied" id="r-copied" role="status" aria-live="polite"></span>
      </div>
      <p class="r-est-note">Endless doesn't count for your streak or today's run.</p>
    </section>

    ${caughtHTML(summary, q)}

    ${unlocksHTML()}
    ${secretsHTML()}

    <section class="r-panel" aria-labelledby="r-ans-h">
      <h2 class="r-h" id="r-ans-h">Your answers</h2>
      ${answerRows(summary)}
    </section>

    <section class="r-panel r-next" aria-label="Today's run">
      <p class="r-done-note">${todayPlayed() ? `Run #${runNumber} is done for today. Next one at midnight.` : `Run #${runNumber} is waiting. That's the one that counts.`}</p>
      <div class="r-next__go">
        ${todayPlayed() ? '' : `<a class="btn btn--quiet" href="./play.html"><span>Play run #${runNumber}</span></a>`}
        <a class="link-btn" href="./"><span>Back to the city</span></a>
      </div>
    </section>
  `;
  show('results');
  scrollTo(0, 0);
  $('r-again').addEventListener('click', () => beginRun());
  $('r-share').addEventListener('click', () => share(withOdds(shareText({ summary }), summary), 'Detour Endless'));
  $('r-title').focus({ preventScroll: true });
  announce(`${endlessHeadline(summary)} ${starsSay(summary)}. Best ${endlessBest}.`);
}

function todayPlayed() {
  return !!safeCall(() => store.getResult(runNumber), null);
}

/** Adds the rarest secret road found to share text, e.g. "⭐ Found a 1 in 210 secret road". */
function withOdds(text, summary) {
  const found = (summary?.answers || []).filter((a) => a.road === 'secret');
  let best = 0;
  for (const a of found) {
    const q = byId.get(a.questionId);
    const n = q ? safeCall(() => secretOdds(q, a.answer), 0) : 0;
    if (n > best) best = n;
  }
  return best && text ? `${text}\n⭐ Found a secret road (est. ${formatOdds(best)})` : text;
}

/** The player's plate, from what this browser remembers. */
function currentPlate() {
  const info = safeCall(() => store.plateInfo(), {}) || {};
  return plateFor({ username: safeCall(() => store.getUsername(), null), ...info });
}

/** The plate block on the results: the plate, and a button to pick or change the name. */
function plateBlockHTML() {
  const plate = currentPlate();
  return `<div class="r-plate">
    ${plateHTML(plate, { big: true })}
    <button class="link-btn" type="button" data-plate-edit>${plate.name ? 'Change plate name' : 'Pick your plate name'}</button>
  </div>`;
}

async function editPlate({ first = false } = {}) {
  const name = await openNameSheet(store, { current: safeCall(() => store.getUsername(), '') || '', first });
  const block = el.results.querySelector('.r-plate');
  if (block) block.outerHTML = plateBlockHTML();
  if (name) announce(`Plate saved: ${name}.`);
}
el.results.addEventListener('click', (e) => {
  if (e.target.closest('[data-plate-edit]')) editPlate();
});

async function share(text, fallbackText, msgId = 'r-copied') {
  text = text || fallbackText;
  const plateLine = plateShareLine(currentPlate());
  if (plateLine && text) text = `${text}\n${plateLine}`;
  const msg = $(msgId);
  const url = new URL('./', location.href).href;
  try {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      await navigator.share({ text: `${text}\n${url}` });
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  try {
    await navigator.clipboard.writeText(`${text}\n${url}`);
    msg.textContent = 'Copied! Send it to your friends.';
  } catch {
    msg.textContent = "Couldn't copy. Select the text below.";
    let pre = document.getElementById('r-share-text');
    if (!pre) {
      pre = document.createElement('pre');
      pre.id = 'r-share-text';
      pre.style.whiteSpace = 'pre-wrap';
      (msg.closest('.r-actions') || msg.parentElement).after(pre);
    }
    pre.textContent = `${text}\n${url}`;
  }
  msg.classList.add('is-on');
  setTimeout(() => msg.classList.remove('is-on'), 2600);
}

/* ---------- Boot ---------- */
function boot() {
  if (redemption) {
    // Only after today's daily run was caught, once, and never once skipped.
    const d = savedDaily();
    const used = redemptionRecord()?.summary;
    if (!d || (!used && !redemptionOpen(d))) { location.replace('./play.html'); return; }
    if (used) { showResults(d, { justPlayed: false }); return; }
    blocked = safeCall(() => blockedFromSummary(d), {}) || {};
    showStart();
    return;
  }
  if (yesterday) {
    const done = replay ? null : yesterdayRecord();
    if (done) { showYesterdayResults(done.summary || done, { justPlayed: false }); return; }
    showStart();
    return;
  }
  // Endless has no daily lock.
  const saved = replay || endless ? null : (canSave ? safeCall(() => store.getResult(runNumber), null) : null);
  if (saved) { showResults(saved, { justPlayed: false }); return; }
  const seen = safeCall(() => store.tutorialSeen(), false);
  if (!seen) startTutorial();
  else showStart();
}

// Your car's light colour in the city (cars are earned in "Your city").
function applyCar(id) {
  const car = id || (safeCall(() => store.getUnlocks(), null) || {}).car || 'light';
  worldReady.then((w) => { if (w && typeof w.setHeadColor === 'function') w.setHeadColor(carColor(car)); });
}
applyCar();
addEventListener('detour:car', (e) => applyCar(e.detail));

worldReady.finally(() => {});
const firstVisit = isBrandNew();
boot();

// Brand-new visitors see the tour first, over the home page's city. Its Skip button comes straight back here.
if (firstVisit) location.replace('./index.html?tour=1&from=play');

// Pause the clock-hungry world when the tab is hidden.
document.addEventListener('visibilitychange', () => W((w) => w.setPaused(document.hidden)));

function memoryStore() {
  let settings = { sound: false, colorblind: false };
  let seen = false;
  const results = {};
  return {
    getProfile: () => ({ results }), getResult: (n) => results[n] || null, streak: () => 0, bestDistrict: () => null,
    tutorialSeen: () => seen, markTutorialSeen() { seen = true; },
    saveResult(n, dateKey, summary) { results[n] = summary; },
    addSecrets: () => 0, secretsFound: () => [], endlessBest: () => 0, saveEndlessBest: (n) => n,
    getRedemption: () => null, saveRedemption() {}, declineRedemption() {}, getYesterday: () => null, saveYesterday() {},
    getSettings: () => settings, setSettings: (p) => { settings = { ...settings, ...p }; },
  };
}
