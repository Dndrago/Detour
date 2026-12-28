// The tutorial: six captions over a drive through the 3D city, straight after the opening. Each one waits for Next.
// It has a city of its own (js/world), loaded only when the tutorial plays.
import { prefersReducedMotion } from './motion.js';
import { roadIcons } from './icons.js';

const sign = (kind, word, note) => `<span class="sign sign--${kind}"><span class="sign__word">${word}</span>${note ? `<span class="sign__note">${note}</span>` : ''}</span>`;
const roadNote = (kind, text) => `<span class="sign__road road--${kind}"><span class="road-ico">${roadIcons[kind]}</span>${text}</span>`;

// Each card is its own scene along one drive: a district to drive on to (0 Downtown ... 5 Open Road), a colour grade, and what the city acts out.
const CARDS = [
  {
    stop: 0, scene: 'crowd', act: null,
    title: 'Everyone gets the same question.',
    art: '<div class="tour-q">Name a pizza topping</div>',
  },
  {
    stop: 1, scene: 'side', act: 'side',
    title: 'Give an answer other people gave.',
    art: sign('safe', 'Pineapple', roadNote('side', 'Safe')),
  },
  {
    stop: 2, scene: 'gridlock', act: 'gridlock',
    title: 'Say a top 3 answer and you\'re out.',
    art: sign('banned', '#1 Pepperoni', 'Top 3 answer'),
  },
  {
    stop: 3, scene: 'close', act: 'close',
    title: 'Answers just outside the top 3 earn a star.',
    art: sign('safe', 'Ham', roadNote('close', 'You get a star')),
  },
  {
    stop: 4, scene: 'secret', act: 'secret',
    title: 'A few rare answers open a secret road.',
    art: sign('safe tour-secret', 'Haggis', roadNote('secret', 'You get a gold star')),
  },
  {
    stop: 5, scene: 'dawn', act: 'escape',
    title: 'You get 10 questions, with a timer on each.',
    text: 'New questions every day.',
    final: true,
  },
];
const CUT_MS = 260; // veil in, cut to the next scene, veil out; captions never move on by themselves
const ACT_DELAY_MS = 250; // let the card land before the city acts it out
const TAP_GUARD_MS = 450; // ignore a second tap this soon after a card appears (stops double taps skipping a card)

/** The city the tutorial drives through. Null if this device can't show it: the captions still work. */
async function loadCity(host, reduced) {
  const canvas = document.createElement('canvas'); canvas.className = 'tour__city'; host.prepend(canvas);
  try {
    const { createWorld } = await import('../world/world.js');
    const world = await createWorld(canvas, { mode: 'home', reducedMotion: reduced });
    if (world) return world;
  } catch (e) { console.warn('[detour] the tutorial city could not load', e); }
  canvas.remove(); return null;
}

/**
 * Play the tutorial.
 * `skipHref`: where Skip goes (null = just close the tour). Resolves when it ends.
 */
export function playTour({ playHref = './play.html', skipHref = null } = {}) {
  const reduced = prefersReducedMotion();
  return new Promise((resolve) => {
    const prevFocus = document.activeElement;
    const root = document.createElement('section');
    root.className = `tour${reduced ? ' is-still' : ''}`;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Tutorial');
    root.innerHTML = `
      <div class="tour__grade" aria-hidden="true"></div>
      <div class="tour__shade" aria-hidden="true"></div>
      <div class="tour__veil is-on" aria-hidden="true"></div>
      <div class="tour__top">
        <ol class="tour__steps" aria-hidden="true">${CARDS.map(() => '<li><span></span></li>').join('')}</ol>
        <button class="tour__skip" type="button" data-skip>Skip</button>
      </div>
      <div class="tour__stage" data-stage>
        <article class="tour-card" data-card tabindex="-1" aria-live="polite"></article>
      </div>`;
    document.body.appendChild(root);
    document.body.classList.add('is-touring');

    const card = root.querySelector('[data-card]');
    const steps = [...root.querySelectorAll('.tour__steps li')];
    let i = -1;
    let shownAt = 0;
    let ended = false;
    let world = null;
    const city = loadCity(root, reduced).then((w) => { world = w; root.classList.toggle('has-city', !!w); if (ended) { w?.dispose?.(); return; } if (!w) root.querySelector('.tour__veil').classList.remove('is-on'); });

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    let sceneToken = 0;

    // Drive on to card n's district and act out its caption. Forward is one continuous drive;
    // going Back fades to the earlier scene. A newer scene cancels an older one.
    let shown = -1;
    async function stage(n) {
      const c = CARDS[n];
      const token = ++sceneToken;
      const back = n < shown;
      shown = n;
      root.dataset.scene = c.scene;
      await city;
      if (!world || token !== sceneToken || ended) return;
      try {
        world.setDim(false);
        if (back || n === 0) {
          const veil = root.querySelector('.tour__veil');
          if (n > 0 && !reduced) { veil.classList.add('is-on'); await wait(CUT_MS); }
          if (token !== sceneToken || ended) return;
          world.reset();
          world.goToDistrict(c.stop, { instant: true });
          veil.classList.remove('is-on');
        } else {
          await world.recover();
          if (token !== sceneToken || ended) return;
          await world.goToDistrict(c.stop);
        }
      } catch { /* the city is decoration here; the captions still work */ }
      if (!c.act || token !== sceneToken || ended) return;
      await wait(reduced ? 150 : ACT_DELAY_MS);
      if (token !== sceneToken || ended) return;
      try {
        if (c.act === 'gridlock') world.gridlock();
        else if (c.act === 'escape') world.escape();
        else world.takeSideStreet(c.act);
      } catch { /* ignore */ }
    }

    function render(n) {
      const c = CARDS[n];
      card.classList.remove('is-in');
      void card.offsetWidth;
      card.innerHTML = `
        ${c.art ? `<div class="tour-card__art">${c.art}</div>` : ''}
        <h2 class="tour-card__title">${c.title}</h2>
        ${c.text ? `<p class="tour-card__text">${c.text}</p>` : ''}
        ${c.final
          ? `<div class="tour-card__acts"><a class="btn btn--block" href="${playHref}" data-play><span>${skipHref ? 'Play' : "Play today's game"}</span></a>
             <button class="link-btn" type="button" data-close>Not now</button></div>`
          : `<div class="tour-card__nav">
               ${n > 0 ? '<button class="link-btn tour-card__back" type="button" data-back>Back</button>' : ''}
               <button class="btn tour-card__next" type="button" data-next><span>Next</span></button>
               <span class="tour-card__count">${n + 1} of ${CARDS.length}</span>
             </div>`}`;
      card.classList.add('is-in');
      card.classList.toggle('is-final', !!c.final);
      root.classList.toggle('is-final', !!c.final);
      steps.forEach((s, k) => { s.classList.toggle('is-done', k < n); s.classList.toggle('is-now', k === n); });
      shownAt = performance.now();
      if (!c.final) {
        card.querySelector('[data-next]').addEventListener('click', (e) => { e.stopPropagation(); advance(1); });
        card.querySelector('[data-back]')?.addEventListener('click', (e) => { e.stopPropagation(); advance(-1); });
      }
      if (c.final) {
        card.querySelector('[data-close]').addEventListener('click', (e) => { e.stopPropagation(); end(); });
        card.querySelector('[data-play]').addEventListener('click', (e) => e.stopPropagation());
        card.querySelector('[data-play]').focus({ preventScroll: true });
      }
    }

    function go(n) {
      if (ended || n < 0 || n >= CARDS.length) return;
      i = n;
      render(n);
      stage(n);
    }

    // Moves one card forward or back, but never twice from one quick double tap.
    function advance(dir) {
      if (performance.now() - shownAt < TAP_GUARD_MS) return;
      if (dir > 0 && CARDS[i]?.final) return;
      go(i + dir);
    }

    function end() {
      if (ended) return;
      ended = true;
      sceneToken++;
      removeEventListener('keydown', onKey, true);
      root.classList.add('is-out');
      document.body.classList.remove('is-touring');
      setTimeout(() => { root.remove(); world?.dispose?.(); }, reduced ? 0 : 260);
      if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
      resolve();
    }

    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); end(); return; }
      if ((e.key === ' ' || e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !CARDS[i]?.final) {
        if (e.target.closest && e.target.closest('button, a')) return;
        e.preventDefault();
        advance(e.key === 'ArrowLeft' ? -1 : 1);
      }
      if (e.key === 'Tab') { // keep focus inside the tour
        const f = [...root.querySelectorAll('button, a, [data-card]')];
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    addEventListener('keydown', onKey, true);
    root.querySelector('[data-skip]').addEventListener('click', (e) => {
      e.stopPropagation();
      if (skipHref) { location.href = skipHref; return; }
      end();
    });

    go(0);
    card.focus({ preventScroll: true });
  });
}
