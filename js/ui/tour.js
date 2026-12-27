// First-visit tour: a small "New here?" dialog, then a cutscene over the city. Each caption waits for the player to press Next.
import { prefersReducedMotion } from './motion.js';
import { roadIcons, icons } from './icons.js';

const PROFILE_KEY = 'detour:v1';
const TOUR_KEY = 'detour:tour';

function read(key) { try { return localStorage.getItem(key); } catch { return null; } }
function write(key, v) { try { localStorage.setItem(key, v); } catch { /* private mode: ask again next time */ } }

// Decided once, at import, before anything on the page writes a profile.
const brandNew = read(PROFILE_KEY) === null && read(TOUR_KEY) === null;

/** True only for someone Detour has never seen in this browser. */
export const isBrandNew = () => brandNew && read(TOUR_KEY) === null;
export const markTourAsked = (how = 'asked') => write(TOUR_KEY, how);

/**
 * The first-visit question. Resolves 'watch' or 'skip'.
 */
export function offerTour() {
  return new Promise((resolve) => {
    const d = document.createElement('dialog');
    d.className = 'sheet tour-offer';
    d.setAttribute('aria-labelledby', 'tour-offer-title');
    d.innerHTML = `<div class="sheet__inner">
      <div class="tour-offer__lamp" aria-hidden="true"><span></span></div>
      <h2 id="tour-offer-title">New here?</h2>
      <p class="tour-offer__line">Watch a short tour, at your own pace. The city shows you how a run works.</p>
      <div class="tour-offer__acts">
        <button class="btn btn--block" type="button" data-act="watch"><span>Watch the tour</span></button>
        <button class="link-btn" type="button" data-act="skip">Skip, take me to the game</button>
      </div>
    </div>`;
    document.body.appendChild(d);
    let done = false;
    const finish = (how) => {
      if (done) return;
      done = true;
      markTourAsked(how === 'watch' ? 'watched' : 'skipped');
      if (d.open) d.close();
      d.remove();
      resolve(how);
    };
    d.querySelector('[data-act="watch"]').addEventListener('click', () => finish('watch'));
    d.querySelector('[data-act="skip"]').addEventListener('click', () => finish('skip'));
    d.addEventListener('cancel', (e) => { e.preventDefault(); finish('skip'); });
    d.showModal();
    d.querySelector('[data-act="watch"]').focus();
  });
}

const sign = (kind, word, note) => `<span class="sign sign--${kind}"><span class="sign__word">${word}</span>${note ? `<span class="sign__note">${note}</span>` : ''}</span>`;
const roadNote = (kind, text) => `<span class="sign__road road--${kind}"><span class="road-ico">${roadIcons[kind]}</span>${text}</span>`;

// Each card is its own scene along one drive: a district to drive on to (0 Downtown ... 5 Open Road), a colour grade, and what the city acts out.
const CARDS = [
  {
    stop: 0, scene: 'crowd', act: null,
    title: 'The main roads are everyone\'s answers.',
    text: 'Everyone gets the same question. Each red light down there is someone who gave the obvious answer.',
    art: '<div class="tour-q">Name a pizza topping</div>',
  },
  {
    stop: 1, scene: 'side', act: 'side',
    title: 'Say something others said.',
    text: 'Just not what everyone said. An answer other people gave is a safe turn down a side street.',
    art: sign('safe', 'Pineapple', roadNote('side', 'Side street')),
  },
  {
    stop: 2, scene: 'gridlock', act: 'gridlock',
    title: 'Top three means gridlock.',
    text: 'Say one of the three most popular answers and your run ends on the spot.',
    art: sign('banned', '#1 Pepperoni', 'Top three. Gridlocked.'),
  },
  {
    stop: 3, scene: 'close', act: 'close',
    title: 'Close calls earn stars.',
    text: 'Popular, but just below the top three? That\'s a close call, and a star. Ten safe answers and you leave the city.',
    art: sign('safe', 'Ham', roadNote('close', 'Close call. One star.')),
  },
  {
    stop: 4, scene: 'secret', act: 'secret',
    title: 'Secret answers open secret roads.',
    text: 'Some clever answers nobody expects lift you onto a skyway, with a gold star.',
    art: sign('safe tour-secret', 'Haggis', roadNote('secret', 'Secret road. Gold star.')),
  },
  {
    stop: 5, scene: 'modes', act: null, dim: true,
    title: 'One daily run counts.',
    text: 'Caught early? You get one redemption run. Yesterday\'s run and Endless drive are there when you want more.',
    art: `<ul class="tour-modes">
      <li><span class="tour-modes__dot is-daily" aria-hidden="true"></span>Today's run, the one everyone compares</li>
      <li><span class="tour-modes__dot" aria-hidden="true"></span>One redemption if you're caught</li>
      <li><span class="tour-modes__dot" aria-hidden="true"></span>Yesterday's run, a day late</li>
      <li><span class="tour-modes__ico" aria-hidden="true">${icons.loop}</span>Endless drive</li>
    </ul>`,
  },
  {
    stop: 5, scene: 'dawn', act: 'escape',
    title: 'Most drivers never leave the city.',
    text: 'Ten questions, the same for everyone. A new run every midnight.',
    final: true,
  },
];
const CUT_MS = 260; // veil in, cut to the next scene, veil out; captions never move on by themselves
const ACT_DELAY_MS = 250; // let the card land before the city acts it out
const TAP_GUARD_MS = 450; // ignore a second tap this soon after a card appears (stops double taps skipping a card)

/**
 * Play the tour over the home city. `world` is the createWorld() object, or null (captions only).
 * `skipHref`: where Skip goes (null = just close the tour). Resolves when it ends.
 */
export function playTour({ world = null, playHref = './play.html', skipHref = null } = {}) {
  const reduced = prefersReducedMotion();
  return new Promise((resolve) => {
    const prevFocus = document.activeElement;
    const root = document.createElement('section');
    root.className = `tour${reduced ? ' is-still' : ''}`;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Detour tour');
    root.innerHTML = `
      <div class="tour__grade" aria-hidden="true"></div>
      <div class="tour__shade" aria-hidden="true"></div>
      <div class="tour__veil" aria-hidden="true"></div>
      <div class="tour__top">
        <ol class="tour__steps" aria-hidden="true">${CARDS.map(() => '<li><span></span></li>').join('')}</ol>
        <button class="tour__skip" type="button" data-skip>Skip tour</button>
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
      if (!world) return;
      try {
        world.setDim(!!c.dim);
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
        <p class="tour-card__text">${c.text}</p>
        ${c.final
          ? `<div class="tour-card__acts"><a class="btn btn--block" href="${playHref}" data-play><span>Play today's run</span></a>
             <button class="link-btn" type="button" data-close>Look around the city first</button></div>`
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
      try { world?.setDim(false); } catch { /* ignore */ }
      removeEventListener('keydown', onKey, true);
      root.classList.add('is-out');
      document.body.classList.remove('is-touring');
      setTimeout(() => root.remove(), reduced ? 0 : 260);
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
