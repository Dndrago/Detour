// The results page's moving parts: your car overtaking the players you beat, and the board that turns over the top
// answers letter by letter. Any question can be picked from the numbered strip.
import { sound } from './sound.js';
import { wait } from './motion.js';
import { icons, roadIcons, ROAD_COPY, sized } from './icons.js';
import { formatOdds } from '../game/odds.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Runs fn once, when el is properly on screen. Straight away where that can't be watched. */
export function whenSeen(el, fn, share = 0.35) {
  if (typeof IntersectionObserver !== 'function') { fn(); return; }
  const o = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { o.disconnect(); fn(); } }, { threshold: share });
  o.observe(el);
}

/* ---------- The players you beat ---------- */

const LANES = [16, 44, 116, 144]; // yours is the empty one in the middle
const COLS = 25;

/** A hundred cars on a road, one for each 1% of players, and yours driving past them. */
export function crowdHTML() {
  const cars = [];
  for (let c = 0; c < COLS; c++) for (const [i, y] of LANES.entries()) cars.push(`<g class="crowd__car" transform="translate(${20 + c * 38.4} ${y})"><rect class="crowd__body" width="28" height="16" rx="5"/><rect class="crowd__roof" x="${7 + (i % 2)}" y="3" width="12" height="10" rx="2.5"/></g>`);
  return `<div class="crowd" aria-hidden="true"><svg viewBox="0 0 1000 176">
    <path class="crowd__lines" d="M0 88H1000"/>${cars.join('')}
    <g class="crowd__you"><path class="crowd__beam" d="M56 10 150 -12V56L56 34z"/><rect class="crowd__me" width="62" height="38" rx="13"/><path class="crowd__glass" d="M20 6h20q5 13 0 26H20q-4-13 0-26z"/><rect class="crowd__tail" x="0" y="6" width="5" height="8" rx="2"/><rect class="crowd__tail" x="0" y="24" width="5" height="8" rx="2"/></g>
  </svg></div>`;
}

/** Drives your car to `pct`, counting up as it passes people. Returns to(pct) so a real number can replace the estimate. */
export function wireCrowd(host, numberEl, { reduced = false } = {}) {
  const cars = [...host.querySelectorAll('.crowd__car')];
  const you = host.querySelector('.crowd__you');
  let at = 0, job = 0;
  const put = (v) => {
    at = v; const n = Math.round(v);
    numberEl.textContent = `${n}%`;
    cars.forEach((c, i) => c.classList.toggle('is-past', i < n));
    you.setAttribute('transform', `translate(${(12 + (v / 100) * 920).toFixed(1)} 69)`);
  };
  put(0);
  return (pct) => {
    const id = ++job; const from = at;
    if (reduced) { put(pct); return; }
    // A background tab gets no frames, so the right number is always put there in the end.
    const ms = Math.max(500, Math.abs(pct - from) * 26); const start = performance.now(); let last = Math.round(from);
    const frame = (now) => {
      if (id !== job) return;
      const k = Math.min(1, Math.max(0, (now - start) / ms)); const e = k < 0.5 ? 2 * k * k : 1 - ((2 - 2 * k) ** 2) / 2;
      put(from + (pct - from) * e);
      if (Math.floor(at / 4) !== Math.floor(last / 4)) { sound.climbTick(Math.floor(at / 10)); }
      last = at;
      if (k < 1) requestAnimationFrame(frame); else { host.classList.add('is-there'); }
    };
    requestAnimationFrame(frame);
    setTimeout(() => { if (id === job) { job++; put(pct); host.classList.add('is-there'); } }, ms + 400);
  };
}

/* ---------- The board ---------- */

/** One entry per question that was reached: what was said, how it went, and the top answers if they can be shown. */
export function questionsOf(view) {
  const { summary, caught } = view;
  const list = [];
  for (const a of summary.answers || []) {
    const id = a.questionId || a.prompt;
    let q = list.at(-1);
    if (!q || q.id !== id) { q = { id, prompt: a.prompt || '', kind: null, said: '', rank: null, tries: [], top: null }; list.push(q); }
    if (a.top) q.top = a.top;
    if (a.result === 'deadend') { q.tries.push(a.input ?? a.answer ?? ''); continue; }
    q.said = a.answer || a.input || ''; q.rank = a.rank || null; q.odds = a.odds; q.real = a.real;
    q.kind = a.result === 'safe' ? (ROAD_COPY[a.road] ? a.road : 'side') : a.result === 'timeout' || a.result === 'outoffuel' ? 'time' : a.result;
  }
  if (caught) {
    let q = list.at(-1);
    // Running out of time leaves no answer behind, so that question is added here.
    if (summary.status === 'outoffuel' && (!q || q.kind || q.prompt !== caught.prompt)) { q = { id: 'last', prompt: caught.prompt, said: '', rank: null, tries: [], top: null }; list.push(q); }
    if (q) { q.kind ||= 'time'; q.ended = true; if (!caught.hidden) { q.top = caught.top; q.safe = caught.safe; } }
  }
  return list.map((q) => ({ ...q, kind: q.kind || 'time', hidden: !!caught?.hidden }));
}

const isOut = (kind) => ['banned', 'trapped', 'time', 'missed'].includes(kind);
const SAY = { banned: 'top 3 answer', trapped: 'the trapped word', time: 'ran out of time', missed: 'no match', side: 'safe', close: 'just outside the top 3', alley: 'safe', secret: 'secret road' };
const mark = (kind) => (isOut(kind) ? sized(icons.cross, 13) : kind === 'close' ? sized(icons.star, 14) : kind === 'secret' ? sized(icons.goldStar, 14) : '');

/** Words broken into lines short enough to read as tiles. */
function linesOf(text, most) {
  const out = [];
  for (const w of String(text).toUpperCase().split(/\s+/).filter(Boolean)) {
    if (out.length && (out.at(-1).length + 1 + w.length) <= most) out[out.length - 1] += ` ${w}`; else out.push(w);
  }
  return out.length ? out : [''];
}

const LINE = 9; // letters on a line, unless one word is longer
/** The longest line across a question's words, so every tile on its board is the same size. */
const widest = (words) => Math.max(6, ...words.flatMap((w) => linesOf(w, LINE)).map((l) => l.length));

/** A word in letter tiles, read out as one word. `n` is the board's longest line. */
function tilesHTML(text, delay, n) {
  const lines = linesOf(text, LINE); let i = 0;
  return `<span class="word" style="--n:${n}"><span class="sr-only">${esc(text)}</span>${lines.map((l) => `<span class="word__line" aria-hidden="true">${[...l].map((ch) => (ch === ' ' ? '<i class="flap flap--gap"></i>' : `<i class="flap" style="--d:${delay + i++ * 38}ms">${esc(ch)}</i>`)).join('')}</span>`).join('')}</span>`;
}

/**
 * The board's HTML. `sets` is one or two runs at the same questions: [{ label, view }].
 * `total` draws the questions never reached as empty places. `foot` goes under the answers.
 */
export function boardHTML(sets, { banned = 3, foot = '' } = {}) {
  return `<section class="r-panel r-board" id="r-board-top" aria-labelledby="r-caught-h">
    <div class="r-board__head"><h2 class="r-h" id="r-caught-h">The top ${banned} answers</h2>
      ${sets.length > 1 ? `<div class="r-sets" role="group" aria-label="Which try">${sets.map((s, i) => `<button type="button" data-set="${i}">${s.label}</button>`).join('')}</div>` : ''}</div>
    <div class="r-strip" role="tablist" aria-label="Questions"></div>
    <div class="r-q" role="tabpanel" id="r-q" tabindex="0"></div>
    ${foot}
  </section>`;
}

/** Makes the board work. `total` is how many questions the game has, or null where it goes on for ever. */
export function wireBoard(host, sets, { total = 10, banned = 3, reduced = false, first = 0 } = {}) {
  const strip = host.querySelector('.r-strip'); const panel = host.querySelector('.r-q');
  let set = first, at = 0, list = [], turn = 0, seen = false;

  function rows(q, quick) {
    const gap = quick ? 130 : 620; const n = banned; const said = String(q.said).toLowerCase();
    if (!q.top) {
      return `<ol class="r-top is-shut" aria-label="Hidden for now">${Array.from({ length: n }, (_, i) => `<li><span class="r-top__n">${i + 1}</span><span class="word" style="--n:8" aria-hidden="true"><span class="word__line">${'<i class="flap"></i>'.repeat(8)}</span></span></li>`).join('')}</ol>`;
    }
    return `<ol class="r-top">${q.top.map((t, i) => {
      const yours = q.kind === 'banned' && (q.rank === i + 1 || t.toLowerCase() === said);
      const d = (q.top.length - 1 - i) * gap;
      return `<li class="${yours ? 'is-yours' : ''}" style="--row:${d}ms"><span class="r-top__n" aria-hidden="true">${i + 1}</span>${tilesHTML(t, d, size(q))}${yours ? `<span class="r-top__you" style="--d:${d + 420}ms">You said this</span>` : ''}</li>`;
    }).join('')}</ol>`;
  }
  // In Same Road the two players' words arrive together.
  const words = (q) => String(q.said).split(' / ').filter(Boolean);
  const size = (q) => Math.max(q.top ? 6 : 8, widest([...(q.top || []), ...words(q)]));
  function yours(q, quick) {
    const d = quick || !q.top ? 200 : 2000;
    const not = q.tries.length ? `<p class="r-q__not">Not on our list: ${q.tries.map(esc).join(', ')}</p>` : '';
    if (q.kind === 'time') return `<p class="r-q__time">You ran out of time.</p>${not}`;
    if (q.kind === 'banned' && q.top) return not;
    const note = q.kind === 'banned' ? `Number ${q.rank || 1} answer` : q.kind === 'trapped' ? 'The trapped word' : q.kind === 'missed' ? 'No match' : q.kind === 'secret' && q.odds ? `Secret road, ${q.real ? '' : 'est. '}${formatOdds(q.odds)}` : ROAD_COPY[q.kind].tag;
    return `<div class="r-said r-said--${isOut(q.kind) ? 'bad' : q.kind}"><p class="r-said__label">${words(q).length > 1 ? 'You each said' : 'You said'}</p>${words(q).map((w, i) => tilesHTML(w, d + i * 300, size(q))).join('')}<p class="r-said__note" style="--d:${d + 300}ms">${mark(q.kind)}${esc(note)}</p></div>${not}`;
  }

  function draw({ quick = true, still = false } = {}) {
    const q = list[at]; if (!q) return;
    const mine = ++turn; const said = words(q).map((w) => w.toLowerCase());
    const could = (q.safe || []).filter((w) => !said.includes(w.toLowerCase())).slice(0, 4);
    strip.querySelectorAll('[role=tab]').forEach((b, i) => { b.setAttribute('aria-selected', String(i === at)); b.tabIndex = i === at ? 0 : -1; });
    panel.setAttribute('aria-labelledby', `r-tab-${at}`);
    panel.className = `r-q${still ? ' is-face-down' : reduced ? '' : ' is-turning'}`;
    panel.innerHTML = `<p class="r-q__prompt">${esc(q.prompt)}</p>${rows(q, quick)}${yours(q, quick)}${could.length ? `<div class="r-could"><p class="r-said__label">You could have said</p><ul>${could.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>` : ''}`;
    if (still || reduced || !q.top) return;
    if (quick) { sound.submit(); return; }
    // One thud for each answer, the most popular last.
    q.top.forEach((_, i) => wait(i * 620 + 160).then(() => { if (mine === turn) sound.thud(i === q.top.length - 1); }));
  }
  function load(n) {
    set = n; list = questionsOf(sets[n].view);
    host.querySelectorAll('[data-set]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === n)));
    const empty = total ? Math.max(0, total - list.length) : 0;
    strip.innerHTML = list.map((q, i) => `<button type="button" role="tab" id="r-tab-${i}" aria-controls="r-q" class="r-stop r-stop--${isOut(q.kind) ? 'bad' : q.kind}" style="--i:${i}" aria-label="Question ${i + 1}, ${SAY[q.kind]}">${i + 1}</button>`).join('') + '<span class="r-stop r-stop--none" aria-hidden="true"></span>'.repeat(empty);
    const end = list.findIndex((q) => q.ended); at = end >= 0 ? end : 0;
  }

  strip.addEventListener('click', (e) => { const b = e.target.closest('[role=tab]'); if (!b) return; at = [...strip.querySelectorAll('[role=tab]')].indexOf(b); seen = true; draw(); });
  strip.addEventListener('keydown', (e) => {
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: list.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault(); at = (to + list.length) % list.length; seen = true; draw(); strip.querySelector('[aria-selected=true]').focus();
  });
  host.querySelector('.r-sets')?.addEventListener('click', (e) => { const b = e.target.closest('[data-set]'); if (!b) return; load(Number(b.dataset.set)); seen = true; draw(); });

  load(first);
  if (!list.length) { host.hidden = true; return; }
  strip.classList.toggle('is-filling', !reduced);
  draw({ still: !reduced });
  if (!reduced) whenSeen(panel, () => { if (!seen) draw({ quick: false }); }, 0.4);
}

/* ---------- Your games ---------- */

/** What this browser remembers of your daily games: { played, streak, best, average, counts[0..10] }, or null before the first. */
export function historyOf(profile, streak = 0) {
  const runs = Object.entries(profile?.results || {}).map(([n, r]) => [Number(n), Math.max(0, Math.min(10, Number(r.summary?.safeCount) || 0))]).sort((a, b) => a[0] - b[0]);
  if (!runs.length) return null;
  const counts = Array(11).fill(0); let best = 0, row = 0, last = null;
  for (const [n, safe] of runs) { counts[safe]++; row = last === n - 1 ? row + 1 : 1; best = Math.max(best, row); last = n; }
  return { played: runs.length, streak, best, average: runs.reduce((t, r) => t + r[1], 0) / runs.length, counts };
}

/** Your numbers, and a column for each score you've had. `today` is the score to pick out. */
export function historyHTML(h, today = null, { title = 'Your games' } = {}) {
  const most = Math.max(...h.counts);
  const fig = (n, label) => `<div><dd class="num">${n}</dd><dt>${label}</dt></div>`;
  return `<section class="${title ? 'r-panel ' : ''}r-you"${title ? ' aria-labelledby="r-you-h"' : ''}>
    ${title ? `<h2 class="r-h" id="r-you-h">${title}</h2>` : ''}
    <dl class="r-figs">${fig(h.played, h.played === 1 ? 'Game' : 'Games')}${fig(h.streak, 'Day streak')}${fig(h.best, 'Best streak')}${fig(h.average.toFixed(1).replace(/\.0$/, ''), 'Average')}</dl>
    <ol class="r-cols" aria-label="How often you've had each score">${h.counts.map((c, i) => `<li class="${i === today ? 'is-today' : ''}${c ? '' : ' is-empty'}" style="--h:${(c / most).toFixed(3)};--i:${i}"><span class="r-cols__n num" aria-hidden="true">${c || ''}</span><span class="r-cols__bar" aria-hidden="true"></span><span class="r-cols__x num" aria-hidden="true">${i}</span><span class="sr-only">${i} out of 10: ${c} ${c === 1 ? 'time' : 'times'}</span></li>`).join('')}</ol>
  </section>`;
}
