// Inline SVG icons, stroke-based, 24px grid. currentColor throughout.
const wrap = (d, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra}>${d}</svg>`;

const STAR = 'M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z';

export const icons = {
  // A road curving away: streak of days driven
  streak: wrap('<path d="M7 21c0-5 10-6 10-11a5 5 0 0 0-10 0"/><path d="M12 3v2"/><circle cx="7" cy="10" r="1.2" fill="currentColor"/>'),
  help: wrap('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.8"/><circle cx="12" cy="17.3" r="0.6" fill="currentColor"/>'),
  settings: wrap('<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h4"/><path d="M12 17h8"/><circle cx="10" cy="17" r="2"/>'),
  close: wrap('<path d="M6 6l12 12M18 6L6 18"/>'),
  check: wrap('<path d="M5 12.5l4.5 4.5L19 7"/>'),
  cross: wrap('<path d="M6 6l12 12M18 6L6 18"/>'),
  share: wrap('<path d="M12 15V3"/><path d="M7.5 7.5L12 3l4.5 4.5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>'),
  fuel: wrap('<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M3 21h12"/><path d="M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/><path d="M7 7h4"/>'),
  sun: wrap('<circle cx="12" cy="15" r="4"/><path d="M3 19h18M12 6v2M5.6 9.6l1.4 1.4M18.4 9.6 17 11"/>'),
  soundOn: wrap('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>'),
  soundOff: wrap('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),
  map: wrap('<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'),
  play: wrap('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>'),
  loop: wrap('<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 3.5v5h-5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20.5v-5h5"/>'),
  // Stars: filled, so they read at 12px.
  star: wrap(`<path d="${STAR}" fill="currentColor" stroke="none"/>`),
  goldStar: wrap(`<path d="${STAR}" fill="var(--gold)" stroke="var(--secret)" stroke-width="1.6"/>`),
};

/** Small icon for each road kind. Shape differs per kind, so colour is never the only cue. */
export const roadIcons = {
  close: icons.star,
  side: wrap('<path d="M7 21v-8a5 5 0 0 1 5-5h6"/><path d="M15 5l3 3-3 3"/>'),
  alley: wrap('<path d="M10 21c0-3.5 5-3.5 5-7s-5-3.5-5-7 2-4 2-4"/>'),
  secret: wrap('<path d="M3 20h3c6 0 6-11 15-11"/><path d="M17 2.5v3.5M15.25 4.25h3.5"/><path d="M11 3v2M10 4h2" stroke-width="1.6"/>'),
};

/** Words for each road kind: the feedback line, the short tag, and a screen-reader phrase. */
export const ROAD_COPY = Object.freeze({
  close: { line: 'Just outside the top 3. You get a star.', tag: 'Just outside top 3', say: 'Just outside the top 3. You get a star.' },
  side: { line: 'Safe', tag: 'Safe', say: '' },
  alley: { line: 'Safe. Not many people say that.', tag: 'Uncommon', say: 'Not many people say that.' },
  secret: { line: 'Secret road. You get a gold star.', tag: 'Secret road', say: 'Secret road. You get a gold star.' },
});

/** An icon resized for inline use. */
export const sized = (svg, px) => svg.replace('<svg', `<svg width="${px}" height="${px}"`);
