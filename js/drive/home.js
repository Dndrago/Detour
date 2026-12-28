// The home page's road. Scrolling moves the camera and the time of night: each section of the page has its own.
import { LANES } from './stage.js';

// One set-up per section: the question and answers from above, beside the car, high over the bridge, nose down in traffic, head on, sunrise.
const SHOTS = [
  { back: 6.6, up: 5.4, swing: 0, ahead: 17, aimY: 0.9, zoom: 1, night: 0 },
  { back: 5.8, up: 1.5, swing: 0.72, ahead: 4, aimY: 1.7, zoom: 1, night: 1 },
  { back: 20, up: 15, swing: 0.24, ahead: 34, aimY: 0, zoom: 1.1, night: 2 },
  { back: 6.4, up: 1.1, swing: 0, ahead: 20, aimY: 3, zoom: 1.35, night: 3 },
  { back: 9, up: 3.6, swing: -0.5, ahead: 16, aimY: 4, zoom: 1.1, night: 4 },
  { back: 9.5, up: 2, swing: 0.14, ahead: 18, aimY: 3.4, zoom: 1, night: 5 },
];
const TYPES = ['Pineapple', 'Olives', 'Sweetcorn', 'Jalapeños'];

export function createHome(S) {
  const { car, cam } = S; const now = { ...SHOTS[0] }; let p = 0, night = 0, live = false, clock = 0, item = 0;
  const words = (dt) => {
    clock += dt; const w = TYPES[item % TYPES.length]; const at = p * 5;
    if (at > 0.7) { if (S.word.on) S.word.hide(); clock = 0; return; }
    if (S.reduced) { if (S.word.text !== w) S.word.type(w); return; }
    const n = Math.min(w.length, Math.floor((clock - 0.5) / 0.11)); const want = w.slice(0, Math.max(0, n));
    if (clock < 3.1) { if (S.word.text !== want || !S.word.on) S.word.type(want); } else if (S.word.riding) { S.word.set(); } else if (clock > 4.6) { clock = 0; item += 1; }
  };
  // Red traffic either side once you're in the thick of it.
  const queue = () => { const at = p * 5; const on = at > 2.4 && at < 3.7; if (!on) { if (S.jamCars.length) S.clearJam(); return; } if (!S.jamCars.length || S.jamCars.every((c) => c.z > car.z - 30)) S.setJam(car.z - (S.jamCars.length ? 42 : 20), { lanes: [LANES[0], LANES[2], LANES[3]], rows: 20 }); };
  const drive = (dt) => {
    const at = Math.min(4.9999, Math.max(0, p * 5)), i = Math.floor(at), k = S.ease.both(at - i);
    const ease = S.reduced ? 1 : 1 - Math.exp(-dt * 6);
    for (const key of ['back', 'up', 'swing', 'ahead', 'aimY', 'zoom']) { now[key] += (SHOTS[i][key] + (SHOTS[i + 1][key] - SHOTS[i][key]) * k - now[key]) * ease; cam[key] = now[key]; }
    const n = Math.round(p * 5); if (n !== night) { const first = night < 0; night = n; S.setNight(SHOTS[n].night, first); }
    words(dt); queue();
  };
  return {
    /** Takes over the road: at the start, and again when the opening has finished. */
    start() { S.reset(); S.word.shape({ hint: '' }); live = true; clock = 0; car.speed = car.want = 24; night = -1; Object.assign(now, SHOTS[0]); drive(1); S.each.add(drive); },
    stop() { live = false; },
    setScroll(v) { p = Math.min(1, Math.max(0, v)); },
    /** The car leans towards your finger or mouse. */
    setPointer(x) { if (!live || S.reduced) return; car.aim = x === null || x === undefined ? LANES[1] : Math.max(-5, Math.min(5, x * 6)); },
  };
}
