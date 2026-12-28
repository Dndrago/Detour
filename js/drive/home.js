// The home page's road. Scrolling moves the camera and the time of night: each section of the page has its own.
import { LANES } from './stage.js';

// One set-up per section: behind the car with a question coming up, beside the car, high over the bridge, nose down in traffic, head on, sunrise.
const SHOTS = [
  { back: 8.6, up: 2.7, swing: 0, ahead: 14, aimY: 2.6, zoom: 1, night: 0 },
  { back: 5.8, up: 1.5, swing: 0.72, ahead: 4, aimY: 1.7, zoom: 1, night: 1 },
  { back: 20, up: 15, swing: 0.24, ahead: 34, aimY: 0, zoom: 1.1, night: 2 },
  { back: 6.4, up: 1.1, swing: 0, ahead: 20, aimY: 3, zoom: 1.35, night: 3 },
  { back: 9, up: 3.6, swing: -0.5, ahead: 16, aimY: 4, zoom: 1.1, night: 4 },
  { back: 9.5, up: 2, swing: 0.14, ahead: 18, aimY: 3.4, zoom: 1, night: 5 },
];
// None of these are in the game, so they give nothing away.
const ASKS = ['Name a pizza topping', 'Name a crisp flavour', 'Name a reason to be late', 'Name something in a fridge'];

export function createHome(S) {
  const { car, cam } = S; const now = { ...SHOTS[0] }; let p = 0, night = 0, live = false, item = 0, clock = 0;
  /** The first question sign comes up the road, then stays ahead of you like in a game while the question changes. */
  const signs = (dt) => {
    if (p * 5 > 0.7) { S.ask.hide(); return; }
    if (!S.ask.g.visible) { S.ask.face.sign(ASKS[item++ % ASKS.length]); S.ask.place(car.z - (S.reduced ? S.signAt : 70)); clock = 0; }
    if (!S.ask.hold) { if (car.z - S.ask.g.position.z <= S.signAt) S.ask.hold = S.signAt; return; }
    clock += dt; if (clock > 4 && !S.reduced) { clock = 0; S.ask.face.sign(ASKS[item++ % ASKS.length]); }
  };
  // Red traffic either side once you're in the thick of it.
  const queue = () => { const at = p * 5; const on = at > 2.4 && at < 3.7; if (!on) { if (S.jamCars.length) S.clearJam(); return; } if (!S.jamCars.length || S.jamCars.every((c) => c.z > car.z - 30)) S.setJam(car.z - (S.jamCars.length ? 42 : 20), { lanes: [LANES[0], LANES[2], LANES[3]], rows: 20 }); };
  const drive = (dt) => {
    const at = Math.min(4.9999, Math.max(0, p * 5)), i = Math.floor(at), k = S.ease.both(at - i);
    const ease = S.reduced ? 1 : 1 - Math.exp(-dt * 6);
    for (const key of ['back', 'up', 'swing', 'ahead', 'aimY', 'zoom']) { now[key] += (SHOTS[i][key] + (SHOTS[i + 1][key] - SHOTS[i][key]) * k - now[key]) * ease; cam[key] = now[key]; }
    const n = Math.round(p * 5); if (n !== night) { const first = night < 0; night = n; S.setNight(SHOTS[n].night, first); }
    signs(dt); queue();
  };
  return {
    /** Takes over the road: at the start, and again when the opening has finished. */
    start() { S.reset(); live = true; item = 0; car.speed = car.want = 24; night = -1; Object.assign(now, SHOTS[0]); drive(1); S.each.add(drive); },
    stop() { live = false; },
    setScroll(v) { p = Math.min(1, Math.max(0, v)); },
    /** The car leans towards your finger or mouse. */
    setPointer(x) { if (!live || S.reduced) return; car.aim = x === null || x === undefined ? LANES[1] : Math.max(-5, Math.min(5, x * 6)); },
  };
}
