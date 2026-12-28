// Play controller: tutorial, every kind of run, results, already-played.
// The server asks the questions and judges the answers (js/net.js); this page draws them.
import { CATALOG } from './data/catalog.js';
import { SITE } from './site.js';
import { startRun, askQuestion, sendAnswer, timeUp, revealAnswers, getState, showPlate, sendThought } from './net.js';
import { msUntilNextRun, dateKey } from './game/daily.js';
import { formatOdds } from './game/odds.js';
import { DISTRICTS, districtFor, ENDLESS_DISTRICT, BEYOND, beyondFor } from './game/districts.js';
import { classifyAnswer } from './game/match.js';
import { normalize, singular } from './game/normalize.js';
import { createStore } from './game/storage.js';
import { shareText } from './game/share.js';
import { estimatePercentile } from './game/percentile.js';
import { mountChrome, safeCall, esc, playedRuns } from './ui/chrome.js';
import { createFallbackWorld } from './ui/fallback.js';
import { prefersReducedMotion, wait } from './ui/motion.js';
import { announce } from './ui/announce.js';
import { sound, bonk, startHum, stopHum, scareQuiet, scareHit } from './ui/sound.js';
import { splitRoads, climb, crashFx, jumpscare } from './ui/reveal.js';
import { endReason, shouldScare } from './game/taunts.js';
import { startCountdown } from './ui/countdown.js';
import { routeMapSVG, roadLegendHTML, roadStripHTML } from './ui/route.js';
import { mountScores } from './ui/scores.js';
import { icons, roadIcons, ROAD_COPY, sized } from './ui/icons.js';
import { isBrandNew } from './ui/intro.js';
import { plateFor, plateShareLine } from './game/plate.js';
import { plateHTML, openNameSheet } from './ui/plate.js';
import { carColor } from './ui/city.js';
import { modeById, modeState, signFor } from './game/modes.js';
import { earnedBy, CARS, BADGES } from './game/unlocks.js';
import { setupAds, mountResultsAd, gameBreak } from './ui/ads.js';
import { mountLegal } from './ui/legal.js';
import { loadDrive } from './ui/drive.js';
import { GAME_IDS, createGame, gameShare, memory } from './ui/games.js';

const reducedMotion = prefersReducedMotion();
const params = new URLSearchParams(location.search);
const MODES = ['endless', 'redemption', 'yesterday', 'past', 'beyond', ...GAME_IDS];
const MODE = MODES.includes(params.get('mode')) ? params.get('mode') : 'daily';
const endless = MODE === 'endless';
const redemption = MODE === 'redemption';
const beyond = MODE === 'beyond';
/** A run from an earlier day: yesterday's (free) or an older one. Neither counts. */
/** One of the six game modes, or null. Set up once the page's helpers exist. */
let game = null;
const isGame = GAME_IDS.includes(MODE);
const past = MODE === 'yesterday' || MODE === 'past';
const store = safeCall(() => createStore(), null) || memoryStore();

/* ---------- What the server says about today ---------- */
let state = null;
let runNumber = 1;
/** The run number this page plays when it isn't today's: an earlier day, or a Beyond the City set. */
let playNumber = Number.parseInt(params.get('run'), 10);
let warmUp = false;
const TOTAL = 10;
const districtOf = endless || ['exit', 'same', 'mirror'].includes(MODE) ? ENDLESS_DISTRICT : beyond ? beyondFor : districtFor;
const AREAS = beyond ? BEYOND : DISTRICTS;
const ENDLESS_KINDS = {
  normal: { name: 'Normal', line: '15 seconds a question at first, then less.' },
  calm: { name: 'No timer', line: 'Take as long as you like.' },
  rush: { name: 'Rush Hour', line: 'The top 5 answers are banned and you get less time.' },
};
let kind = ENDLESS_KINDS[params.get('kind')] ? params.get('kind') : 'normal';
const secretTotal = CATALOG.reduce((n, q) => n + q.roads, 0);
const pastName = () => (warmUp ? 'Warm-up' : playNumber === runNumber - 1 ? "Yesterday's game" : `Game #${playNumber}`);
const modeTitle = () => (isGame ? game.title : endless ? 'Endless' : redemption ? 'Extra try' : beyond ? `Beyond the City #${playNumber}` : past ? pastName() : "Today's game");

let chrome = { refresh() {} };

const savedDaily = () => state?.daily?.summary || null;
const redemptionOpen = () => !!state?.redemption?.open;

/* The page wears its game's sign colours. */
{ const t = signFor(MODE, params.get('kind')); document.documentElement.style.setProperty('--th', t.sign); document.documentElement.style.setProperty('--th-ink', t.ink); }

/* ---------- Elements ---------- */
const $ = (id) => document.getElementById(id);
const screens = {
  loading: $('screen-loading'),
  start: $('screen-start'),
  question: $('screen-question'),
  results: $('screen-results'),
  trouble: $('screen-trouble'),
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
/** The 3D road. Without it, the questions are played on a plain screen. */
let drive = null;
const worldReady = (async () => {
  {
    drive = await loadDrive(MODE, $('world'), {
      reduced: reducedMotion, store, sound, scares: () => !reducedMotion && (safeCall(() => store.getSettings(), {}) || {}).scares !== false,
      scare: { quiet: scareQuiet, hit: scareHit }, sign: signFor(MODE, params.get('kind')),
    });
    if (drive) { drive.attach(el); return drive.stage; }
  }
  $('world').hidden = true;
  return createFallbackWorld($('world').parentElement, { mode: beyond ? 'beyond' : 'game', reducedMotion });
})().then((w) => {
  world = w;
  safeCall(() => w.goToDistrict(0, { instant: true }));
  if (drive && !screens.start.hidden) { drive.showing('start'); drive.idle(); }
  return w;
});
const W = (fn) => { if (world) { try { return fn(world); } catch (e) { console.warn('[detour] world call failed', e); } } return undefined; };

function show(name) {
  Object.entries(screens).forEach(([k, s]) => { s.hidden = k !== name; });
  document.body.classList.toggle('is-driving', name === 'question');
  W((w) => w.setDim(name === 'question'));
  drive?.showing(name);
}

/* ---------- Helpers ---------- */
const districtId = (d) => (d && typeof d === 'object' ? d.id : d);
const districtIndex = (d) => Math.max(0, AREAS.findIndex((x) => x.id === districtId(d)));
const districtObj = (d) => AREAS[districtIndex(d)] || AREAS[0];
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

const SECRET_TAGLINE = 'Hardly anyone says this one.';
function renderProgress(safeCount, index, roads = []) {
  // Endless loops Downtown to The Pass every ten safe answers; show the current loop.
  const base = districtOf === ENDLESS_DISTRICT ? Math.floor(safeCount / 10) * 10 : 0;
  const ticks = [];
  const count = MODE === 'flat' && run?.total ? run.total : 10;
  el.progress.style.setProperty('--ticks', count);
  for (let i = 0; i < count; i++) {
    const boundary = AREAS.some((d) => d.minSafe === i && i > 0);
    const n = base + i;
    const road = roads[n];
    const cls = n < safeCount ? `is-safe${road === 'secret' ? ' is-secret' : road === 'close' ? ' is-star' : ''}` : (index >= 0 && n === safeCount) ? 'is-now' : '';
    ticks.push(`<span class="progress__tick ${cls}${boundary ? ' is-gap' : ''}"></span>`);
  }
  el.progress.innerHTML = `<div class="progress__inner"><div class="progress__ticks">${ticks.join('')}</div></div>`;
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
  const n = drive ? `${s.index + 1} of ${s.total || TOTAL}` : `Question ${s.index + 1} of ${s.total || TOTAL}`;
  if (game) return game.count ? game.count(s) : n;
  if (redemption) return `<span class="q__mode">Extra try</span> ${n}`;
  if (beyond) return `<span class="q__mode">Beyond the City</span> ${n}`;
  if (past) return `<span class="q__mode">${warmUp ? 'Warm-up' : playNumber === runNumber - 1 ? 'Yesterday' : `Game #${playNumber}`}</span> ${n}`;
  if (!endless) return n;
  const best = Math.max(endlessBest, s.safeCount);
  return `In a row: <strong class="num">${s.safeCount}</strong> <span class="q__best">Best: <span class="num">${best}</span></span>`;
}
const readBest = () => (endless ? (safeCall(() => store.endlessBest(kind), 0) || 0) : 0);
let endlessBest = readBest();

function setPrompt(text) {
  el.prompt.textContent = text;
  el.prompt.classList.remove('is-entering');
  void el.prompt.offsetWidth;
  if (!reducedMotion) el.prompt.classList.add('is-entering');
}

function lockInput(locked) {
  // Disabling the box shuts a phone's keyboard, and it can't be opened again without a tap. On the road it just steps aside.
  if (drive) { document.body.classList.toggle('is-rolling', locked); return; }
  el.input.disabled = locked;
  el.go.disabled = locked;
}

/** Empties the box, and the word on the road with it. */
function clearBox() { el.input.value = ''; drive?.clear(); }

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
  if (drive) { drive.crash(); return; }
  crashFx(el.feedback, { reduced: reducedMotion });
  el.well.classList.remove('is-crash', 'is-shake');
  void el.well.offsetWidth;
  if (!reducedMotion) el.well.classList.add('is-crash');
  bonk();
  W((w) => (w.crash ? w.crash() : w.deadEnd()));
}

/**
 * The reveal before the result: the climb when it's close (close calls, second place and below), split roads otherwise.
 * Both hide the result until the last beat.
 */
async function revealAnswer(res, value, cut) {
  const word = titleCase(res.answer || value);
  const { top, rank, rows } = res.reveal;
  try {
    if (rank && rank !== 1) {
      await climb(el.feedback, { word, rows, finalRank: rank, cut, reduced: reducedMotion, onTick: (k) => sound.climbTick(k) });
    } else {
      await splitRoads(el.feedback, { word, top3: top.slice(0, 3), caughtRank: res.result === 'banned' ? res.rank : null, kind: res.road, reduced: reducedMotion, onThud: (last) => sound.thud(last) });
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
  announce(small === 'Entering' ? `Entering ${name}` : `Back to ${name}`);
  await wait(reducedMotion ? 700 : 1300);
  el.moment.hidden = true;
  el.moment.classList.remove('is-on');
  document.body.classList.remove('is-moment');
}

/* ---------- Timer ---------- */
const timer = {
  raf: 0, end: 0, total: 0, onEnd: null, lastSec: -1,
  /** `left` (ms) is less than the full time when a run is picked up again. */
  start(seconds, onEnd, left = seconds * 1000, onTick = null) {
    this.stop();
    this.total = seconds * 1000;
    this.end = performance.now() + left;
    this.onEnd = onEnd;
    this.onTick = onTick;
    this.lastSec = -1;
    el.gauge.classList.remove('is-low', 'is-practice');
    el.gauge.setAttribute('aria-label', `Timer, ${seconds} seconds`);
    const loop = (t) => {
      if (this.paused) return;
      const left = Math.max(0, this.end - t);
      el.fill.style.transform = `scaleX(${(left / this.total).toFixed(4)})`;
      this.onTick?.(left, this.total);
      const sec = Math.ceil(left / 1000);
      if (sec !== this.lastSec) {
        this.lastSec = sec;
        el.secs.textContent = sec;
        const low = sec <= 5 && left > 0;
        el.gauge.classList.toggle('is-low', low);
        if (low) sound.heartbeat(sec <= 3);
        if (sec === 5) announce('5 seconds left');
      }
      if (left <= 0) { this.raf = 0; const cb = this.onEnd; this.onEnd = null; cb && cb(); return; }
      this.raf = requestAnimationFrame(loop);
    };
    this.loop = loop;
    this.paused = false;
    this.raf = requestAnimationFrame(loop);
  },
  /** Take time off the clock. */
  cut(ms) { this.end -= ms; if (this.paused) this.left = Math.max(0, this.left - ms); },
  /** Freeze the clock while the player answers "Did you mean…?". */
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
  { want: 'safe', text: 'This is practice. The 3 most popular answers are banned, so give a different one. Type <strong>orange</strong>.' },
  { want: 'banned', text: 'Safe. It was just outside the top 3, so you get a star. Now type <strong>red</strong>.',
    other: 'Safe. Now type <strong>red</strong>.' },
  { want: 'deadend', text: 'Red is a top 3 answer. In a real game, you\'d be out. Now type <strong>plaid</strong>.' },
];

let tut = null;

async function startTutorial() {
  if (drive) focusInput(); else await worldReady;
  stopRunUI();
  tut = { step: 0, busy: false };
  show('question');
  if (drive) { drive.begin(0); drive.question(PRACTICE.prompt, 0); drive.write(true); }
  el.district.textContent = 'Practice';
  el.count.textContent = '';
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
  if (tut.busy) return;
  const res = classifyAnswer(value, PRACTICE);
  const want = TUT_STEPS[tut.step]?.want;
  if (res.result === 'empty') { shake(); focusInput(); return; }
  if (drive && (res.result === 'safe' || res.result === 'banned')) { await tutorialDrive(res); if (!tut) return; }
  else if (res.result === 'safe') {
    const road = res.road || 'side';
    el.feedback.innerHTML = safeSignHTML(res.answer, road);
    announce(`Safe. ${res.answer}. ${ROAD_COPY[road].say}`);
    if (road === 'close') { sound.star(1); renderStars(starState.stars + 1, 0, { bump: 'star' }); } else if (road === 'secret') sound.secret(); else sound.safe(1);
    W((w) => w.takeSideStreet(road));
  } else if (res.result === 'banned') {
    el.feedback.innerHTML = signHTML('banned', `#${res.rank} ${res.answer}`, 'That\'s a top 3 answer.');
    announce(`${res.answer} is the number ${res.rank} answer.`);
    sound.gridlock();
    flash();
  } else {
    el.feedback.innerHTML = signHTML('deadend', 'Not on our list', 'Try another answer.');
    announce('Not on our list. Try another answer.');
    crash();
  }
  clearBox();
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
  if (drive) { drive.write(false); el.form.hidden = true; } else lockInput(true);
  el.skip.hidden = true;
  el.callout.classList.add('is-final');
  el.calloutText.innerHTML = endless
    ? 'Plaid isn\'t on our list, so you just try again. In Endless, the questions keep coming until you\'re out.'
    : 'Plaid isn\'t on our list, so you just try again. A real game is 10 questions, with a timer on each.';
  const btn = document.createElement('button');
  btn.className = 'btn btn--block';
  btn.type = 'button';
  btn.innerHTML = '<span>Start</span>';
  btn.addEventListener('click', () => { finishTutorial(); beginRun(); });
  el.callout.appendChild(btn);
  btn.focus();
}

/** Practice happens on the road too: a safe answer gets you through the traffic, a top 3 answer doesn't. */
async function tutorialDrive(res) {
  const road = res.road || 'side'; const safe = res.result === 'safe';
  tut.busy = true;
  lockInput(true);
  await drive.answer({ ...res, road }, () => {
    const sign = slam(titleCase(res.answer), safe ? SLAM_NOTE[road] : `The number ${res.rank} answer`, safe ? 'safe' : 'bad', road === 'close' ? icons.star : '');
    setTimeout(() => sign.remove(), safe ? 1700 : 3800);
    if (!safe) { announce(`${res.answer} is the number ${res.rank} answer.`); return; }
    announce(`Safe. ${res.answer}. ${ROAD_COPY[road].say}`);
    if (road === 'close') { sound.star(1); renderStars(starState.stars + 1, 0, { bump: 'star' }); } else if (road === 'secret') sound.secret(); else sound.safe(1);
  });
  if (!tut) return;
  tut.busy = false;
  lockInput(false);
  if (!safe) drive.begin(0);
  drive.question(PRACTICE.prompt, 0);
  el.input.value = '';
  drive.write(true);
}

function finishTutorial() {
  safeCall(() => store.markTutorialSeen());
  tut = null;
  el.callout.hidden = true;
  el.callout.querySelectorAll('.btn').forEach((b) => b.remove());
  el.form.hidden = false;
}

el.skip.addEventListener('click', () => { finishTutorial(); showStart(); });

/* ======================================================================
   The run
   ====================================================================== */
/** The run as the server last described it. */
let run = null;
let busy = false;
/** An answer is on its way to the server. If the time runs out meanwhile, the answer still gets its hearing. */
let sending = false;
let ranDry = false;

function stopRunUI() {
  timer.stop();
  document.body.classList.remove('is-gridlock', 'is-flash');
  W((w) => w.reset && w.reset());
}

/** Something went wrong with the connection: say so, and offer the one useful button. */
function showTrouble(err, retry, label = 'Try again') {
  timer.stop();
  stopHum();
  lockInput(true);
  show('trouble');
  $('trouble-text').textContent = err?.message || "Can't connect. Check your internet and try again.";
  const btn = $('trouble-go');
  btn.querySelector('span').textContent = label;
  btn.onclick = retry;
  btn.focus({ preventScroll: true });
  announce($('trouble-text').textContent);
}

/** Three kinds of Endless. Rush Hour is for supporters. */
function kindPickerHTML() {
  return `<fieldset class="kinds"><legend class="sr-only">Kind of game</legend>${Object.entries(ENDLESS_KINDS).map(([id, k]) => {
    const locked = id === 'rush' && !state.supporter;
    return `<label class="kind${locked ? ' is-locked' : ''}"><input type="radio" name="kind" value="${id}"${kind === id ? ' checked' : ''}${locked ? ' disabled' : ''}>
      <span class="kind__name">${k.name}</span><span class="kind__line">${locked ? `${k.line} <a href="/supporter">For supporters</a>.` : k.line}</span></label>`;
  }).join('')}</fieldset>`;
}
const endlessDate = () => (endlessBest ? `Your best: ${endlessBest} in a row` : '');

function showStart({ resume = false } = {}) {
  show('start');
  const go = $('start-go').querySelector('span');
  $('start-kinds').innerHTML = '';
  $('start-lose').textContent = '';
  if (game) {
    $('start-title').textContent = game.title;
    $('start-line').textContent = game.line;
    $('start-lose').textContent = game.lose || '';
    go.textContent = 'Start';
    $('start-date').textContent = game.startNote(state, memory.best(MODE));
    $('start-practice').hidden = true;
  } else if (endless) {
    $('start-title').textContent = 'Endless';
    $('start-line').textContent = 'The questions keep coming until you say one of the 3 most popular answers or run out of time.';
    go.textContent = 'Start';
    $('start-date').textContent = endlessDate();
    $('start-kinds').innerHTML = kindPickerHTML();
    $('start-kinds').querySelectorAll('input').forEach((i) => i.addEventListener('change', () => {
      kind = i.value; endlessBest = readBest(); $('start-date').textContent = endlessDate();
    }));
  } else if (redemption) {
    const n = state.redemption.left;
    $('start-title').textContent = 'Extra try';
    $('start-line').textContent = "The same 10 questions again. You can't reuse your old answers.";
    go.textContent = 'Start';
    $('start-date').textContent = `${n > 1 ? `${n} tries left` : 'One try'}. Today's score won't change.`;
    $('start-practice').hidden = true;
  } else if (beyond) {
    const set = state.beyond.find((b) => b.run === playNumber);
    const left = set.limit - set.tries;
    $('start-title').textContent = 'Beyond the City';
    $('start-line').textContent = "10 harder questions. Say one of the 3 most popular answers, or run out of time, and you lose.";
    go.textContent = set.tries ? 'Try again' : 'Start';
    $('start-date').textContent = `Set #${playNumber}. ${left === 1 ? 'Last try' : `${left} tries left`}.${set.tries ? " You can't reuse your old answers." : ''}`;
    $('start-practice').hidden = true;
  } else if (past) {
    $('start-title').textContent = pastName();
    $('start-line').textContent = "10 questions. Say one of the 3 most popular answers, or run out of time, and you lose.";
    go.textContent = 'Start';
    $('start-date').textContent = "One try. It doesn't count for your streak.";
  } else {
    $('start-title').textContent = `Game #${runNumber}`;
    go.textContent = 'Start';
    $('start-date').textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  }
  if (resume) {
    go.textContent = 'Carry on';
    $('start-date').textContent = "You're part way through. The timer starts when you press the button.";
    $('start-practice').hidden = true;
  }
  $('start-go').focus({ preventScroll: true });
  drive?.idle();
}

$('start-go').addEventListener('click', () => beginRun());
$('start-practice').addEventListener('click', startTutorial);

// Counted during a run for the hall of shame.
let crashesThisQuestion = 0;
/** "Did you mean…?" pauses the clock once per question, for a few seconds only. The server keeps count. */
const DYM_PAUSE_MS = 3000;
let dymTimer = 0;
let runCtx = { maxCrashes: 0, blockedTries: 0 };

/** The server's name for this page's kind of run. */
function runRequest() {
  if (isGame) return { mode: MODE };
  if (endless) return { mode: 'endless', variant: kind };
  if (past) return { mode: 'past', run: playNumber };
  if (beyond) return { mode: 'beyond', run: playNumber };
  return { mode: MODE };
}

let starting = false;
async function beginRun() {
  if (starting) return;
  starting = true;
  $('start-go').disabled = true;
  {
    // Phones only open the keyboard during the tap itself, so the box is focused before anything loads.
    if (drive && !game?.tapped) { setPrompt(''); el.count.textContent = ''; el.district.textContent = game ? game.title : modeTitle(); el.feedback.innerHTML = ''; el.input.value = ''; show('question'); lockInput(false); focusInput(); }
    await worldReady;
  }
  stopRunUI();
  runCtx = { maxCrashes: 0, blockedTries: 0 };
  newSecrets = 0;
  newBest = false;
  try {
    run = (await startRun(runRequest())).run;
  } catch (e) {
    if (e.code === 'supporters_only' || e.code === 'not_out') { location.href = isGame ? `/roads#${MODE}` : '/supporter'; return; }
    showTrouble(e, () => beginRun());
    return;
  } finally {
    starting = false;
    $('start-go').disabled = false;
  }
  if (run.summary) { if (game) showGameResults(run); else await reload(); return; } // already finished, perhaps in another tab
  renderStars(game ? game.stars(run) : run.stars, run.goldStars);
  busy = false;
  el.callout.hidden = true;
  W((w) => w.goToDistrict(districtIndex(districtOf(run.safeCount)), { instant: true }));
  drive?.begin(run.index, run);
  await nextQuestion();
}

/** Fetches the question on screen. The server's clock starts as it answers. */
async function nextQuestion() {
  let data;
  try { data = await askQuestion(run.id); } catch (e) { showTrouble(e, () => nextQuestion()); return; }
  run = data.run;
  if (run.summary) { finishRun(run); return; } // time ran out while the player was away
  show('question');
  if (data.offer || data.trapFor) {
    el.district.textContent = drive && game ? game.title : districtObj(districtOf(run.safeCount)).name;
    el.count.innerHTML = hudCount(run);
    renderProgress(run.safeCount, run.index, run.roads);
    el.feedback.innerHTML = '';
    el.input.value = '';
    clock(false);
    if (drive) { lockInput(false); drive.write(false); }
    if (data.offer) game.offer(run); else game.trapFor(data.trapFor, run);
    return;
  }
  const { prompt, limit, left } = data.question;
  crashesThisQuestion = 0;
  ranDry = false;
  const area = districtObj(districtOf(run.safeCount));
  el.district.textContent = drive && game ? game.title : area.name;
  safeCall(() => startHum(area.id));
  el.count.innerHTML = hudCount(run);
  setPrompt(prompt);
  el.feedback.innerHTML = '';
  el.input.value = '';
  lockInput(false);
  renderProgress(run.safeCount, run.index, run.roads);
  if (drive && !game) drive.question(prompt, run.index);
  drive?.write(!game?.tapped);
  if (game) {
    typing(!game.tapped);
    clock(limit !== null);
    game.question(data.question, run);
  }
  if (!game?.tapped) focusInput();
  if (!game?.tapped) announce(`${endless ? `${run.safeCount} in a row.` : `Question ${run.index + 1}.`} ${prompt}. ${limit === null ? 'No timer.' : `${limit} seconds.`}`);
  if (limit === null) timer.practice(); else timer.start(game?.full ? game.full(data.question) : limit, onOutOfFuel, left, game?.tick);
}

/** Time ran out while an answer was being checked, and the answer didn't end the question. */
function dryNow() {
  if (!ranDry) return false;
  onOutOfFuel();
  return true;
}

async function runSubmit(value, as) {
  if (busy || sending || !run || run.status !== 'playing') return;
  if (!normalize(value)) { shake(); focusInput(); return; }
  sending = true;
  ranDry = false;
  el.go.disabled = true;
  game?.pressed?.();
  sound.submit();
  let res;
  try {
    res = await sendAnswer(run.id, { input: value, index: run.index, ...(as ? { as } : {}) });
  } catch (e) {
    sending = false;
    // Moved on: this answer landed, or another tab did. Pick up wherever the run is now.
    if (e.code === 'run_moved_on') { nextQuestion(); return; }
    showTrouble(e, () => nextQuestion());
    return;
  }
  sending = false;
  el.go.disabled = false;
  if (res.result === 'late') { run = res.run; onOutOfFuel({ told: true }); return; }
  if (!res.run) game?.released?.();
  if (res.result === 'empty') { if (!dryNow()) { shake(); focusInput(); } return; }

  if (res.result === 'unclear') {
    if (dryNow()) return;
    askDidYouMean(value, res.candidates, res.pause);
    return;
  }

  if (res.result === 'blocked') {
    // An answer from an earlier try. No advance, the clock keeps running.
    el.feedback.innerHTML = `<span class="sign sign--blocked"><span class="sign__word">${esc(titleCase(res.answer || value))}</span><span class="sign__note">You already used that. Try another answer.</span></span>`;
    announce('You already used that. Try another answer.');
    runCtx.blockedTries += 1;
    sound.deadend();
    shake();
    W((w) => w.deadEnd());
    clearBox();
    if (!dryNow()) focusInput();
    return;
  }

  if (res.result === 'lost') {
    const line = game.lost(res, value);
    el.feedback.innerHTML = signHTML('deadend', line);
    announce(line);
    shake();
    clearBox();
    if (!dryNow()) focusInput();
    return;
  }

  if (res.result === 'deadend') {
    if (game?.crashCost) timer.cut(game.crashCost);
    crashesThisQuestion += 1;
    runCtx.maxCrashes = Math.max(runCtx.maxCrashes, crashesThisQuestion);
    el.feedback.innerHTML = signHTML('deadend', 'Not on our list', 'Try another answer.');
    announce('Not on our list. Try another answer.');
    crash();
    clearBox();
    if (!dryNow()) focusInput();
    return;
  }

  busy = true;
  timer.stop();
  lockInput(true);
  el.feedback.innerHTML = '';
  run = res.run;
  if (res.result === 'trapped') { finishRun(run); return; } // the truck needs no introduction
  if (drive) { await driveOn(res); return; }
  await revealAnswer(res, value, run.banned);
  const topWord = run.banned === 5 ? 'top 5' : 'top 3';

  if (res.result === 'banned') {
    el.feedback.insertAdjacentHTML('beforeend', signHTML('banned', `#${res.rank} ${res.answer}`, `That's a ${topWord} answer. You're out.`));
    el.feedback.querySelector('.sign--banned')?.insertAdjacentHTML('beforeend', readAsHTML(value, res.answer));
    announce(`${res.answer} is the number ${res.rank} answer. You're out.`);
    sound.gridlock();
    document.body.classList.add('is-gridlock');
    W((w) => w.gridlock());
    await game?.banned?.(res, run);
    await wait(reducedMotion ? 1100 : 2600);
    finishRun(run);
    return;
  }

  // Safe: the road kind decides the feedback and the world's turn.
  const road = ROAD_COPY[res.road] ? res.road : 'side';
  el.feedback.insertAdjacentHTML('beforeend', safeSignHTML(res.answer, road));
  el.feedback.querySelector('.sign--safe')?.insertAdjacentHTML('beforeend', readAsHTML(value, res.answer));
  const sc = run.safeCount;
  const where = endless || game ? `${sc} in a row.` : `${sc} of ${TOTAL}.`;
  announce(`Safe. ${res.answer}. ${ROAD_COPY[road].say} ${where}`);
  if (road === 'secret') {
    sound.secret();
    renderStars(starState.stars, starState.gold + 1, { bump: 'gold' });
    const { odds } = res;
    if (odds) announce(`Only ${odds} players say that${res.oddsReal ? '' : ', estimated'}.`);
    secretMoment(odds, res.oddsReal);
  } else if (road === 'close') {
    sound.star(sc);
    renderStars(starState.stars + 1, starState.gold, { bump: 'star' });
  } else sound.safe(sc);
  if (endless || game) el.count.innerHTML = hudCount(run);
  await game?.safe?.(res, run);
  renderProgress(sc, -1, run.roads);
  await wait(reducedMotion ? 150 : road === 'secret' ? 420 : 220);
  await Promise.resolve(W((w) => w.takeSideStreet(road)));
  if (!reducedMotion) await wait(road === 'secret' ? 360 : 120);
  await moveOn();
}

/** The answer again, as big as the screen allows, green or red. */
function slam(word, note, kind, star = '') {
  document.querySelector('.slam')?.remove();
  const d = document.createElement('div');
  d.className = `slam slam--${kind}`;
  d.setAttribute('aria-hidden', 'true');
  d.style.setProperty('--n', Math.max(4, ...String(word).split(/\s+/).map((w) => w.length)));
  d.innerHTML = `<p class="slam__word">${esc(word)}</p><p class="slam__note">${star}${esc(note)}</p>`;
  screens.question.append(d);
  return d;
}
const SLAM_NOTE = { side: 'Safe', close: 'Just outside the top 3', alley: 'Safe', secret: 'Hardly anyone says this' };

/** On the close-up road the traffic gives the verdict: you get through it, or you don't. */
async function driveOn(res) {
  const banned = res.result === 'banned';
  const road = ROAD_COPY[res.road] ? res.road : 'side';
  let sign = null;
  await drive.answer({ ...res, answer: titleCase(res.answer), road }, () => {
    if (!game?.tapped) sign = slam(titleCase(res.answer), banned ? `The number ${res.rank} answer. You're out.` : road === 'secret' && res.odds ? `Only ${res.odds} players say this${res.oddsReal ? '' : ' (estimated)'}` : SLAM_NOTE[road], banned ? 'bad' : road === 'secret' ? 'secret' : 'safe', road === 'secret' ? icons.goldStar : road === 'close' ? icons.star : '');
    // The crash and the truck need the whole screen, so the sign goes once it's been read.
    if (banned && (MODE === 'mirror' || MODE === 'flat')) setTimeout(() => { sign?.classList.add('is-out'); }, 1400);
    if (banned) { announce(`${res.answer} is the number ${res.rank} answer. You're out.`); return; }
    announce(`Safe. ${res.answer}. ${ROAD_COPY[road].say} ${run.safeCount} so far.`);
    if (road === 'secret') sound.secret(); else if (road === 'close') sound.star(run.safeCount); else sound.safe(run.safeCount);
    if (!el.stars.hidden) renderStars(game ? game.stars(run) : run.stars, run.goldStars, { bump: road === 'secret' ? 'gold' : road === 'close' || game ? 'star' : null });
    if (endless) el.count.innerHTML = hudCount(run);
    renderProgress(run.safeCount, -1, run.roads);
  }, game?.fate?.(res, run));
  if (banned) { await wait(reducedMotion ? 600 : 900); sign?.remove(); finishRun(run); return; }
  sign?.classList.add('is-out');
  setTimeout(() => sign?.remove(), 260);
  await moveOn();
}

/** After a safe answer: out of the city, into the next area, or just the next question. */
async function moveOn() {
  const sc = run.safeCount;
  if (run.status === 'escaped') {
    busy = false;
    if (drive) { document.body.classList.remove('is-driving'); await drive.home(); }
    W((w) => w.goToDistrict(AREAS.length - 1));
    escapeCity(run.summary);
    return;
  }
  if (run.status !== 'playing') {
    busy = false;
    finishRun(run);
    return;
  }
  const d = districtObj(districtOf(sc));
  // Tapped games have their own rhythm, so they skip the "Entering" moment.
  if (!game && sc && el.district.textContent !== d.name) {
    const p = Promise.resolve(W((w) => w.goToDistrict(districtIndex(d))));
    el.district.textContent = d.name;
    // Endless loops back from The Pass to Downtown.
    const looped = endless && d.index === 0;
    await Promise.all([districtMoment(d.name, looped ? 'Back to' : 'Entering'), p]);
  }
  else if (drive) W((w) => w.goToDistrict(districtIndex(d)));
  busy = false;
  nextQuestion();
}

/** "Did you mean…?" The clock stops until the player picks. Nothing is lost by saying no. */
function askDidYouMean(value, candidates, pausing) {
  clearTimeout(dymTimer);
  if (pausing) {
    timer.pause();
    dymTimer = setTimeout(() => { timer.resume(); const n = el.feedback.querySelector('.dym__note'); if (n) n.textContent = 'The timer is running again.'; }, DYM_PAUSE_MS);
  }
  if (!drive) lockInput(true);
  const dymNote = pausing ? 'The timer is paused for 3 seconds.' : timer.raf ? 'The timer is still running.' : '';
  const opts = candidates.map((c, i) => `<button class="btn dym__opt" type="button" data-i="${i}"><span>${esc(c)}</span></button>`).join('');
  el.feedback.innerHTML = `<div class="dym" role="group" aria-labelledby="dym-q">
    <p class="dym__q" id="dym-q">Did you mean${candidates.length > 1 ? ' one of these' : ''}?</p>
    <div class="dym__opts">${opts}</div>
    <button class="dym__none" type="button">No, I'll try something else</button>
    <p class="dym__note">${dymNote}</p>
  </div>`;
  announce(`Did you mean ${candidates.join(' or ')}? ${dymNote}`);
  el.feedback.querySelectorAll('.dym__opt').forEach((b) => b.addEventListener('click', () => {
    const pick = candidates[Number(b.dataset.i)];
    clearTimeout(dymTimer);
    el.feedback.innerHTML = '';
    timer.resume();
    lockInput(false);
    runSubmit(value, pick);
  }, { once: true }));
  el.feedback.querySelector('.dym__none').addEventListener('click', () => {
    clearTimeout(dymTimer);
    el.feedback.innerHTML = '';
    timer.resume();
    lockInput(false);
    // They meant what they typed. Tell the server in the background, in case it's a word we're missing.
    sendAnswer(run.id, { input: value, index: run.index, none: true }).catch(() => {});
    clearBox();
    focusInput();
  }, { once: true });
  // On the road the box stays open, so a phone's keyboard doesn't drop and move everything.
  if (drive) { el.feedback.querySelector('.dym').addEventListener('mousedown', (e) => e.preventDefault()); return; }
  const btn = el.feedback.querySelector('.dym__opt');
  if (btn) btn.focus({ preventScroll: true });
}

/** A short beat for a secret road: the sign lifts and glints, the header gold star pops. */
function secretMoment(odds, real) {
  document.body.classList.add('is-secret');
  const sign = el.feedback.querySelector('.sign');
  if (sign) {
    const line = document.createElement('span');
    line.className = 'sign__tagline';
    if (odds) {
      const big = document.createElement('strong');
      big.className = 'sign__odds';
      big.textContent = `Only ${odds} players say this.`;
      const est = document.createElement('small');
      est.className = 'sign__est';
      est.textContent = ' (estimated)';
      line.append(big, ...(real ? [] : [est]));
    } else line.textContent = SECRET_TAGLINE;
    sign.appendChild(line);
  }
  setTimeout(() => document.body.classList.remove('is-secret'), reducedMotion ? 400 : 1100);
}

async function onOutOfFuel({ told = false } = {}) {
  if (!run || busy) return;
  if (sending) { ranDry = true; return; }
  clearTimeout(dymTimer);
  timer.stop();
  busy = true;
  lockInput(true);
  const hunted = MODE === 'mirror';
  el.feedback.innerHTML = hunted ? '' : `<span class="sign sign--deadend sign--fuel"><span class="sign__word">Time's up</span><span class="sign__note">You're out.</span></span>`;
  if (game?.tapped) game.slot.querySelectorAll('button').forEach((b) => { b.disabled = true; });
  const rolled = drive?.empty();
  announce(hunted ? "The truck caught you. You're out." : "Time's up. You're out.");
  if (!(hunted && drive)) sound.gridlock();
  const beat = Promise.all([wait(reducedMotion ? 900 : 1400), rolled]);
  const tell = async () => {
    try { if (!told) run = (await timeUp(run.id)).run; } catch (e) { showTrouble(e, tell); return; }
    await beat;
    finishRun(run);
  };
  await tell();
}

// A soft key click for every letter typed.
el.input.addEventListener('input', (e) => {
  if (game?.typed?.(e)) return;
  if (e.inputType && e.inputType.startsWith('delete')) sound.backspace(); else sound.key();
});

el.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = el.input.value;
  if (tut) tutorialSubmit(v);
  else if (game?.takes?.(v)) { /* the trapper's word, not an answer */ }
  else runSubmit(v);
});

/* ---------- Escape ---------- */
async function escapeCity(summary) {
  saveSummary(summary);
  timer.stop();
  document.body.classList.remove('is-driving');
  W((w) => w.setDim(false));
  stopHum();
  sound.escape();
  el.escapeRun.textContent = redemption ? `Game #${runNumber}, extra try` : beyond || past || game ? modeTitle() : `Game #${runNumber}`;
  if (beyond) {
    el.escape.classList.add('escape--space');
  }
  if (game) $('escape-title').textContent = `You got all ${run.total}!`;
  el.escape.hidden = false;
  announce($('escape-title').textContent);
  W((w) => w.escape());
  setTimeout(() => $('escape-title').focus({ preventScroll: true }), 300);
  const fresh = refreshState();
  el.escapeGo.onclick = async () => {
    await fresh;
    el.escape.hidden = true;
    if (game) showGameResults(run); else showModeResults(run, { justPlayed: true });
    askForPlateName();
  };
}

/* ---------- Save and results ---------- */
let newSecrets = 0;
let newBest = false;
let newUnlocks = { cars: [], badges: [] };
function saveSummary(summary) {
  if (game) {
    newSecrets = safeCall(() => store.addSecrets(summary.secrets || []), 0) || 0;
    memory.saveBest(MODE, game.score(run));
    return;
  }
  newUnlocks = safeCall(() => store.addUnlocks(earnedBy(summary, runCtx)), null) || { cars: [], badges: [] };
  // Secret roads count in every mode, even practice days; the daily result and streak only for today's real run.
  newSecrets = safeCall(() => store.addSecrets(summary.secrets || []), 0) || 0;
  if (endless) {
    const before = endlessBest;
    endlessBest = safeCall(() => store.saveEndlessBest(summary.safeCount, kind), Math.max(before, summary.safeCount)) || 0;
    newBest = summary.safeCount > before;
    return;
  }
  if (redemption) { safeCall(() => store.saveRedemption(runNumber, summary)); return; }
  if (MODE !== 'daily') return;
  safeCall(() => store.saveResult(runNumber, dateKey(), summary));
  chrome.refresh();
}

let pendingReason = null;
const SCARE_KEY = 'detour:scare';

/** Asks the server again how today stands. Keeps the old picture if it can't. */
async function refreshState() {
  try { state = await getState(); } catch { /* the results still show what this page knows */ }
}

/** Games finished on this page, for the ad break. */
let finished = 0;
async function finishRun(view) {
  stopHum();
  const { summary } = view;
  if (summary.status === 'gridlocked' && summary.endedOn?.answer && MODE !== 'same') memory.write({ last: summary.endedOn.answer });
  if (game) {
    run = view;
    saveSummary(summary);
    const fresh = refreshState();
    await game.ending?.(view);
    await fresh;
    busy = false;
    finished += 1;
    showGameResults(view);
    return;
  }
  const runsBefore = playedRuns(store);
  saveSummary(summary);
  const fresh = refreshState();
  const e = summary.endedOn || {};
  pendingReason = redemption ? null : endReason({ status: summary.status, rank: e.rank, answer: e.answer && titleCase(e.answer), cut: view.banned });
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
  await fresh;
  busy = false;
  if (endless) { finished += 1; showEndlessResults(view); } else showModeResults(view, { justPlayed: true });
  askForPlateName();
}

/** After a player's first run, offer them a plate name once. They can skip and pick one later. */
function askForPlateName() {
  if (safeCall(() => store.usernameAsked(), true) || safeCall(() => store.getUsername(), null)) return;
  setTimeout(() => { if (!screens.results.hidden && !document.querySelector('dialog[open]')) editPlate({ first: true }); }, reducedMotion ? 1500 : 4000);
}

/** Daily and redemption both land on today's daily results; the other runs have their own. */
function showModeResults(view, opts = {}) {
  if (past || beyond) { showSideResults(view, opts); return; }
  const daily = state?.daily?.summary ? state.daily : view;
  if (redemption) showResults(daily, { redemptionSummary: view.summary, justRedeemed: true });
  else showResults(daily, opts);
}

/** New cars and shame badges from the run that just ended, shown once on the results. */
function unlocksHTML() {
  const u = newUnlocks;
  newUnlocks = { cars: [], badges: [] };
  const cars = u.cars.map((id) => CARS.find((c) => c.id === id)).filter(Boolean);
  const badges = u.badges.map((id) => BADGES.find((b) => b.id === id)).filter(Boolean);
  if (!cars.length && !badges.length) return '';
  const item = (kind, x, extra = '') => `<li class="unlock unlock--${kind}"${extra}><span class="unlock__kind">${kind === 'car' ? 'New car' : 'New badge'}</span><strong class="unlock__name">${esc(x.name)}</strong><span class="unlock__how">${esc(x.how)}</span></li>`;
  return `<section class="r-panel r-unlocks" aria-labelledby="r-unl-h">
    <h2 class="r-h" id="r-unl-h">${'Unlocked'}</h2>
    <ul class="unlocks">${cars.map((c) => item('car', c, ` style="--car:${c.color}"`)).join('')}${badges.map((b) => item('badge', b)).join('')}</ul>
    <button class="btn btn--quiet" type="button" data-city="${cars.length ? 'garage' : 'shame'}"><span>${cars.length ? 'See your cars' : 'See your badges'}</span></button>
  </section>`;
}

/** Why the run ended, for a run that just ended, shown once under the results title. */
function takeReason() {
  const t = pendingReason;
  pendingReason = null;
  return t ? `<p class="r-reason">${esc(t)}</p>` : '';
}

const headline = (summary) => (summary.status === 'escaped' ? `You got all ${TOTAL}!` : `You got ${summary.safeCount ?? 0} out of ${TOTAL}.`);

function endlessHeadline(summary) {
  const n = summary.safeCount || 0;
  return summary.status === 'cleared' ? 'You answered every question!' : `You got ${n} in a row.`;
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
  return `<ol class="r-answers">${list.map((a) => {
    const prompt = a.prompt || '';
    const input = a.input ?? a.text ?? a.answer ?? '';
    const result = a.result || 'safe';
    const road = ROAD_COPY[a.road] ? a.road : 'side';
    const tag = result === 'safe'
      ? `<span class="tag tag--safe tag--road-${road}"><span class="road-ico">${roadIcons[road]}</span>${ROAD_COPY[road].tag}${road === 'secret' && a.odds ? `, ${a.real ? '' : 'est. '}${formatOdds(a.odds)}` : ''}</span>`
      : result === 'banned'
        ? `<span class="tag tag--banned">${sized(icons.cross, 12)} ${a.rank ? `#${a.rank} answer` : 'Top 3'}</span>`
        : result === 'trapped' || result === 'missed'
          ? `<span class="tag tag--banned">${result === 'trapped' ? 'Trapped' : 'No match'}</span>`
        : result === 'timeout' || result === 'outoffuel'
          ? '<span class="tag tag--fuel">Time\'s up</span>'
          : '<span class="tag tag--deadend">Not on our list</span>';
    return `<li>${prompt ? `<span class="q-text">${esc(prompt)}</span>` : ''}<span class="a-text">${esc(input || 'No answer')}</span>${tag}</li>`;
  }).join('')}</ol>`;
}

function caughtHTML(view) {
  const { summary, caught } = view;
  if (!caught) return '';
  const { status, endedOn } = summary;
  const topWord = view.banned === 5 ? 'top 5' : 'top 3';
  const yourAnswer = String(endedOn?.answer || endedOn?.input || '');
  const hunted = MODE === 'mirror' && status === 'outoffuel';
  const trapped = summary.answers.at(-1)?.result === 'trapped';
  const yours = hunted ? '' : trapped
    ? `<div class="r-caught__you"><p class="r-sub">You said</p><div class="sign-row">${signHTML('banned', titleCase(yourAnswer), 'The trapped word')}</div></div>`
    : status === 'gridlocked'
    ? `<div class="r-caught__you"><p class="r-sub">You said</p><div class="sign-row">${signHTML('banned', `#${endedOn.rank} ${titleCase(yourAnswer)}`)}</div></div>`
    : '';
  const answers = caught.hidden
    ? `<p class="r-hidden-note">You'll see the answers after your last try.</p>`
    : `<p class="r-label">The ${topWord} answers</p>
    <div class="sign-row">${caught.top.map((t, i) => signHTML('banned', `#${i + 1} ${t}`)).join('')}</div>
    <p class="r-label">Safe answers</p><div class="sign-row">${caught.safe.slice(0, 4).map((a) => signHTML('safe', a)).join('')}</div>`;
  return `<section class="r-panel r-caught" aria-labelledby="r-caught-h">
    <h2 class="r-h" id="r-caught-h">${hunted ? 'The truck caught you on this one' : status === 'outoffuel' ? 'You ran out of time on this one' : trapped ? 'You said the trapped word' : `You said a ${topWord} answer`}</h2>
    <p class="r-caught__q">${esc(caught.prompt)}</p>
    ${yours}
    ${answers}
  </section>`;
}

/** "Rare answers found: X of N", counting only the pool this screen is about. */
function secretsHTML() {
  const ids = new Set(CATALOG.map((q) => q.id));
  const found = (safeCall(() => store.secretsFound(), []) || []).filter((k) => ids.has(String(k).split(':')[0])).length;
  const pct = secretTotal ? Math.min(100, (found / secretTotal) * 100) : 0;
  const note = newSecrets
    ? `${newSecrets === 1 ? 'You found a new one!' : `You found ${newSecrets} new ones!`}`
    : 'Every question has one or two.';
  return `<section class="r-panel r-secrets" aria-labelledby="r-sec-h">
    <span class="r-secrets__ico road--secret" aria-hidden="true"><span class="road-ico">${roadIcons.secret}</span></span>
    <div class="r-secrets__body">
      <h2 class="r-h" id="r-sec-h">Rare answers found: <span class="num">${found}</span> of <span class="num">${secretTotal}</span></h2>
      <div class="r-secrets__meter" aria-hidden="true"><span style="width:${pct.toFixed(1)}%"></span></div>
      <p class="r-sub">${note}</p>
      <button class="link-btn" type="button" data-city="map">See your map</button>
    </div>
  </section>`;
}

/** Every other way to play lives behind this one link. */
const moreLink = (id = 'r-more') => `<a class="btn btn--quiet" id="${id}" href="/roads"><span>More game modes</span></a>`;

/** "Redemption: 6 out of 10, 3★" */
function redemptionLine(r) {
  const n = starTotal(r);
  const where = `${r.safeCount || 0} out of ${TOTAL}`;
  return { text: `${where}, ${n}★`, say: `Extra try: ${where}, ${starsSay(r)}.` };
}

function redemptionOfferHTML() {
  const { left, used, playing } = state.redemption;
  const head = playing ? 'Finish your extra try' : left === 1 ? `You can try again once${used ? ' more' : ''}` : `You can try again ${left}${used ? ' more' : ''} times`;
  return `<section class="r-panel r-redeem" id="r-redeem" aria-labelledby="r-redeem-h">
    <div class="r-redeem__lane" aria-hidden="true"></div>
    <div class="r-redeem__body">
      <h2 class="r-h" id="r-redeem-h">${head}</h2>
      <p class="r-redeem__line">The same questions, but you can't reuse your old answers. Today's score won't change.</p>
      <div class="r-redeem__acts">
        <a class="btn" id="r-redeem-go" href="./play.html?mode=redemption"><span>${playing ? 'Carry on' : 'Try again'}</span></a>
        ${playing ? '' : '<button class="link-btn" type="button" id="r-redeem-skip">No, show me the answers</button>'}
      </div>
    </div>
  </section>`;
}

function redemptionResultHTML(r, { isNew = false } = {}) {
  const line = redemptionLine(r);
  return `<div class="r-redeemed${isNew ? ' is-new' : ''}" id="r-redeemed" tabindex="-1">
      <p class="r-redeemed__line"><span class="r-redeemed__label">Extra try:</span> <span aria-label="${esc(line.say)}">${esc(line.text)}</span></p>
      <button class="link-btn" type="button" id="r-red-share">Share extra try</button>
      <span class="r-copied" id="r-red-copied" role="status" aria-live="polite"></span>
    </div>`;
}

function showResults(view, { justPlayed = false, redemptionSummary = null, justRedeemed = false } = {}) {
  stopRunUI();
  document.body.classList.remove('is-gridlock');
  const { summary } = view;
  const offer = redemptionOpen();
  const redSummary = redemptionSummary || state?.redemption?.last?.summary || null;
  const safeCount = summary.safeCount ?? 0;
  const dObj = summary.district ? districtObj(summary.district) : districtObj(districtFor(safeCount));
  const status = summary.status || 'gridlocked';
  const roads = summaryRoads(summary);
  let pct = safeCall(() => estimatePercentile(summary), 1);
  const stars = starTotal(summary);
  W((w) => w.setDim(false));
  W((w) => w.goToDistrict(districtIndex(dObj), { instant: !justPlayed }));

  const streakNow = safeCall(() => store.streak(runNumber), 0) || 0;
  el.results.innerHTML = `
    <section class="r-panel r-head" aria-labelledby="r-title">
      <p class="r-run">Game <strong class="num">#${runNumber}</strong>${justPlayed || justRedeemed ? '' : ', already played today'}</p>
      <h1 class="r-title" id="r-title" tabindex="-1">${esc(headline(summary))}</h1>${takeReason()}
      <p class="r-rank"><span class="r-rank__stars num" aria-label="${starsSay(summary)}">${stars}★</span> · You beat <strong class="num" id="r-pct">${pct}%</strong> of players <span class="r-rank__est" id="r-pct-note">(estimated)</span></p>
      ${redSummary ? redemptionResultHTML(redSummary, { isNew: justRedeemed }) : ''}
      ${offer ? '<p class="r-redeem-jump"><a href="#r-redeem">You can try again below.</a></p>' : ''}
      ${plateBlockHTML()}
      <dl class="r-stats">
        <div class="r-stat"><dt>Stars</dt><dd class="num">${summary.stars || 0}${summary.goldStars ? `<span class="r-stat__gold"> + ${summary.goldStars} gold</span>` : ''}</dd></div>
      </dl>
      <div class="r-route">
        ${routeMapSVG({ safeCount, status, roads })}
        <div class="r-route__ends" aria-hidden="true"><span>Question 1</span><span>Question 10</span></div>
        ${roadLegendHTML(roads)}
      </div>
      <p class="r-est-note" id="r-est-note">The percentage is a guess until more people have played.</p>
      <div class="r-actions">
        <button class="btn" type="button" id="r-share">${sized(icons.share, 20)}<span>Share</span></button>
        <span class="r-copied" id="r-copied" role="status" aria-live="polite"></span>
      </div>
    </section>

    ${offer ? redemptionOfferHTML() : ''}

    ${caughtHTML(view)}

    ${unlocksHTML()}
    ${secretsHTML()}

    <section class="r-panel r-answers-panel" aria-labelledby="r-ans-h">
      <h2 class="r-h" id="r-ans-h">Your answers</h2>
      ${answerRows(summary)}
      ${redSummary ? `<details class="r-more"${justRedeemed ? ' open' : ''}><summary>Your extra try's answers</summary>${answerRows(redSummary)}</details>` : ''}
    </section>

    <div id="r-thought"></div>

    <section class="r-panel r-next" aria-label="Next game">
      <div>
        <p class="r-sub">New questions in</p>
        <p class="r-next__time"><time class="num" id="r-countdown">0:00:00</time></p>
        <p class="r-done-note">Streak: <span class="num">${streakNow}</span></p>
      </div>
      <div class="r-next__go">
        ${moreLink()}
        <a class="link-btn" href="./"><span>Home</span></a>
      </div>
    </section>

    <div class="r-grid">
      <div id="r-compare"></div>
      <div id="r-board"></div>
    </div>

    <div id="r-ad"></div>
  `;
  show('results');
  scrollTo(0, 0);
  mountResultsAd($('r-ad'));
  startCountdown($('r-countdown'), (now) => msUntilNextRun(now), () => {
    const t = $('r-countdown');
    if (t) t.textContent = 'Your new game is ready. Refresh to play.';
  });
  scoresOnPage = mountScores({
    compare: $('r-compare'), board: $('r-board'), districts: DISTRICTS, youId: dObj.id, title: 'How you compare',
    name: () => safeCall(() => store.getUsername(), null),
    pickName: () => editPlate({ sync: false }),
    onScores: ({ you, thought }) => {
      if (!$('r-pct')) return;
      if (you.beat !== null) {
        pct = you.beat;
        $('r-pct').textContent = `${pct}%`;
        $('r-pct-note').textContent = `today. You're ${ordinal(you.rank)} out of ${you.players.toLocaleString('en-GB')}.`;
        $('r-est-note').hidden = true;
      }
      mountThought($('r-thought'), thought);
    },
  });
  $('r-share').addEventListener('click', () => share(withOdds(shareText({ runNumber, summary, streak: streakNow, percentile: pct }), summary), `${SITE.name} #${runNumber}`));
  if (redSummary) {
    $('r-red-share').addEventListener('click', () => share(withOdds(shareText({ runNumber, summary: { ...redSummary, mode: 'redemption' } }), redSummary), `${SITE.name} #${runNumber}, extra try`, 'r-red-copied'));
  }
  if (offer) {
    $('r-redeem-skip')?.addEventListener('click', async (e) => {
      e.target.disabled = true;
      try {
        state.daily = (await revealAnswers(view.id)).run;
        state.redemption = { ...state.redemption, open: false, left: 0 };
      } catch (err) { e.target.disabled = false; announce(err.message); e.target.textContent = err.message; return; }
      showResults(state.daily, { justPlayed });
      const h = $('r-caught-h');
      if (h) {
        h.setAttribute('tabindex', '-1');
        h.closest('section').scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' });
        h.focus({ preventScroll: true });
      }
      announce('Here are the answers.');
    });
  }
  const say = `${headline(summary)} ${starsSay(summary)}. You beat ${pct}% of players, estimated.`;
  if (justRedeemed && redSummary) {
    $('r-redeemed').focus({ preventScroll: true });
    announce(`${redemptionLine(redSummary).say} Today's score: ${say}`);
  } else {
    $('r-title').focus({ preventScroll: true });
    announce(`${say}${offer ? ' You can try again.' : ''}`);
  }
}

/** Results for runs that don't count: earlier days, the warm-up, and Beyond the City. */
function showSideResults(view, { justPlayed = false } = {}) {
  stopRunUI();
  document.body.classList.remove('is-gridlock');
  const { summary } = view;
  const { status } = summary;
  const safeCount = summary.safeCount ?? 0;
  const dObj = districtObj(districtOf(safeCount));
  const roads = summaryRoads(summary);
  const stars = starTotal(summary);
  W((w) => w.setDim(false));
  W((w) => w.goToDistrict(districtIndex(dObj), { instant: !justPlayed }));
  const set = beyond ? state?.beyond?.find((b) => b.run === playNumber) : null;
  const left = set && !set.escaped ? set.limit - set.tries : 0;
  const name = beyond ? `Beyond the City <strong class="num">#${playNumber}</strong>` : warmUp ? 'Warm-up' : `Game <strong class="num">#${playNumber}</strong>, played late`;
  const note = beyond
    ? (left ? `${left === 1 ? 'One try' : `${left} tries`} left. You can't reuse your old answers.` : 'New questions every week.')
    : "This doesn't count for your streak or today's score.";
  const shareTitle = warmUp ? `${SITE.name} warm-up` : `${SITE.name} #${playNumber}`;
  el.results.innerHTML = `
    <section class="r-panel r-head" aria-labelledby="r-title">
      <p class="r-run">${name}</p>
      <h1 class="r-title" id="r-title" tabindex="-1">${esc(headline(summary))}</h1>${takeReason()}
      <p class="r-rank"><span class="r-rank__stars num" aria-label="${starsSay(summary)}">${stars}★</span> </p>
      <div class="r-route">
        ${routeMapSVG({ safeCount, status, roads })}
        <div class="r-route__ends" aria-hidden="true"><span>Question 1</span><span>Question 10</span></div>
        ${roadLegendHTML(roads)}
      </div>
      <div class="r-actions">
        ${left ? '<button class="btn" type="button" id="r-again"><span>Try again</span></button>' : ''}
        <button class="btn btn--quiet" type="button" id="r-share">${sized(icons.share, 20)}<span>Share</span></button>
        <span class="r-copied" id="r-copied" role="status" aria-live="polite"></span>
      </div>
      <p class="r-est-note">${note}</p>
    </section>

    ${caughtHTML(view)}

    ${unlocksHTML()}
    ${beyond ? '' : secretsHTML()}

    <section class="r-panel r-answers-panel" aria-labelledby="r-ans-h">
      <h2 class="r-h" id="r-ans-h">Your answers</h2>
      ${answerRows(summary)}
    </section>

    ${nextPanelHTML()}
    <div id="r-ad"></div>
  `;
  show('results');
  scrollTo(0, 0);
  mountResultsAd($('r-ad'));
  $('r-again')?.addEventListener('click', () => beginRun());
  $('r-share').addEventListener('click', () => {
    let text = shareText({ runNumber: playNumber, summary });
    if (warmUp) text = text.replace(/^[^\n]*/, shareTitle);
    share(withOdds(text, summary), shareTitle);
  });
  $('r-title').focus({ preventScroll: true });
  announce(`${modeTitle()}. ${headline(summary)} ${starsSay(summary)}.`);
}

/** Where to go next: today's run if it's still waiting, then the extra link. */
function nextPanelHTML() {
  const done = todayPlayed();
  return `<section class="r-panel r-next" aria-label="Today's game">
      <p class="r-done-note">${done ? "You've played today's game. New questions at midnight." : "You haven't played today's game yet."}</p>
      <div class="r-next__go">
        <a class="btn${done ? ' btn--quiet' : ''}" href="./play.html"><span>${done ? "See today's score" : "Play today's game"}</span></a>
        ${moreLink()}
        <a class="link-btn" href="./"><span>Home</span></a>
      </div>
    </section>`;
}

function showEndlessResults(view) {
  stopRunUI();
  document.body.classList.remove('is-gridlock');
  const { summary } = view;
  const roads = summaryRoads(summary);
  const stars = starTotal(summary);
  W((w) => w.setDim(false));
  el.results.innerHTML = `
    <section class="r-panel r-head" aria-labelledby="r-title">
      <p class="r-run">${kind === 'normal' ? 'Endless' : `Endless, ${ENDLESS_KINDS[kind].name.toLowerCase()}`}${newBest ? ' <span class="r-best-badge">New best</span>' : ''}</p>
      <h1 class="r-title" id="r-title" tabindex="-1">${esc(endlessHeadline(summary))}</h1>${takeReason()}
      <p class="r-rank"><span class="r-rank__stars num" aria-label="${starsSay(summary)}">${stars}★</span> · Your best: <strong class="num">${endlessBest}</strong> in a row</p>
      ${plateBlockHTML()}
      <dl class="r-stats">
        <div class="r-stat"><dt>Stars</dt><dd class="num">${summary.stars || 0}${summary.goldStars ? `<span class="r-stat__gold"> + ${summary.goldStars} gold</span>` : ''}</dd></div>
      </dl>
      <div class="r-route">
        ${roadStripHTML(roads, summary.status)}
        ${roadLegendHTML(roads)}
      </div>
      <div class="r-actions">
        <button class="btn" type="button" id="r-again"><span>Play again</span></button>
        <button class="btn btn--quiet" type="button" id="r-share">${sized(icons.share, 20)}<span>Share</span></button>
        <span class="r-copied" id="r-copied" role="status" aria-live="polite"></span>
      </div>
      <p class="r-est-note">This doesn't count for your streak or today's score.</p>
    </section>

    ${caughtHTML(view)}

    ${unlocksHTML()}
    ${secretsHTML()}

    <section class="r-panel r-answers-panel" aria-labelledby="r-ans-h">
      <h2 class="r-h" id="r-ans-h">Your answers</h2>
      ${answerRows(summary)}
    </section>

    ${nextPanelHTML()}
    <div id="r-ad"></div>
  `;
  show('results');
  scrollTo(0, 0);
  mountResultsAd($('r-ad'));
  $('r-again').addEventListener('click', async () => { await gameBreak(finished); beginRun(); });
  $('r-share').addEventListener('click', () => share(withOdds(shareText({ summary }), summary), `${SITE.name} Endless`));
  $('r-title').focus({ preventScroll: true });
  announce(`${endlessHeadline(summary)} ${starsSay(summary)}. Best ${endlessBest}.`);
}

/** Results for a game mode: what happened, big enough to film, then one more go. */
function showGameResults(view) {
  stopRunUI();
  document.body.classList.remove('is-gridlock');
  W((w) => w.setDim(false));
  const r = game.results(view);
  el.results.innerHTML = `
    <section class="r-panel r-head" aria-labelledby="r-title">
      <p class="r-run">${game.title}</p>
      <h1 class="r-title" id="r-title" tabindex="-1">${r.title}</h1>
      <p class="r-rank">${r.line}</p>
      <div class="r-actions">
        <button class="btn" type="button" id="r-again"><span>${r.again || 'Play again'}</span></button>
        <button class="btn btn--quiet" type="button" id="r-share">${sized(icons.share, 20)}<span>Share</span></button>
        <span class="r-copied" id="r-copied" role="status" aria-live="polite"></span>
      </div>
      <p class="r-est-note">This doesn't count for your streak or today's score.</p>
    </section>
    ${MODE === 'same' ? '' : caughtHTML(view)}
    <section class="r-panel r-answers-panel" aria-labelledby="r-ans-h">
      <h2 class="r-h" id="r-ans-h">${view.summary.answers.length > 1 ? 'Your answers' : 'Your answer'}</h2>
      ${answerRows(view.summary)}
    </section>
    ${nextPanelHTML()}
    <div id="r-ad"></div>
  `;
  show('results');
  scrollTo(0, 0);
  mountResultsAd($('r-ad'));
  $('r-again').addEventListener('click', async () => { await gameBreak(finished); beginRun(); });
  $('r-share').addEventListener('click', () => share(gameShare(game, view), `${SITE.name}: ${game.title}`));
  $('r-title').focus({ preventScroll: true });
  announce(`${$('r-title').textContent} ${el.results.querySelector('.r-rank').textContent}`);
}

function todayPlayed() {
  return !!savedDaily();
}

/** Adds the rarest secret road found to share text, e.g. "⭐ Found a rare answer (est. 1 in 210)". */
function withOdds(text, summary) {
  const rarest = (summary?.answers || []).filter((a) => a.road === 'secret' && a.odds).sort((a, b) => b.odds - a.odds)[0];
  const best = rarest?.odds || 0;
  const real = rarest?.real;
  return best && text ? `${text}\n⭐ Found a rare answer (${real ? '' : 'est. '}${formatOdds(best)})` : text;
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
    <button class="link-btn" type="button" data-plate-edit>${plate.name ? 'Change your name' : 'Pick a name'}</button>
  </div>`;
}

/** 1st, 2nd, 3rd, 11th, 1,204th. */
function ordinal(n) {
  const end = { one: 'st', two: 'nd', few: 'rd' }[new Intl.PluralRules('en-GB', { type: 'ordinal' }).select(n)] || 'th';
  return `${n.toLocaleString('en-GB')}${end}`;
}

/** One quick question after today's game. The answers tell us what the real top three are. */
function mountThought(host, thought) {
  if (!host || host.dataset.done || !thought) return;
  if (host.dataset.id === thought.id) return; // leave a half-typed word alone
  host.dataset.id = thought.id;
  host.innerHTML = `<form class="r-panel r-thought">
      <h2 class="r-h"><label for="r-thought-in">Quick question: ${esc(thought.prompt)}</label></h2>
      <p class="r-sub">Type the first thing you think of. It helps us pick the top 3 answers and doesn't change your score.</p>
      <div class="r-thought__row">
        <input class="name-sheet__input" id="r-thought-in" type="text" maxlength="80" autocomplete="off" spellcheck="false" required>
        <button class="btn btn--quiet" type="submit"><span>Send</span></button>
      </div>
      <p class="name-sheet__msg is-bad" role="alert"></p>
    </form>`;
  host.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = host.querySelector('input').value.trim();
    if (!input) return;
    const send = host.querySelector('button');
    send.disabled = true;
    try { await sendThought(thought.id, input); } catch (err) { send.disabled = false; host.querySelector('.is-bad').textContent = err.message; return; }
    host.dataset.done = '1';
    host.innerHTML = '<p class="r-panel r-thought" tabindex="-1">Thanks! That helps.</p>';
    host.firstElementChild.focus({ preventScroll: true });
    announce('Thanks! That helps.');
  });
}

/** The leaderboard on the results, once there is one. */
let scoresOnPage = null;

async function editPlate({ first = false, sync = true } = {}) {
  const name = await openNameSheet(store, { current: safeCall(() => store.getUsername(), '') || '', first });
  const block = el.results.querySelector('.r-plate');
  if (block) block.outerHTML = plateBlockHTML();
  if (name) announce(`Name saved: ${name}.`);
  // A name that's on the leaderboard changes there too. One that can't be used there leaves the old one up.
  if (name && sync && scoresOnPage) {
    if (scoresOnPage.current()?.you.plate) { try { await showPlate(name); } catch (e) { announce(e.message); } }
    await scoresOnPage.reload();
  }
  return name;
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
    msg.textContent = 'Copied';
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

/* ---------- Game modes ---------- */
/** Shows or hides the answer box, and the fuel gauge. */
function typing(on) { el.well.hidden = !on; }
function clock(on) { el.gauge.hidden = !on; if (!on) timer.stop(); }

/** For games played by tapping: sends the word, stops the clock, and returns the verdict (or null if the run went elsewhere). */
async function sendTap(body) {
  if (busy || sending || run?.status !== 'playing') return null;
  sending = true;
  ranDry = false;
  let res;
  try { res = await sendAnswer(run.id, body); } catch (e) {
    sending = false;
    if (e.code === 'run_moved_on') nextQuestion(); else showTrouble(e, () => nextQuestion());
    return null;
  }
  sending = false;
  run = res.run;
  if (res.result === 'late') { onOutOfFuel({ told: true }); return null; }
  busy = true;
  timer.stop();
  return res;
}

if (isGame) {
  const slot = $('q-extra');
  slot.hidden = false;
  slot.classList.add(`q__extra--${MODE}`);
  document.body.classList.add('is-game', `is-game--${MODE}`);
  el.stars.hidden = !['exit', 'satnav'].includes(MODE); // stars only where the mode is about them
  game = createGame(MODE, {
    drive: () => drive, slot, el, store, W, wait, announce, reduced: reducedMotion, setPrompt, renderStars, lockInput, focusInput, typing, clock,
    send: sendTap,
    submit: (word) => { el.input.value = word; runSubmit(word); },
    setRun: (r) => { run = r; },
    moveOn: () => { busy = false; return moveOn(); },
    finish: () => finishRun(run),
    hud: () => { el.count.innerHTML = hudCount(run); renderProgress(run.safeCount, -1, run.roads); },
    trouble: (e) => showTrouble(e, () => nextQuestion()),
    crash,
    gridlock: () => { sound.gridlock(); document.body.classList.add('is-gridlock'); W((w) => w.gridlock()); },
    scares: () => !reducedMotion && (safeCall(() => store.getSettings(), {}) || {}).scares !== false,
  });
  game.slot = slot;
  if (game.place === 'top') el.prompt.before(slot);
  if (game.body) document.body.classList.add(game.body);
}

/* ---------- Boot ---------- */
/** Loads today from the server, then shows whichever screen fits: results, a run to carry on, or the start. */
async function reload() {
  show('loading');
  try { state = await getState(); } catch (e) { showTrouble(e, reload); return; }
  runNumber = state.today;
  if (MODE === 'yesterday') playNumber = state.yesterday.run;
  if (beyond && !state.beyond.some((b) => b.run === playNumber)) playNumber = state.beyond[0].run;
  warmUp = past && playNumber === 0;
  document.title = `${modeTitle()} · ${SITE.name}`;
  chrome.setToday(state);
  setupAds(state);
  mountLegal(state);
  boot();
}

async function boot() {
  if (game) {
    const access = modeState(modeById(MODE), state).state;
    if (access !== 'open' && access !== 'free-set') { location.replace(`/roads#${MODE}`); return; }
    state.freeSet = access === 'free-set';
    showStart();
    return;
  }
  if ((beyond || MODE === 'past') && !state.supporter) { location.replace('/supporter'); return; }
  if (redemption) {
    // Only after today's daily run was caught, and only while there are goes left.
    if (state.redemption.open) showStart({ resume: state.redemption.playing });
    else if (state.daily?.summary) showResults(state.daily);
    else location.replace('./play.html');
    return;
  }
  if (MODE === 'yesterday') {
    const done = state.yesterday.played;
    if (done?.summary) showSideResults(done); else showStart({ resume: !!done });
    return;
  }
  if (MODE === 'past') {
    const entry = state.past.find((p) => p.run === playNumber);
    if (!entry) { location.replace('/supporter'); return; }
    // Asking for a finished run hands back its result.
    if (entry.played && entry.played.status !== 'playing') {
      try { showSideResults((await startRun(runRequest())).run); } catch (e) { showTrouble(e, reload); }
    } else showStart({ resume: !!entry.played });
    return;
  }
  if (beyond) {
    const set = state.beyond.find((b) => b.run === playNumber);
    if (!set.playing && (set.escaped || set.tries >= set.limit)) {
      try { showSideResults((await startRun(runRequest())).run); } catch (e) { showTrouble(e, reload); }
    } else showStart({ resume: set.playing });
    return;
  }
  // Endless has no daily lock.
  if (!endless && state.daily?.summary) {
    safeCall(() => store.saveResult(runNumber, dateKey(), state.daily.summary));
    showResults(state.daily);
    return;
  }
  if (!endless && state.daily) { showStart({ resume: true }); return; }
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
const firstVisit = isBrandNew() && !reducedMotion;
chrome = mountChrome({ store, districts: DISTRICTS, runNumber });
if (!firstVisit) reload();

// Brand-new visitors see the opening first, on the home page's road, then come straight back here.
// It carries the kind of drive along, so someone who asked for Endless still gets Endless.
if (firstVisit) {
  const to = new URLSearchParams({ intro: '1', from: 'play' });
  for (const k of ['mode', 'run', 'kind']) if (params.has(k)) to.set(k, params.get(k));
  location.replace(`./index.html?${to}`);
}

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
