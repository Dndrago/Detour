// Online features that are not live yet. Always labelled as example data.
// Ranking rule shown here matches js/game/percentile.js: furthest district first, then stars.
export const EXAMPLE_NOTE = 'Example numbers for now';
export const EXAMPLE_NOTE_RANKS = 'Example scores for now';

// Illustrative shape only: most drivers stall early, almost nobody leaves.
const EXAMPLE_SPREAD = [
  { id: 'downtown', share: 41 },
  { id: 'backstreets', share: 27 },
  { id: 'overpass', share: 16 },
  { id: 'tunnels', share: 10 },
  { id: 'pass', share: 5 },
  { id: 'openroad', share: 1 },
];

/**
 * compareChartHTML(districts, { youId }) -> figure with a horizontal bar chart.
 * One series, so no legend; values are labelled directly. "You" is amber.
 */
export function compareChartHTML(districts, { youId = null, title = 'How many people get' } = {}) {
  const max = Math.max(...EXAMPLE_SPREAD.map((d) => d.share));
  const rows = EXAMPLE_SPREAD.map((row) => {
    const d = districts.find((x) => x.id === row.id) || { minSafe: 0 };
    const name = d.minSafe === 10 ? 'All 10' : `${d.minSafe} or ${d.minSafe + 1}`;
    const you = row.id === youId;
    const w = Math.max(1.5, (row.share / max) * 100);
    return `<li class="bars__row${you ? ' is-you' : ''}" title="${name}: ${row.share}% of players (example)">
      <span class="bars__name">${name}</span>
      <span class="bars__track"><span class="bars__bar" style="--w:${w.toFixed(1)}%"></span></span>
      <span class="bars__val num">${you ? '<span class="bars__you">You</span> ' : ''}${row.share}%</span>
    </li>`;
  }).join('');
  return `<figure class="compare">
    <figcaption class="compare__head">
      <h3 class="compare__title">${title}</h3>
      <p class="example-label">${EXAMPLE_NOTE}</p>
    </figcaption>
    <ol class="bars" aria-label="${title}, example data">${rows}</ol>
  </figure>`;
}

const EXAMPLE_BOARD = [
  { driver: 'Player 4417', safe: 10, stars: 4 },
  { driver: 'Player 0832', safe: 9, stars: 5 },
  { driver: 'Player 2290', safe: 8, stars: 2 },
  { driver: 'Player 7051', safe: 7, stars: 3 },
  { driver: 'Player 1186', safe: 6, stars: 3 },
];

export function leaderboardHTML({ title = "Today's best scores", note = EXAMPLE_NOTE_RANKS } = {}) {
  return `<section class="board" aria-label="${title}, example data">
    <h3 class="board__title">${title}</h3>
    <p class="example-label">${note}</p>
    <table class="board__table">
      <thead><tr><th scope="col">Rank</th><th scope="col">Player</th><th scope="col" class="is-right">Score</th><th scope="col" class="is-right">Stars</th></tr></thead>
      <tbody>${EXAMPLE_BOARD.map((r, i) => `<tr><td class="num">${i + 1}</td><td>${r.driver}</td><td class="num is-right">${r.safe}/10</td><td class="num is-right">${r.stars}★</td></tr>`).join('')}</tbody>
    </table>
  </section>`;
}
