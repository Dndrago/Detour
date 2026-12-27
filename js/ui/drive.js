// Puts a mode's close-up road behind the question screen, and keeps the car in the part of the screen that's free:
// under the header, above the answer box, and above the phone's keyboard when it's open.
import { safeCall } from './chrome.js';
import { mountKeys, wantsKeys } from './keys.js';

const DIRECTORS = { flat: () => import('../drive/flat.js').then((m) => m.createFlat) };
/** Modes that are played on the road. */
export const DRIVEN = Object.keys(DIRECTORS);
/** The ones answered by typing. */
const TYPED = ['flat'];

/** Loads the 3D road for a mode. Null if this device can't show it. */
export async function loadDrive(mode, canvas, { reduced, store, sound, scares }) {
  let stage = null; let make;
  try {
    const [{ createStage }, director] = await Promise.all([import('../drive/stage.js'), DIRECTORS[mode]()]);
    make = director;
    const settings = safeCall(() => store.getSettings(), {}) || {};
    stage = await createStage(canvas, {
      reduced, colourblind: !!settings.colorblind, name: safeCall(() => store.getUsername(), '') || '',
    });
  } catch (e) { console.warn('[detour] the 3D road could not load', e); }
  if (!stage) return null;
  const act = make(stage, { sound, scares });
  let el = null; let screen = ''; let keys = null;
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
    } else if (screen === 'start') stage.setFrame(30, page * 0.5);
    else stage.setFrame(0, 0);
  }

  return {
    stage,
    /** The on-screen keys, or null where there are real ones. */
    get keys() { return keys; },
    /** Gathers the letters, the messages and the answer box into one block that rides above the keyboard. */
    attach(els) {
      el = els; document.body.classList.add('is-drive');
      const view = document.querySelector('meta[name=viewport]'); view.content = view.content.replace('overlays-content', 'resizes-visual');
      const dock = document.createElement('div'); dock.className = 'dock';
      els.prompt.after(dock); dock.append(els.feedback, document.getElementById('q-extra'), els.form);
      if (TYPED.includes(mode) && wantsKeys()) { keys = mountKeys({ input: els.input, form: els.form, reduced }); dock.append(keys.el); document.body.classList.add('has-keys'); }
      new ResizeObserver(layout).observe(dock); vv?.addEventListener('resize', layout); vv?.addEventListener('scroll', layout); addEventListener('resize', layout);
    },
    showing(name) { screen = name; layout(); },
    idle: () => act.idle(),
    begin: (n) => act.begin(n),
    question: (...a) => act.question(...a),
    crash: () => act.crash(),
    cough: () => act.cough?.(),
    answer: (res, onFate) => act.answer(res, { onFate }),
    empty: () => act.empty(),
    home: () => act.home(),
  };
}
