// Puts a mode's close-up road behind the question screen, and keeps the car in the part of the screen that's free:
// under the header, above the answer box, and above the phone's keyboard when it's open.
import { safeCall } from './chrome.js';
import { createFallbackWorld } from './fallback.js';
import { lookOf } from '../game/garage.js';
import { mountKeys, wantsKeys } from './keys.js';

/** Puts the player's own car on a road, or lights up the drawn city in its colour. `id` and `garage` are only for trying one out. */
export function dress(world, store, { id, garage } = {}) {
  const car = id || (safeCall(() => store.getUnlocks(), null) || {}).car || 'light';
  const look = lookOf(car, garage || safeCall(() => store.getGarage(), null));
  if (world?.setLook) world.setLook(look); else world?.setHeadColor?.(look.glow || look.paint);
}

const DIRECTORS = {
  daily: () => import('../drive/daily.js').then((m) => m.createDaily),
  flat: () => import('../drive/flat.js').then((m) => m.createFlat),
  satnav: () => import('../drive/satnav.js').then((m) => m.createSatnav),
  mirror: () => import('../drive/mirror.js').then((m) => m.createMirror),
  trap: () => import('../drive/trap.js').then((m) => m.createTrap),
  same: () => import('../drive/same.js').then((m) => m.createSame),
  exit: () => import('../drive/exit.js').then((m) => m.createExit),
};
/** Which director drives a kind of game. Everything that isn't one of the six modes is a plain run of questions. */
const directorFor = (mode) => (DIRECTORS[mode] ? mode : 'daily');
/** The ones answered by typing. */
const TYPED = ['daily', 'flat', 'satnav', 'mirror', 'trap'];

/** Loads the 3D road for a mode. Null if this device can't show it. */
export async function loadDrive(mode, canvas, { reduced, store, sound, scares, scare }) {
  const type = directorFor(mode);
  let stage = null; let make;
  try {
    const [{ createStage }, director] = await Promise.all([import('../drive/stage.js'), DIRECTORS[type]()]);
    make = director;
    const settings = safeCall(() => store.getSettings(), {}) || {};
    stage = await createStage(canvas, {
      reduced, colourblind: !!settings.colorblind, name: safeCall(() => store.getUsername(), '') || '', place: mode === 'beyond' ? 'beyond' : 'city',
    });
  } catch (e) { console.warn('[detour] the 3D road could not load', e); }
  if (!stage) return null;
  dress(stage, store);
  const act = make(stage, { sound, scares, scare });
  let el = null; let screen = ''; let keys = null; let spots = null;
  const vv = window.visualViewport;

  function layout() {
    if (!el) return;
    const page = document.documentElement.clientHeight; const top = Math.max(0, vv?.offsetTop || 0);
    const board = Math.max(0, page - (vv ? vv.offsetTop + vv.height : page));
    document.body.style.setProperty('--keys', `${Math.round(board)}px`);
    document.body.style.setProperty('--top', `${Math.round(top)}px`);
    document.body.classList.toggle('is-typing', !!keys || board > 120);
    if (screen === 'question') {
      const hud = document.querySelector('.q__hud').getBoundingClientRect(); const dock = document.querySelector('.dock').getBoundingClientRect();
      stage.setFrame(Math.max(0, hud.bottom - 6), Math.max(0, page - dock.top - 6));
    } else if (screen === 'start') {
      const wide = innerWidth > innerHeight;
      stage.setFrame(30, wide ? page * 0.5 : page - document.querySelector('.start').getBoundingClientRect().top + 6);
    }
    else stage.setFrame(0, 0);
  }

  return {
    stage,
    /** The on-screen keys, or null where there are real ones. */
    get keys() { return keys; },
    /** Gathers the letters, the messages and the answer box into one block that rides above the keyboard. */
    attach(els) {
      el = els; document.body.classList.add('is-drive');
      new ResizeObserver(layout).observe(document.querySelector('.start')); // its words arrive after the screen does
      const view = document.querySelector('meta[name=viewport]'); view.content = view.content.replace('overlays-content', 'resizes-visual');
      const dock = document.createElement('div'); dock.className = 'dock';
      els.prompt.after(dock); dock.append(els.callout, els.feedback, document.getElementById('q-extra'), els.form);
      if (TYPED.includes(type) && wantsKeys()) { keys = mountKeys({ input: els.input, form: els.form, reduced }); dock.append(keys.el); document.body.classList.add('has-keys'); }
      new ResizeObserver(layout).observe(dock); vv?.addEventListener('resize', layout); vv?.addEventListener('scroll', layout); addEventListener('resize', layout);
    },
    /** What the director can do beyond the usual (steer, commit, offer...). */
    act,
    /**
     * Turns signs in the world into buttons: one see-through button per sign, kept over it as it moves.
     * Also takes arrow keys and sideways swipes. Pass null to clear them.
     */
    tapSigns(labels, onTap, what = 'Answers') {
      spots?.stop(); spots = null; if (!labels) return;
      const layer = document.createElement('div'); layer.className = 'spots'; layer.setAttribute('role', 'group'); layer.setAttribute('aria-label', what);
      layer.innerHTML = labels.map((_, i) => `<button class="spot" type="button" data-i="${i}"></button>`).join('');
      const buttons = [...layer.children]; buttons.forEach((b, i) => { b.setAttribute('aria-label', labels[i]); b.addEventListener('click', () => onTap(i)); });
      document.getElementById('screen-question').append(layer);
      let raf = 0; const place = () => { raf = requestAnimationFrame(place); const at = act.spots(); layer.hidden = !at.length; at.forEach(([x, y, w, h], i) => { if (buttons[i]) buttons[i].style.cssText = `transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px);width:${w.toFixed(1)}px;height:${h.toFixed(1)}px`; }); };
      place(); spots = { stop() { cancelAnimationFrame(raf); layer.remove(); } };
    },
    showing(name) { screen = name; layout(); },
    idle() { layout(); act.idle(); },
    begin: (n, run) => act.begin(n, run?.game?.pot, run),
    question: (...a) => act.question(...a),
    crash: () => act.crash(),
    cough: () => act.cough?.(),
    night: (i, instant) => stage.setNight(i, instant),
    answer: (res, onFate, more) => act.answer(res, { onFate, ...more }),
    empty: () => act.empty(),
    home: () => act.home(),
  };
}

/** The road behind the home page and the game modes page. Falls back to a drawn city where there's no 3D. */
export async function loadRoad(canvas, { reduced, store, still = null }) {
  try {
    const [{ createStage }, { createHome }] = await Promise.all([import('../drive/stage.js'), import('../drive/home.js')]);
    const settings = safeCall(() => store.getSettings(), {}) || {};
    const stage = await createStage(canvas, { reduced, colourblind: !!settings.colorblind, name: safeCall(() => store.getUsername(), '') || '' });
    if (stage) {
      dress(stage, store);
      const home = createHome(stage, { still }); home.start();
      return { stage, start: home.start, setScroll: home.setScroll, setPointer: home.setPointer, setLook: stage.setLook, blast: stage.blast };
    }
  } catch (e) { console.warn('[detour] the 3D road could not load', e); }
  canvas.hidden = true;
  return createFallbackWorld(canvas.parentElement, { mode: 'home', reducedMotion: reduced });
}
