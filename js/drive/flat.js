// Flat Tyre, on the road. Every question stands a letter in your way: you go through it, it bursts, and so does
// something on the car. By the last one you're on bare rims with the bumper hanging off.
import { makeTraffic } from './traffic.js';
import { LANES } from './stage.js';

const SPEED = [27, 26, 24, 22, 20, 18, 16.5, 15, 14];

export function createFlat(S, { sound, scares }) {
  const { car, cam, parts } = S; const road = makeTraffic(S, { sound, scares }); let hurt = 0;
  // What each question breaks, in order.
  const BREAK = [
    () => burst(0), () => burst(1), () => burst(3), () => burst(2),
    () => { car.scrape = 1; if (!S.reduced) S.tween(500, (k) => { parts.bumper.rotation.z = 0.26 * k; parts.bumper.position.set(0.02, -0.02 - 0.1 * k, 0.06 * k); }, S.ease.out); else parts.bumper.rotation.z = 0.26; },
    () => { parts.pipe.visible = false; parts.plate.rotation.z = -0.3; bits('#9aa0ad', 9); },
    () => { car.flicker = 1; },
    () => { parts.bumper.visible = false; car.scrape = 2; bits('#1b1e29', 16); },
  ];
  const bits = (color, n) => { for (let i = 0; i < n; i++) S.toss({ x: car.x + S.R(-0.8, 0.8), y: 0.5, z: car.z + 2, vx: S.R(-3, 3), vy: S.R(1, 5), vz: -car.speed * S.R(0.2, 0.8), sx: S.R(0.1, 0.5), sy: 0.06, sz: S.R(0.08, 0.3), color, life: 3 }); };
  function burst(i) {
    car.burst[i] = true; const w = S.wheels[i];
    S.tween(S.reduced ? 1 : 260, (k) => { car.drop[i] = 0.15 * k; }, S.ease.out);
    for (let n = 0; n < 16 && !S.reduced; n++) S.toss({ x: car.x + w.x, y: 0.4, z: car.z + w.z, vx: Math.sign(w.x) * S.R(1, 7), vy: S.R(1, 7), vz: -car.speed * S.R(0, 0.7), sx: S.R(0.08, 0.3), sy: 0.05, sz: S.R(0.1, 0.4), color: '#15161c', life: 3 });
    S.smoke(5, car.x + w.x, 0.3, car.z + w.z, { size: 1.8, vz: -car.speed * 0.5, alpha: 0.45 });
  }
  const mood = () => { car.wobble = Math.min(1, hurt * 0.15); car.want = SPEED[hurt]; };
  /** Rims on tarmac. */
  const grind = (dt) => {
    if (S.reduced || car.y > 0.1 || car.speed < 2) return;
    S.wheels.forEach((w, i) => { if (car.burst[i] && Math.random() < dt * (hurt > 4 ? 42 : 26)) S.sparks(hurt > 4 ? 2 : 1, car.x + w.x, 0.07, car.z + w.z + 0.2, { vx: 0, vy: 1.4, vz: -car.speed * 0.45, spread: 1.7, size: 0.13, life: 0.5 }); });
    if (car.scrape && Math.random() < dt * 40) S.sparks(2, car.x + (car.scrape === 1 ? 0.6 : S.R(-0.6, 0.6)), 0.08, car.z + 2.15, { vy: 1.6, vz: -car.speed * 0.4, spread: 1.6, size: 0.15 });
    if (hurt > 5 && Math.random() < dt * 5) S.smoke(1, car.x, 0.8, car.z - 1.7, { size: 1.3, vz: -car.speed * 0.75, alpha: 0.22, life: 1.4 });
  };

  return {
    road,
    /** The start screen: letters burst one after another. */
    idle() { S.reset(); hurt = 0; Object.assign(cam, { back: 6.4, up: 1.75, swing: 0.5, ahead: 5, aimY: 1.1 }); car.speed = car.want = 24; if (S.reduced) return;
      let at = null; const stand = (l) => () => { car.aim = LANES[1]; at = S.standLetter(l, { x: LANES[1], z: car.z - 60 }).z; };
      S.cycle([[4, stand('A')], [4, stand('E')], [4, stand('T')]]);
      S.each.add(() => { if (at !== null && car.z - 2.1 <= at) { at = null; S.burstLetter(car.speed); } });
    },
    /** n is the question, from 0. Anything already broken stays broken when a run is picked up again. */
    begin(n = 0) {
      S.reset(); S.each.add(grind); hurt = 0;
      for (let i = 0; i < n; i++) { BREAK[i](); hurt = i + 1; } mood(); car.speed = car.want;
    },
    async question(prompt, n, letter) {
      car.hazard = false; car.brake = 0; road.askOnSign(prompt); S.move(cam, road.home, 500);
      if (S.reduced) { BREAK[n]?.(); hurt = n + 1; mood(); return; }
      car.aim = LANES[1];
      const L = S.standLetter(letter, { x: LANES[1], z: car.z - Math.max(24, car.speed * 1.15) });
      await S.until(() => car.z - 2.1 <= L.z);
      S.burstLetter(car.speed); S.jolt(1.5); S.flash(0.35); sound.thud(true); S.slowMo(0.3, 380);
      S.sparks(50, car.x, 1.2, car.z - 2.2, { vz: -car.speed * 0.8, spread: 7, colors: [new S.THREE.Color('#ff6b72'), new S.THREE.Color('#ffd0c0')], life: 0.9, size: 0.3 });
      BREAK[n]?.(); hurt = n + 1; mood();
      S.tween(700, (k) => { car.tilt = Math.sin(k * 9) * 0.05 * (1 - k); }, S.ease.line);
      car.vx += (n % 2 ? 1 : -1) * 3.4;
    },
    /** They tried a letter they haven't got: the car coughs. */
    cough() { if (S.reduced) return; S.jolt(0.3); car.speed *= 0.93; S.smoke(3, car.x + 0.5, 0.4, car.z + 2.2, { size: 0.9, vz: -car.speed * 0.6, alpha: 0.4 }); },
    crash: () => road.clip(),
    answer: (res, opts) => road.meet(res, { cruise: SPEED[hurt], ...opts }),
    empty: () => road.rollOut(),
    /** All eight: over the line on the rims, into the sunrise. */
    async home() {
      S.ask.hide(); car.want = 13; S.setNight(5);
      S.move(cam, { back: 9, up: 1.5, aimY: 2.8, swing: 0.12 }, 2600);
      await S.tween(S.reduced ? 300 : 3000, (k) => S.setSun(k), S.ease.both);
    },
  };
}
