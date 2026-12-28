// The opening cutscene's screen: black bars, a Skip button and the name. The shots themselves are in js/drive/intro.js.
import { SITE } from '../site.js';
import { sound } from './sound.js';

const PROFILE_KEY = 'detour:v1';
const SEEN_KEY = 'detour:tour'; // the old tour's key, so nobody who saw that gets this too

function read(key) { try { return localStorage.getItem(key); } catch { return null; } }
function write(key, v) { try { localStorage.setItem(key, v); } catch { /* private mode: it plays again next time */ } }

// Decided once, at import, before anything on the page writes a profile.
const brandNew = read(PROFILE_KEY) === null && read(SEEN_KEY) === null;

/** True only for someone the game has never seen in this browser. */
export const isBrandNew = () => brandNew && read(SEEN_KEY) === null;
export const markIntroSeen = () => write(SEEN_KEY, 'watched');

/** Plays the opening on a stage. Resolves when it ends or is skipped. `hold` keeps the page hidden for whatever plays next. */
export async function showIntro(stage, { hold = false } = {}) {
  markIntroSeen();
  const before = document.activeElement;
  const root = document.createElement('section');
  root.className = 'intro';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', 'Intro');
  root.innerHTML = `<div class="intro__title" aria-hidden="true"><img src="${SITE.logo}" alt=""></div><button class="intro__skip" type="button">Skip</button>`;
  document.body.append(root);
  document.body.classList.add('is-intro');
  const { playIntro } = await import('../drive/intro.js');
  await new Promise((resolve) => {
    const film = playIntro(stage, { sound, onTitle: () => root.classList.add('is-title') });
    const end = () => { removeEventListener('keydown', onKey, true); resolve(); };
    const skip = () => { film.stop(); end(); };
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); skip(); }
      if (e.key === 'Tab') { e.preventDefault(); root.querySelector('button').focus(); }
    };
    addEventListener('keydown', onKey, true);
    root.querySelector('button').addEventListener('click', skip);
    root.tabIndex = -1;
    root.focus({ preventScroll: true });
    film.done.then(end, end);
  });
  root.classList.add('is-out');
  document.body.classList.remove('is-intro');
  if (!hold) document.body.classList.remove('is-waiting');
  setTimeout(() => root.remove(), 420);
  before?.focus?.({ preventScroll: true });
}
