// The road behind the home page and the game modes page. On the home page, scrolling moves the camera.
import { LANES } from './stage.js';

// Behind the car with a question coming up, low beside the car, high over the bridge. Always at night.
const SHOTS = [
  { back: 8.6, up: 2.7, swing: 0, ahead: 14, aimY: 2.6, zoom: 1, night: 0 },
  { back: 5.8, up: 1.5, swing: 0.72, ahead: 4, aimY: 1.7, zoom: 1, night: 1 },
  { back: 20, up: 15, swing: 0.24, ahead: 34, aimY: 0, zoom: 1.1, night: 0 },
];
const LAST = SHOTS.length - 1;
// None of these are in the game, so they give nothing away.
const ASKS = ['Name a pizza topping', 'Name a crisp flavour', 'Name a reason to be late', 'Name something in a fridge'];

/** `still` keeps one of the set-ups, for pages that don't scroll. */
export function createHome(S, { still = null } = {}) {
  const { car, cam } = S; const now = { ...SHOTS[0] }; let p = still === null ? 0 : still / LAST, night = 0, live = false, item = 0, clock = 0;
  /** The first question sign comes up the road, then stays ahead of you like in a game while the question changes. */
  const signs = (dt) => {
    if (p * LAST > 0.7) { S.ask.hide(); return; }
    if (!S.ask.g.visible) { S.ask.face.sign(ASKS[item++ % ASKS.length]); S.ask.place(car.z - (S.reduced ? S.signAt : 70)); clock = 0; }
    if (!S.ask.hold) { if (car.z - S.ask.g.position.z <= S.signAt) S.ask.hold = S.signAt; return; }
    clock += dt; if (clock > 4 && !S.reduced) { clock = 0; S.ask.face.sign(ASKS[item++ % ASKS.length]); }
  };
  const drive = (dt) => {
    const at = Math.min(LAST - 0.0001, Math.max(0, p * LAST)), i = Math.floor(at), k = S.ease.both(at - i);
    const ease = S.reduced ? 1 : 1 - Math.exp(-dt * 6);
    for (const key of ['back', 'up', 'swing', 'ahead', 'aimY', 'zoom']) { now[key] += (SHOTS[i][key] + (SHOTS[i + 1][key] - SHOTS[i][key]) * k - now[key]) * ease; cam[key] = now[key]; }
    const n = Math.round(p * LAST); if (n !== night) { const first = night < 0; night = n; S.setNight(SHOTS[n].night, first); }
    signs(dt);
  };
  return {
    /** Takes over the road: at the start, and again when the opening has finished. */
    start() { S.reset(); live = true; item = 0; car.speed = car.want = 24; night = -1; Object.assign(now, SHOTS[0]); drive(1); S.each.add(drive); },
    stop() { live = false; },
    setScroll(v) { if (still === null) p = Math.min(1, Math.max(0, v)); },
    /** The car leans towards your finger or mouse. */
    setPointer(x) { if (!live || S.reduced) return; car.aim = x === null || x === undefined ? LANES[1] : Math.max(-5, Math.min(5, x * 6)); },
  };
}
