// Play controller: tutorial, the daily run, results, already-played.
import { QUESTIONS, DAYS, LAUNCH_DATE } from './data/questions.js';
import { getDaily, msUntilNextRun } from './game/daily.js';
import { DISTRICTS, districtFor } from './game/districts.js';
import { createRun } from './game/run.js';
import { classifyAnswer } from './game/match.js';
import { createStore } from './game/storage.js';
import { shareText } from './game/share.js';
import { mountChrome, safeCall, esc } from './ui/chrome.js';
import { loadWorld } from './ui/fallback.js';
import { prefersReducedMotion, wait } from './ui/motion.js';
import { announce } from './ui/announce.js';
import { sound } from './ui/sound.js';
import { startCountdown } from './ui/countdown.js';
import { routeMapSVG } from './ui/route.js';
import { compareChartHTML, leaderboardHTML } from './ui/placeholders.js';
import { icons } from './ui/icons.js';

const reducedMotion = prefersReducedMotion();
const params = new URLSearchParams(location.search);
const replay = params.get('replay') === '1';
const forcedDay = params.has('day') ? Number.parseInt(params.get('day'), 10) : null;
const store = safeCall(() => createStore(), null) || memoryStore();

/* ---------- Today's run ---------- */
const daily = getDaily({
  date: new Date(), questions: QUESTIONS, days: DAYS, launchDate: LAUNCH_DATE,
  ...(Number.isInteger(forcedDay) ? { dayIndex: forcedDay } : {}),
});
const questions = daily.questions;
const runNumber = daily.runNumber;
const chrome = mountChrome({ store, districts: DISTRICTS, runNumber });
const canSave = !Number.isInteger(forcedDay);

/* ---------- Elements ---------- */
const $ = (id) => document.getElementById(id);
const screens = {
  loading: $('screen-loading'),
  start: $('screen-start'),
  question: $('screen-question'),
  results: $('screen-results'),
};
const el = {
  district: $('q-district'), count: $('q-count'), prompt: $('q-prompt'),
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

function renderProgress(safeCount, index) {
  const ticks = [];
  for (let i = 0; i < 10; i++) {
    const boundary = DISTRICTS.some((d) => d.minSafe === i && i > 0);
    const cls = i < safeCount ? 'is-safe' : i === index ? 'is-now' : '';
    ticks.push(`<span class="progress__tick ${cls}${boundary ? ' is-gap' : ''}"></span>`);
  }
  el.progress.innerHTML = `<div class="progress__inner"><div class="progress__ticks">${ticks.join('')}</div>
    <div class="progress__labels"><span>Downtown</span><span>Open Road</span></div></div>`;
}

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

function flash() {
  document.body.classList.add('is-flash');
  setTimeout(() => document.body.classList.remove('is-flash'), 650);
}

async function districtMoment(name) {
  el.momentName.textContent = name;
  el.moment.hidden = false;
  el.moment.classList.remove('is-on');
  void el.moment.offsetWidth;
  el.moment.classList.add('is-on');
  document.body.classList.add('is-moment');
  announce(`Entering ${name}`);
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
      const left = Math.max(0, this.end - t);
      el.fill.style.transform = `scaleX(${(left / this.total).toFixed(4)})`;
      const sec = Math.ceil(left / 1000);
      if (sec !== this.lastSec) {
        this.lastSec = sec;
        el.secs.textContent = sec;
        const low = sec <= 5 && left > 0;
        el.gauge.classList.toggle('is-low', low);
        if (low) sound.tick();
        if (sec === 5) announce('Five seconds of fuel left');
      }
      if (left <= 0) { this.raf = 0; const cb = this.onEnd; this.onEnd = null; cb && cb(); return; }
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  },
  stop() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; this.onEnd = null; },
  practice() {
    this.stop();
    el.gauge.classList.remove('is-low');
    el.gauge.classList.add('is-practice');
    el.fill.style.transform = 'scaleX(1)';
    el.secs.textContent = 'Practice, no fuel used';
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
  { want: 'safe', text: '<strong>Practice round.</strong> Pick a colour other people say, but not the obvious one. Try <strong>orange</strong>.' },
  { want: 'banned', text: 'Safe, because others said it. Now see what the crowd\'s favourite does. Type <strong>red</strong>.' },
  { want: 'deadend', text: 'In a real run that ends it on the spot. Last one: say something nobody says, like <strong>plaid</strong>.' },
];

let tut = null;

function startTutorial() {
  stopRunUI();
  tut = { step: 0 };
  show('question');
  el.district.textContent = 'Practice';
  el.count.textContent = 'No fuel used';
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
    el.feedback.innerHTML = signHTML('safe', res.answer, 'Safe. Others said it.');
    announce(`Safe. ${res.answer}. Others said it.`);
    sound.safe();
    W((w) => w.takeSideStreet());
  } else if (res.result === 'banned') {
    el.feedback.innerHTML = signHTML('banned', `#${res.rank} answer: ${res.answer}`, 'Top three. Gridlocked.');
    announce(`Gridlocked. ${res.answer} is the number ${res.rank} answer.`);
    sound.gridlock();
    flash();
  } else {
    el.feedback.innerHTML = signHTML('deadend', 'Dead end', "Nobody's said that. Try another.");
    announce("Dead end. Nobody's said that. Try another.");
    sound.deadend();
    shake();
    W((w) => w.deadEnd());
  }
  el.input.value = '';
  if (res.result !== want) {
    focusInput();
    return;
  }
  tut.step += 1;
  if (tut.step < TUT_STEPS.length) {
    setCallout(TUT_STEPS[tut.step].text);
    focusInput();
    return;
  }
  // Done: dead end seen.
  lockInput(true);
  el.skip.hidden = true;
  el.callout.classList.add('is-final');
  el.calloutText.innerHTML = 'A dead end costs time, not the run. That\'s the whole game: ten questions, and the fuel runs lower the further you get.';
  const btn = document.createElement('button');
  btn.className = 'btn btn--block';
  btn.type = 'button';
  btn.innerHTML = `<span>Start run #${runNumber}</span>`;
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
  $('start-title').textContent = `Run #${runNumber}`;
  $('start-go').querySelector('span').textContent = `Start run #${runNumber}`;
  $('start-date').textContent = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  $('start-go').focus({ preventScroll: true });
}

$('start-go').addEventListener('click', beginRun);
$('start-practice').addEventListener('click', startTutorial);

function beginRun() {
  stopRunUI();
  run = createRun({ questions });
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
  el.district.textContent = districtObj(districtFor(s.safeCount)).name;
  el.count.textContent = `Question ${s.index + 1} of ${questions.length}`;
  setPrompt(q.prompt);
  el.feedback.innerHTML = '';
  el.input.value = '';
  lockInput(false);
  renderProgress(s.safeCount, s.index);
  focusInput();
  announce(`Question ${s.index + 1}. ${q.prompt}. ${run.timeLimit()} seconds.`);
  timer.start(run.timeLimit(), onOutOfFuel);
}

async function runSubmit(value) {
  if (busy || !run || run.state.status !== 'playing') return;
  const q = run.current();
  const res = run.submit(value);
  if (res.result === 'empty') { shake(); focusInput(); return; }

  if (res.result === 'deadend') {
    el.feedback.innerHTML = signHTML('deadend', 'Dead end', "Nobody's said that. Try another.");
    announce("Dead end. Nobody's said that. Try another.");
    sound.deadend();
    shake();
    W((w) => w.deadEnd());
    el.input.value = '';
    focusInput();
    return;
  }

  busy = true;
  timer.stop();
  lockInput(true);

  if (res.result === 'banned') {
    el.feedback.innerHTML = signHTML('banned', `#${res.rank} answer: ${res.answer}`, 'Top three. Gridlocked.');
    announce(`Gridlocked. ${res.answer} is the number ${res.rank} answer. Run over.`);
    sound.gridlock();
    document.body.classList.add('is-gridlock');
    W((w) => w.gridlock());
    await wait(reducedMotion ? 900 : 1400);
    endRun(q);
    return;
  }

  // Safe
  el.feedback.innerHTML = signHTML('safe', res.answer, 'Safe. Others said it.');
  const sc = run.state.safeCount;
  announce(`Safe. ${res.answer}. ${sc} of ${questions.length}.`);
  sound.safe();
  renderProgress(sc, -1);
  await wait(reducedMotion ? 150 : 220);
  await Promise.resolve(W((w) => w.takeSideStreet()));
  if (!reducedMotion) await wait(120);

  if (res.status === 'escaped') {
    busy = false;
    W((w) => w.goToDistrict(districtIndex('openroad')));
    escapeCity();
    return;
  }
  if (res.districtChanged) {
    const d = districtObj(res.district);
    const p = Promise.resolve(W((w) => w.goToDistrict(districtIndex(d))));
    el.district.textContent = d.name;
    await Promise.all([districtMoment(d.name), p]);
  }
  busy = false;
  nextQuestion();
}

function onOutOfFuel() {
  if (!run || run.state.status !== 'playing') return;
  const q = run.current();
  busy = true;
  lockInput(true);
  safeCall(() => run.timeout());
  el.feedback.innerHTML = `<span class="sign sign--deadend"><span class="sign__word">Out of fuel.</span><span class="sign__note">The clock ran dry on this one.</span></span>`;
  announce('Out of fuel. Run over.');
  sound.gridlock();
  setTimeout(() => endRun(q), reducedMotion ? 900 : 1400);
}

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
  sound.escape();
  el.escapeRun.textContent = `Run #${runNumber}`;
  el.escape.hidden = false;
  announce('You left the city. All ten safe.');
  W((w) => w.escape());
  setTimeout(() => $('escape-title').focus({ preventScroll: true }), 300);
  el.escapeGo.onclick = () => {
    el.escape.hidden = true;
    showResults(summary, { justPlayed: true });
  };
}

/* ---------- Save and results ---------- */
function saveSummary(summary) {
  if (!canSave) return;
  safeCall(() => store.saveResult(runNumber, daily.dateKey, summary));
  chrome.refresh();
}

function endRun(caughtQuestion) {
  const summary = run.summary();
  saveSummary(summary);
  busy = false;
  showResults(summary, { justPlayed: true, caughtQuestion });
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

function normalizeSummary(raw) {
  // Saved results may be the summary itself or wrapped with metadata.
  const s = raw && raw.summary ? raw.summary : raw;
  return s || null;
}

function answerRows(summary) {
  const list = Array.isArray(summary.answers) ? summary.answers : [];
  if (!list.length) return '<p class="r-sub">No answers given.</p>';
  return `<ol class="r-answers">${list.map((a, i) => {
    const prompt = a.prompt || questions[a.index ?? a.questionIndex ?? i]?.prompt || '';
    const input = a.input ?? a.text ?? a.answer ?? '';
    const result = a.result || 'safe';
    const tag = result === 'safe'
      ? `<span class="tag tag--safe">${icons.check.replace('<svg', '<svg width="12" height="12"')} Safe</span>`
      : result === 'banned'
        ? `<span class="tag tag--banned">${icons.cross.replace('<svg', '<svg width="12" height="12"')} Top three${a.rank ? `, #${a.rank}` : ''}</span>`
        : result === 'timeout' || result === 'outoffuel'
          ? '<span class="tag tag--fuel">Out of fuel</span>'
          : '<span class="tag tag--deadend">Dead end</span>';
    return `<li>${prompt ? `<span class="q-text">${esc(prompt)}</span>` : ''}<span class="a-text">${esc(input || 'No answer')}</span>${tag}</li>`;
  }).join('')}</ol>`;
}

function showResults(rawSummary, { justPlayed = false, caughtQuestion = null } = {}) {
  stopRunUI();
  document.body.classList.remove('is-gridlock');
  const summary = normalizeSummary(rawSummary) || { safeCount: 0, status: 'gridlocked', answers: [] };
  const safeCount = summary.safeCount ?? 0;
  const total = summary.total ?? questions.length ?? 10;
  const dObj = summary.district ? districtObj(summary.district) : districtObj(districtFor(safeCount));
  const status = summary.status || 'gridlocked';
  const endedOn = summary.endedOn || null;
  const q = status === 'escaped' ? null : findQuestion(summary, caughtQuestion);
  W((w) => w.setDim(false));
  W((w) => w.goToDistrict(districtIndex(dObj), { instant: !justPlayed }));

  let caught = '';
  if (q) {
    const used = (q.used || []).map((u) => u.answer);
    const yourAnswer = endedOn && (endedOn.answer || endedOn.input);
    const safeSuggestions = used.filter((a) => !yourAnswer || a.toLowerCase() !== String(yourAnswer).toLowerCase()).slice(0, 4);
    const yours = status === 'gridlocked' && endedOn
      ? `<div class="r-caught__you"><p class="r-sub">You said</p><div class="sign-row">${signHTML('banned', `#${endedOn.rank || '?'} ${titleCase(endedOn.answer || endedOn.input)}`, 'Top three')}</div></div>`
      : status === 'outoffuel' ? '<div class="r-caught__you"><p class="r-sub">The fuel ran out before a safe answer.</p></div>' : '';
    caught = `<section class="r-panel r-caught" aria-labelledby="r-caught-h">
      <h2 class="r-h" id="r-caught-h">${status === 'outoffuel' ? 'Where the fuel ran out' : 'What caught you'}</h2>
      <p class="r-caught__q">${esc(q.prompt)}</p>
      ${yours}
      <p class="r-label">The top three, the jammed roads</p>
      <div class="sign-row">${(q.top3 || []).map((t, i) => signHTML('banned', `#${i + 1} ${t.answer}`)).join('')}</div>
      ${safeSuggestions.length ? `<p class="r-label">These would have been safe</p><div class="sign-row">${safeSuggestions.map((a) => signHTML('safe', a)).join('')}</div>` : ''}
    </section>`;
  }

  const streakNow = safeCall(() => store.streak(runNumber), 0) || 0;
  el.results.innerHTML = `
    <section class="r-panel r-head" aria-labelledby="r-title">
      <p class="r-run">Run <strong class="num">#${runNumber}</strong>${justPlayed ? '' : ', already driven today'}</p>
      <h1 class="r-title" id="r-title" tabindex="-1">${esc(headline(summary, dObj.name))}</h1>
      <dl class="r-stats">
        <div class="r-stat"><dt>Reached</dt><dd>${esc(dObj.name)}</dd></div>
        <div class="r-stat"><dt>Safe answers</dt><dd class="num">${safeCount}/${total}</dd></div>
        <div class="r-stat"><dt>Ended on</dt><dd>${status === 'escaped' ? 'Open Road' : status === 'outoffuel' ? 'Out of fuel' : 'Gridlock'}</dd></div>
      </dl>
      <div class="r-route">
        ${routeMapSVG({ safeCount, status })}
        <div class="r-route__ends" aria-hidden="true"><span>Downtown</span><span>Open Road</span></div>
      </div>
      <div class="r-actions">
        <button class="btn" type="button" id="r-share">${icons.share.replace('<svg', '<svg width="20" height="20"')}<span>Share your route</span></button>
        <span class="r-copied" id="r-copied" role="status" aria-live="polite"></span>
      </div>
    </section>

    ${caught}

    <section class="r-panel" aria-labelledby="r-ans-h">
      <h2 class="r-h" id="r-ans-h">Your answers</h2>
      ${answerRows(summary)}
    </section>

    <section class="r-panel r-next" aria-label="Next run">
      <div>
        <p class="r-sub">Next run in</p>
        <p class="r-next__time"><time class="num" id="r-countdown">0:00:00</time></p>
        <p class="r-done-note">One run a day. Streak: <span class="num">${streakNow}</span></p>
      </div>
      <a class="btn btn--quiet" href="/"><span>Back to the city</span></a>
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
    if (t) t.textContent = 'Ready now. Refresh for the new run.';
  });
  $('r-share').addEventListener('click', () => share(summary, streakNow));
  $('r-title').focus({ preventScroll: true });
  announce(headline(summary, dObj.name));
}

async function share(summary, streakNow) {
  const text = safeCall(() => shareText({ runNumber, summary, streak: streakNow }), `Detour #${runNumber}`);
  const msg = $('r-copied');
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
    msg.textContent = 'Copied. Paste it anywhere.';
  } catch {
    msg.textContent = 'Could not copy. Select the text below.';
    let pre = document.getElementById('r-share-text');
    if (!pre) {
      pre = document.createElement('pre');
      pre.id = 'r-share-text';
      pre.style.whiteSpace = 'pre-wrap';
      msg.closest('.r-actions').after(pre);
    }
    pre.textContent = `${text}\n${url}`;
  }
  msg.classList.add('is-on');
  setTimeout(() => msg.classList.remove('is-on'), 2600);
}

/* ---------- Boot ---------- */
function boot() {
  const saved = replay ? null : (canSave ? safeCall(() => store.getResult(runNumber), null) : null);
  if (saved) { showResults(saved, { justPlayed: false }); return; }
  const seen = safeCall(() => store.tutorialSeen(), false);
  if (!seen) startTutorial();
  else showStart();
}
worldReady.finally(() => {});
boot();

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
    getSettings: () => settings, setSettings: (p) => { settings = { ...settings, ...p }; },
  };
}
