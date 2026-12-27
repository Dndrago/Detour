// First-visit tour: a small "New here?" dialog, then a 30-second cutscene over the city with one caption at a time.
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
      <p class="tour-offer__line">Watch the 30-second tour. The city shows you how a run works.</p>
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

// Scroll progress for each card's camera stop (the home flight: Downtown 0, Back Streets .2 ... Open Road 1).
const CARDS = [
  {
    at: 0.0,
    title: 'The main roads are everyone\'s answers.',
    text: 'Everyone gets the same question. Each red light down there is someone who gave the obvious answer.',
    art: '<div class="tour-q">Name a pizza topping</div>',
  },
  {
    at: 0.17,
    title: 'Say something others said.',
    text: 'Just not what everyone said. An answer other people gave is a safe turn down a side street.',
    art: sign('safe', 'Pineapple', roadNote('side', 'Side street')),
  },
  {
    at: 0.36,
    title: 'Top three means gridlock.',
    text: 'Say one of the three most popular answers and your run ends on the spot.',
    art: sign('banned', '#1 Pepperoni', 'Top three. Gridlocked.'),
  },
  {
    at: 0.52,
    title: 'Close calls earn stars.',
    text: 'Popular, but just below the top three? That\'s a close call, and a star. Ten safe answers and you leave the city.',
    art: sign('safe', 'Ham', roadNote('close', 'Close call. One star.')),
  },
  {
    at: 0.68,
    title: 'Secret answers open secret roads.',
    text: 'Some clever answers nobody expects lift you onto a skyway, with a gold star.',
    art: sign('safe tour-secret', 'Haggis', roadNote('secret', 'Secret road. Gold star.')),
  },
  {
    at: 0.84,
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
    at: 1.0,
    title: 'Most drivers never leave the city.',
    text: 'Ten questions, the same for everyone. A new run every midnight.',
    final: true,
  },
];
const CARD_MS = 3900; // six cards x 3.9 s, then the sunrise: about 25 s of flight

/**
 * Play the tour. `setProgress(p)` moves the camera (0..1). Resolves when it ends.
 * opts: { setProgress, onStart, onEnd, playHref }
 */
export function playTour({ setProgress = () => {}, playHref = './play.html' } = {}) {
  const reduced = prefersReducedMotion();
  return new Promise((resolve) => {
    const prevFocus = document.activeElement;
    const root = document.createElement('section');
    root.className = `tour${reduced ? ' is-still' : ''}`;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Detour tour');
    root.innerHTML = `
      <div class="tour__shade" aria-hidden="true"></div>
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
    let raf = 0;
    let timer = 0;
    let p = CARDS[0].at;
    let ended = false;

    function fly(from, to, ms) {
      cancelAnimationFrame(raf);
      if (reduced) { p = to; setProgress(to); return; }
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / ms);
        const e = k < 0.5 ? 2 * k * k : 1 - ((-2 * k + 2) ** 2) / 2; // ease in-out
        p = from + (to - from) * e;
        setProgress(p);
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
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
          : `<p class="tour-card__hint"><span class="tour-card__hint-touch">Tap</span><span class="tour-card__hint-key">Click or press Space</span> for the next one</p>`}`;
      card.classList.add('is-in');
      card.classList.toggle('is-final', !!c.final);
      root.classList.toggle('is-final', !!c.final);
      steps.forEach((s, k) => { s.classList.toggle('is-done', k < n); s.classList.toggle('is-now', k === n); });
      steps[n].style.setProperty('--dur', `${CARD_MS}ms`);
      if (c.final) {
        card.querySelector('[data-close]').addEventListener('click', (e) => { e.stopPropagation(); end(); });
        card.querySelector('[data-play]').addEventListener('click', (e) => e.stopPropagation());
        card.querySelector('[data-play]').focus({ preventScroll: true });
      }
    }

    function go(n) {
      if (ended || n >= CARDS.length) return;
      clearTimeout(timer);
      i = n;
      render(n);
      const c = CARDS[n];
      const next = CARDS[n + 1];
      if (!next) { fly(p, 1, 1600); return; }
      // Land on this card's stop quickly if we skipped ahead, then drift to the next stop while it reads.
      if (Math.abs(p - c.at) > 0.01) fly(p, c.at, 500);
      if (!reduced) setTimeout(() => { if (i === n && !ended) fly(p, next.at, CARD_MS - 500); }, Math.abs(p - c.at) > 0.01 ? 500 : 0);
      timer = setTimeout(() => go(n + 1), CARD_MS);
    }

    function end() {
      if (ended) return;
      ended = true;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      removeEventListener('keydown', onKey, true);
      root.classList.add('is-out');
      document.body.classList.remove('is-touring');
      setTimeout(() => root.remove(), reduced ? 0 : 260);
      if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
      resolve();
    }

    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); end(); return; }
      if ((e.key === ' ' || e.key === 'ArrowRight') && !CARDS[i]?.final) {
        if (e.target.closest && e.target.closest('button, a')) return;
        e.preventDefault();
        go(i + 1);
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
    root.querySelector('[data-skip]').addEventListener('click', (e) => { e.stopPropagation(); end(); });
    root.querySelector('[data-stage]').addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      if (!CARDS[i]?.final) go(i + 1);
    });
    root.querySelector('.tour__shade').addEventListener('click', () => { if (!CARDS[i]?.final) go(i + 1); });

    setProgress(0);
    p = 0;
    go(0);
    card.focus({ preventScroll: true });
  });
}
