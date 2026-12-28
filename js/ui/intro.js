// The opening cutscene's screen: black bars, a Skip button and the name. The shots themselves are in js/drive/intro.js.
import { SITE } from '../site.js';
import { sound, loadVoices, startHum, stopHum } from './sound.js';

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
  root.innerHTML = `<div class="intro__title" aria-hidden="true"><img src="${SITE.logo}" alt=""></div><p class="intro__line" aria-live="polite"></p><button class="intro__skip" type="button">Skip</button>`;
  document.body.append(root);
  document.body.classList.add('is-intro');
  const { playIntro, LINES } = await import('../drive/intro.js');
  const voices = loadVoices([...Object.keys(LINES), 'crowd']);
  const words = root.querySelector('.intro__line'); let clear = 0;
  const say = (key) => {
    const { text, ms, driver } = LINES[key]; clearTimeout(clear); voices.play(key);
    words.textContent = text; words.classList.toggle('is-driver', !!driver); words.getAnimations().forEach((a) => a.cancel());
    words.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, fill: 'backwards' });
    clear = setTimeout(() => { words.textContent = ''; }, ms);
  };
  const dark = (on, ms) => { root.style.setProperty('--dark-ms', `${ms}ms`); root.classList.toggle('is-dark', on); };
  dark(true, 0);
  await new Promise((resolve) => {
    let film = null;
    let begun = false;
    const start = async () => { root.querySelector('.intro__start')?.remove(); if (begun) return; begun = true; await voices.ready('asks'); if (film) return; startHum('downtown'); film = playIntro(stage, { sound, say, dark, whisper: () => voices.play('crowd'), onTitle: () => { words.textContent = ''; root.classList.add('is-title'); } }); film.done.then(end, end); };
    const end = () => { voices.stop(); stopHum(); removeEventListener('keydown', onKey, true); resolve(); };
    const skip = () => { film?.stop(); film ||= {}; clearTimeout(clear); end(); };
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); skip(); }
      if (e.key === 'Tab') { e.preventDefault(); const all = [...root.querySelectorAll('button')]; all[(all.indexOf(document.activeElement) + 1) % all.length].focus(); }
    };
    addEventListener('keydown', onKey, true);
    root.querySelector('.intro__skip').addEventListener('click', skip);
    root.tabIndex = -1;
    root.focus({ preventScroll: true });
    // Browsers only allow sound after a tap, and this needs its sound. So the first time, it waits for one.
    if (navigator.userActivation?.hasBeenActive) start(); else {
      const go = document.createElement('button'); go.type = 'button'; go.className = 'intro__start btn'; go.innerHTML = '<span>Start</span>'; root.insertBefore(go, root.querySelector('.intro__skip'));
      const eyes = document.createElement('div'); eyes.className = 'intro__eyes'; eyes.setAttribute('aria-hidden', 'true'); eyes.innerHTML = '<i></i><i></i>'; go.before(eyes); go.addEventListener('click', () => { eyes.remove(); start(); }); go.focus({ preventScroll: true });
    }
  });
  root.classList.add('is-out');
  document.body.classList.remove('is-intro');
  if (!hold) document.body.classList.remove('is-waiting');
  setTimeout(() => root.remove(), 420);
  before?.focus?.({ preventScroll: true });
}
