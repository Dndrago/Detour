// "How you compare" and today's leaderboard, from real players. The chart shows example numbers, labelled, until
// enough people have played. The leaderboard only ever shows players who asked to be on it.
import { getScores, showPlate, removePlate, reportPlate } from '../net.js';
import { announce } from './announce.js';
import { prefersReducedMotion } from './motion.js';
import { whenSeen } from './results.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Illustrative shape only: most players stop early, almost nobody gets all ten.
const EXAMPLE_SPREAD = [
  { id: 'downtown', share: 41 },
  { id: 'backstreets', share: 27 },
  { id: 'overpass', share: 16 },
  { id: 'tunnels', share: 10 },
  { id: 'pass', share: 5 },
  { id: 'openroad', share: 1 },
];

/**
 * A horizontal bar chart of how many players get how far. `spread` is the server's, or null for the example.
 * One series, so no legend; values are labelled directly. Each bar is a queue of cars, and "You" is amber.
 */
export function compareChartHTML(districts, { youId = null, title = 'How many people get', spread = null } = {}) {
  const shares = spread?.shares || EXAMPLE_SPREAD;
  const max = Math.max(1, ...shares.map((d) => d.share));
  const kind = spread ? '' : ' (example)';
  const rows = shares.map((row) => {
    const d = districts.find((x) => x.id === row.id) || { minSafe: 0 };
    const name = d.minSafe === 10 ? 'All 10' : `${d.minSafe} or ${d.minSafe + 1}`;
    const you = row.id === youId;
    const w = Math.max(1.5, (row.share / max) * 100);
    return `<li class="bars__row${you ? ' is-you' : ''}" style="--i:${shares.indexOf(row)}" title="${name}: ${row.share}% of players${kind}">
      <span class="bars__name">${name}</span>
      <span class="bars__track"><span class="bars__bar" style="--w:${w.toFixed(1)}%"></span></span>
      <span class="bars__val num">${you ? '<span class="bars__you">You</span> ' : ''}${row.share}%</span>
    </li>`;
  }).join('');
  const note = spread ? `${spread.players.toLocaleString('en-GB')} players ${spread.today ? 'today' : 'yesterday'}` : 'Example numbers for now';
  return `<figure class="compare">
    <figcaption class="compare__head">
      <h3 class="compare__title">${title}</h3>
      <p class="${spread ? 'compare__sub' : 'example-label'}">${note}</p>
    </figcaption>
    <ol class="bars" aria-label="${title}${spread ? '' : ', example data'}">${rows}</ol>
  </figure>`;
}

const FLAG = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 15V1.5M3 2h9l-2 3.2L12 8.5H3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>';

/** `scores` from the server, null while loading, or false when it couldn't be reached. `mine` is the name on this device. */
export function leaderboardHTML(scores, { mine = null, joinable = false } = {}) {
  const rows = scores?.board || [];
  const table = rows.length
    ? `<table class="board__table">
      <thead><tr><th scope="col">Rank</th><th scope="col">Player</th><th scope="col" class="is-right">Score</th><th scope="col" class="is-right">Stars</th><th scope="col"><span class="sr-only">Report</span></th></tr></thead>
      <tbody>${rows.map((r) => `<tr class="${r.you ? 'is-you' : ''}${r.rank <= 3 ? ' is-top' : ''}"><td class="num">${r.rank}</td><td><span class="board__plate${r.gold ? ' is-gold' : ''}">${esc(r.plate)}</span>${r.you ? ' <span class="bars__you">You</span>' : ''}</td><td class="num is-right">${r.safe}/10</td><td class="num is-right">${r.stars}★</td><td class="board__flag">${r.you ? '' : `<button type="button" class="flag-btn" data-report="${esc(r.plate)}" aria-label="Report the name ${esc(r.plate)}">${FLAG}</button>`}</td></tr>`).join('')}</tbody>
    </table>`
    : `<p class="board__empty">${scores === null ? 'Loading…' : scores === false ? "Can't load the leaderboard. Check your internet." : 'No names yet today.'}</p>${scores ? `<ol class="board__places" aria-hidden="true">${[1, 2, 3, 4, 5].map((n) => `<li style="--i:${n}"><b class="num">${n}</b><i></i></li>`).join('')}</ol>` : ''}`;
  return `<section class="board" aria-label="Today's best scores">
    <h3 class="board__title">Today's best scores</h3>
    ${table}
    ${scores && joinable ? joinHTML(scores.you, mine) : ''}
  </section>`;
}

function joinHTML(you, mine) {
  if (!you.done) return '';
  if (you.plate?.hidden) return `<div class="board__join"><p>Other players reported your name, so it's hidden.</p><button class="btn btn--quiet" type="button" data-join="new"><span>Pick a new name</span></button></div>`;
  if (you.plate) return `<div class="board__join"><p>You're on the leaderboard as ${esc(you.plate.name)}.</p><button class="link-btn" type="button" data-leave>Take my name off</button></div>`;
  return `<div class="board__join"><p>Only players who add their name are listed.</p><button class="btn btn--quiet" type="button" data-join="${mine ? 'add' : 'new'}"><span>${mine ? `Add ${esc(mine)}` : 'Add your name'}</span></button></div>`;
}

/* ---------- Asking first ---------- */

const YOUNG_KEY = 'swerved:ask-parent';
const read = () => { try { return localStorage.getItem(YOUNG_KEY) === '1'; } catch { return false; } };
const remember = () => { try { localStorage.setItem(YOUNG_KEY, '1'); } catch { /* ask again next time */ } };

/** Asks before a name is shown to anyone. Resolves with 'self', 'parent' or null. */
function askToShow(name) {
  return new Promise((resolve) => {
    const d = document.createElement('dialog');
    d.className = 'sheet name-sheet';
    d.setAttribute('aria-labelledby', 'show-title');
    const finish = (v) => { if (d.open) d.close(); d.remove(); resolve(v); };
    const first = () => {
      d.innerHTML = `<div class="sheet__inner">
        <h2 id="show-title" tabindex="-1">Show ${esc(name)} on the leaderboard?</h2>
        <p class="name-sheet__line">Everyone who opens the site can see this name and your score. Don't use your real name.</p>
        <p class="name-sheet__label">How old are you?</p>
        <div class="name-sheet__acts">
          <button class="btn btn--quiet" type="button" data-age="under"><span>Under 13</span></button>
          <button class="btn btn--quiet" type="button" data-age="over"><span>13 or over</span></button>
          <button class="link-btn" type="button" data-no>Don't show it</button>
        </div>
      </div>`;
    };
    const parent = () => {
      d.innerHTML = `<form class="sheet__inner">
        <h2 id="show-title" tabindex="-1">Ask a parent or guardian</h2>
        <p class="name-sheet__line">Show them this. Everyone who opens the site will be able to see the name ${esc(name)} and your score. You can take it off at any time.</p>
        <label class="name-sheet__tick"><input type="checkbox" required> <span>I'm their parent or guardian, and I agree.</span></label>
        <div class="name-sheet__acts">
          <button class="btn btn--block" type="submit"><span>Show the name</span></button>
          <button class="link-btn" type="button" data-no>Don't show it</button>
        </div>
      </form>`;
      d.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); if (d.querySelector('input').checked) finish('parent'); });
    };
    d.addEventListener('click', (e) => {
      const age = e.target.closest('[data-age]')?.dataset.age;
      if (age === 'over') finish('self');
      else if (age === 'under') { remember(); parent(); d.querySelector('h2').focus(); }
      else if (e.target.closest('[data-no]')) finish(null);
    });
    d.addEventListener('cancel', (e) => { e.preventDefault(); finish(null); });
    if (read()) parent(); else first();
    document.body.appendChild(d);
    d.showModal();
    d.querySelector('h2').focus();
  });
}

/* ---------- On the page ---------- */

/**
 * Fills the chart and the leaderboard, and keeps them up to date.
 * `name()` is the name on this device; `pickName()` opens the name sheet. Both only where a player can join.
 */
export function mountScores({ compare, board, districts, youId = null, title, name = () => null, pickName = null, onScores = () => {} }) {
  let scores = null;
  const drawBoard = () => { board.innerHTML = leaderboardHTML(scores, { mine: name(), joinable: !!pickName }); };
  // The queues grow the first time they're seen, and not again when the real numbers land.
  if (compare && !prefersReducedMotion()) { compare.classList.add('will-move'); whenSeen(compare, () => compare.classList.add('is-moving'), 0.35); }
  const load = async () => {
    try { scores = await getScores(); } catch { scores = false; }
    drawBoard();
    if (scores) { if (compare) compare.innerHTML = compareChartHTML(districts, { youId, title, spread: scores.spread }); onScores(scores); }
  };
  const say = (text) => {
    announce(text);
    const p = board.querySelector('.board__join p');
    if (p) p.textContent = text;
  };
  board.addEventListener('click', async (e) => {
    const flag = e.target.closest('[data-report]');
    if (flag) {
      if (!flag.classList.contains('is-sure')) {
        flag.classList.add('is-sure'); flag.textContent = 'Report?'; flag.setAttribute('aria-label', `Report ${flag.dataset.report}? Press again to report.`);
        return;
      }
      flag.disabled = true;
      try { await reportPlate(flag.dataset.report); flag.textContent = 'Reported'; announce('Name reported. Thank you.'); } catch (err) { flag.disabled = false; flag.textContent = 'Try again'; say(err.message); }
      return;
    }
    const b = e.target.closest('[data-join], [data-leave]');
    if (!b) return;
    b.disabled = true;
    try {
      if (b.matches('[data-leave]')) { await removePlate(); await load(); announce('Your name is off the leaderboard.'); return; }
      const picked = b.dataset.join === 'new' ? await pickName() : name();
      if (!picked) return;
      // A player who is already on (their old name was hidden) has agreed before.
      const ok = scores.you.plate ? undefined : await askToShow(picked);
      if (ok === null) return;
      await showPlate(picked, ok);
      await load();
      announce(`${picked} is on the leaderboard.`);
    } catch (err) {
      drawBoard();
      say(err.message);
      const again = board.querySelector('[data-join]');
      if (again && (err.code === 'name_taken' || err.code === 'bad_name')) { again.dataset.join = 'new'; again.querySelector('span').textContent = 'Pick another name'; }
    } finally { b.disabled = false; }
  });
  if (compare) compare.innerHTML = compareChartHTML(districts, { youId, title });
  drawBoard();
  load();
  return { reload: load, current: () => scores };
}
