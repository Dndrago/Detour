// Today's game, and every other run of plain questions: the question on the sign, your answer across the road.
// Beyond the City uses it too, on a road out of town.
import { makeTraffic } from './traffic.js';

export function createDaily(S, { sound, scares }) {
  const { car, cam } = S; const road = makeTraffic(S, { sound, scares }); const CRUISE = 25;
  return {
    road,
    /** The start screen: a slow look round the car while the road goes by. */
    idle() {
      S.reset(); Object.assign(cam, { back: 6.8, up: 1.5, swing: 0.62, ahead: 4, aimY: 1.5 }); car.speed = car.want = 22;
      if (!S.reduced) S.each.add((dt, t) => { cam.swing = 0.62 + Math.sin(t * 0.16) * 0.3; cam.up = 1.5 + Math.sin(t * 0.11) * 0.35; });
    },
    begin() { S.reset(); Object.assign(cam, road.home); car.speed = 12; car.want = CRUISE; },
    question(prompt) { car.hazard = false; car.brake = 0; S.move(cam, road.home, 500); return road.askOnSign(prompt); },
    crash: () => road.clip(),
    answer: (res, opts) => road.meet(res, { cruise: CRUISE, ...opts }),
    empty: () => road.rollOut(),
    async home() {
      S.ask.hide(); car.want = 16; S.move(cam, { back: 9, up: 2, aimY: 3, swing: 0.16 }, 2600);
      await S.tween(S.reduced ? 300 : 3000, (k) => S.setSun(k), S.ease.both);
    },
  };
}
