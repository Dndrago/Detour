// Answer reveals that sit in the feedback area: the split roads, the climb, the crash, and the rare jumpscare.
// Each returns a Promise that resolves when its beat is over. All of them hide the result until the last moment.

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const short = (s, n = 10) => { const t = String(s ?? ''); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

const ROAD_X = [34, 97, 160, 223, 286];

/**
 * Split roads: five roads fork ahead, you take one. Three of them are the top three answers and turn red
 * one at a time. Yours is decided on the last beat: it either stays open or is one of the three.
 * opts: { word, top3: string[] (3 names), caughtRank: 1|2|3|null, kind: 'side'|'alley'|'secret'|..., reduced }
 */
export async function splitRoads(host, { word, top3 = [], caughtRank = null, kind = 'side', reduced = false, onThud = () => {} } = {}) {
  const mine = Math.floor(Math.random() * 5);
  const others = shuffle([0, 1, 2, 3, 4].filter((k) => k !== mine));
  // Which roads are the top three: if you're caught, yours is one of them.
  const label = new Array(5).fill(null);
  const red = [];
  if (caughtRank) {
    label[mine] = { text: `#${caughtRank} ${top3[caughtRank - 1] || word}`, rank: caughtRank };
    const rest = [1, 2, 3].filter((r) => r !== caughtRank);
    rest.forEach((r, k) => { label[others[k]] = { text: `#${r} ${top3[r - 1] || ''}`, rank: r }; red.push(others[k]); });
    red.push(mine);
  } else {
    [1, 2, 3].forEach((r, k) => { label[others[k]] = { text: `#${r} ${top3[r - 1] || ''}`, rank: r }; red.push(others[k]); });
  }
  const path = (k) => `M160 150 C160 112 ${ROAD_X[k]} 92 ${ROAD_X[k]} 22`;
  const wrap = document.createElement('div');
  wrap.className = `split${reduced ? ' is-still' : ''}`;
  wrap.setAttribute('aria-hidden', 'true');
  wrap.innerHTML = `<svg viewBox="0 0 320 156" class="split__svg">
    ${ROAD_X.map((x, k) => `<path class="split__road${k === mine ? ' is-mine' : ''}" data-k="${k}" d="${path(k)}" pathLength="100"/>`).join('')}
    <circle class="split__car" r="6" cx="160" cy="150"/>
  </svg>
  <div class="split__labels">${ROAD_X.map((x, k) => `<span class="split__label${k === mine ? ' is-mine' : ''}" data-k="${k}" style="left:${(x / 320) * 100}%;--lift:${k % 2 ? 1 : 0}">${esc(k === mine ? short(word) : '')}</span>`).join('')}</div>`;
  host.prepend(wrap);
  const roads = [...wrap.querySelectorAll('.split__road')];
  const labels = [...wrap.querySelectorAll('.split__label')];
  const car = wrap.querySelector('.split__car');
  const minePath = roads[mine];
  const total = minePath.getTotalLength();

  // The car drives up your road while the others turn red.
  let carT = 0;
  let carTarget = 0.62;
  let raf = 0;
  const t0 = performance.now();
  const drive = () => {
    carT += (carTarget - carT) * 0.08;
    const pt = minePath.getPointAtLength(total * carT);
    car.setAttribute('cx', pt.x); car.setAttribute('cy', pt.y);
    if (performance.now() - t0 < 4000) raf = requestAnimationFrame(drive);
  };
  if (!reduced) raf = requestAnimationFrame(drive);
  else { const pt = minePath.getPointAtLength(total * 0.62); car.setAttribute('cx', pt.x); car.setAttribute('cy', pt.y); }

  const goRed = (k) => { roads[k].classList.add('is-red'); labels[k].classList.add('is-red'); if (k !== mine) labels[k].textContent = `#${label[k].rank}`; };
  const beat = reduced ? 260 : 420;
  await wait(reduced ? 120 : 320);
  goRed(red[0]); onThud(false);
  await wait(beat);
  goRed(red[1]); onThud(false);
  await wait(beat + (reduced ? 0 : 260)); // the held breath before your road
  onThud(!!caughtRank);
  if (caughtRank) {
    goRed(mine);
    labels[mine].textContent = `#${caughtRank} ${short(word, 8)}`;
    car.classList.add('is-red');
    carTarget = carT; // stops dead
  } else {
    goRed(red[2]);
    roads[mine].classList.add(kind === 'secret' ? 'is-secret' : 'is-open');
    labels[mine].classList.add('is-open');
    car.classList.add('is-open');
    carTarget = 1;
  }
  await wait(reduced ? 300 : 520);
  cancelAnimationFrame(raf);
  return wrap;
}

/**
 * The climb: your word rises up the popularity board, slowing near the top three.
 * It stops at its real place: below the line you're safe, above it you're caught.
 * opts: { word, rows: string[] (names by rank, index 0 = #1), finalRank: number (1-based), cut (how many are banned), reduced }
 */
export async function climb(host, { word, rows = [], finalRank, cut = 3, reduced = false, onTick = () => {} } = {}) {
  const n = Math.max(finalRank + 1, Math.min(8, Math.max(rows.length, 6)));
  // Until the last beat the rows from 1st down to 4th (or your place, if lower) show ???, so the board never
  // gives your place away and never shows a wrong top three. Rows below that are already true.
  const hidden = Math.max(finalRank, cut + 1);
  const truth = Array.from({ length: n }, (_, k) => (k + 1 === finalRank ? '' : rows[k] || ''));
  const others = truth.map((t, k) => (k < hidden ? '???' : t));
  const wrap = document.createElement('div');
  wrap.className = `climb${reduced ? ' is-still' : ''}`;
  wrap.setAttribute('aria-hidden', 'true');
  wrap.style.setProperty('--rows', n);
  wrap.style.setProperty('--cut', cut);
  wrap.innerHTML = `<ol class="climb__board">${truth.map((_, k) => `<li class="climb__row${k < cut ? ' is-top' : ''}" data-rank="${k + 1}"><span class="climb__rank num">${k + 1}</span><span class="climb__name">${esc(short(others[k] || '', 16))}</span></li>`).join('')}</ol>
    <span class="climb__line"><span>${cut === 5 ? 'Top five' : 'Top three'}</span></span>
    <span class="climb__chip"><span class="climb__chip-rank num"></span>${esc(short(word, 14))}</span>`;
  host.prepend(wrap);
  const chip = wrap.querySelector('.climb__chip');
  const chipRank = wrap.querySelector('.climb__chip-rank');
  let shownRank = -1;
  const place = (r) => {
    chip.style.setProperty('--r', r);
    const rr = Math.round(r);
    if (rr !== shownRank) { if (shownRank !== -1) onTick(n - rr); shownRank = rr; }
    chipRank.textContent = `${rr}`;
  };
  const startR = n + 0.6;
  place(startR);
  const hover = Math.max(finalRank, cut + 1); // everyone near the top hangs at the first safe place before the last move
  const crawl = (from, to, ms, ease) => new Promise((resolve) => {
    if (reduced) { place(to); resolve(); return; }
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      place(from + (to - from) * ease(k));
      if (k < 1) requestAnimationFrame(step); else resolve();
    };
    requestAnimationFrame(step);
  });
  const outQuart = (k) => 1 - (1 - k) ** 4;
  await wait(reduced ? 100 : 200);
  await crawl(startR, hover, reduced ? 0 : 1700, outQuart);
  wrap.classList.add('is-tense');
  await wait(reduced ? 200 : 650);
  if (finalRank < hover) {
    await crawl(hover, finalRank, reduced ? 0 : 280 + (hover - finalRank) * 120, (k) => k * k);
    wrap.classList.add('is-caught');
  } else {
    if (!reduced) { await crawl(hover, hover - 0.35, 160, (k) => k); await crawl(hover - 0.35, hover, 220, outQuart); }
    wrap.classList.add('is-safe');
  }
  wrap.classList.remove('is-tense');
  // Your word takes its place; everyone below it moves down one.
  wrap.querySelectorAll('.climb__name').forEach((el, k) => { el.textContent = short(truth[k], 16); });
  await wait(reduced ? 300 : 650);
  return wrap;
}

/** The crash for an answer nobody gave: a bonk, skid marks and stars, gone in under a second. */
export function crashFx(host, { reduced = false } = {}) {
  host.querySelector('.crash')?.remove();
  const el = document.createElement('div');
  el.className = `crash${reduced ? ' is-still' : ''}`;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<span class="crash__burst"></span><span class="crash__word">Bonk!</span>
    <span class="crash__star s1">★</span><span class="crash__star s2">★</span><span class="crash__star s3">★</span>`;
  host.prepend(el);
  setTimeout(() => el.remove(), reduced ? 700 : 1100);
}

/**
 * The rare jumpscare. First the fake-out: the game goes dark and silent, two far-off headlights creep closer
 * and go out. A held breath. Then a truck fills the screen with its horn blaring, and the picture shakes.
 * No gore and no strobing: one dark-to-bright jump, then it fades. Tap to skip at any point. Resolves when gone.
 * sounds: { quiet(ms), hit() }. `fakeout: false` skips straight to the truck.
 */
export function jumpscare({ quiet = () => {}, hit = () => {}, word = 'Gotcha.', fakeout = true } = {}) {
  return new Promise((resolve) => {
    const el = document.createElement('div');
    el.className = 'scare';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `<div class="scare__far"><span></span><span></span></div>
      <div class="scare__truck">
        <span class="scare__cab"></span>
        <span class="scare__lamp l"></span><span class="scare__lamp r"></span>
        <span class="scare__grille"></span><span class="scare__bumper"></span>
      </div>
      <p class="scare__word"></p>`;
    el.querySelector('.scare__word').textContent = word;
    document.body.appendChild(el);
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    let over = false;
    const done = () => {
      if (over) return;
      over = true;
      timers.forEach(clearTimeout);
      el.classList.add('is-out');
      setTimeout(() => { el.remove(); resolve(); }, 420);
    };
    const QUIET = fakeout ? 2300 : 60;
    if (!fakeout) el.style.transition = 'none';
    requestAnimationFrame(() => el.classList.add('is-dark'));
    if (fakeout) {
      quiet(QUIET);
      at(400, () => el.classList.add('is-far'));      // two pinpricks of light, far down the road
      at(1700, () => el.classList.add('is-gone'));    // ...and they go out
    }
    at(QUIET, () => { el.classList.add('is-hit'); hit(); });
    at(QUIET + 1900, () => el.classList.add('is-word'));
    at(QUIET + 3400, done);
    el.addEventListener('click', done);
  });
}
