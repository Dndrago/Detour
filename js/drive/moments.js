// The two slow reveals, kept for the answers worth making a fuss of. Everything else is over in a second.
//   the slow climb  a top 10 answer: the board counts up from 10, slower and louder each time
//   the odds climb  a secret road: the road lifts off the bridge while the odds run up, then drops you back over the traffic
import { LANES } from './stage.js';
import { makeRoad, lean, smooth } from './fork.js';

const AMBER = '#ffb52e', ORANGE = '#ff8a2a', RED = '#ff3a44', VIOLET = '#e0d6ff', EDGE = '#7a5cff';
const X = LANES[1], TOP = 17, UP = 132, LENGTH = 214, SPEED = 38;

/** How long each place stays up, in ms. The last one before the top 3 is held by whoever called. */
const HOLD = { 10: 190, 9: 210, 8: 250, 7: 320, 6: 420, 5: 560 };

export function makeMoments(S, { sound }) {
  const { car, cam, ask, verdict } = S; let lift = null;

  /** Puts your answer and a place on the board. The closer to the top answers, the hotter the colour and the harder it lands. */
  function showPlace(word, n, cut) {
    const near = n - cut; const color = near <= 1 ? (S.cb ? ORANGE : RED) : near === 2 ? ORANGE : AMBER;
    verdict.face.count(word, `#${n}`, color);
    S.tween(150, (k) => { const s = 1.16 - 0.16 * k; verdict.panel.scale.set(s, s, 1); }, S.ease.out);
  }

  /** Counts up from 10 and stops on `place`, or one short of the top answers if it's one of them. */
  async function climb(word, place, cut) {
    const stop = Math.max(place, cut + 1); verdict.hold = ask.hold ?? S.signAt; ask.hide(); verdict.place(car.z - verdict.hold);
    for (let n = 10; n >= stop; n--) {
      const k = (10 - n) / (9 - cut); showPlace(word, n, cut); sound.climbTick(10 - n, 1 + k * 2.2); S.jolt(0.04 + k * 0.22);
      if (n > stop) await S.wait(HOLD[n]);
    }
  }

  function makeLift() {
    const path = (s) => ({ x: 0, y: 0.03 + (s < UP ? TOP * smooth((s - 6) / (UP - 6)) : TOP * (1 - smooth((s - UP) / (LENGTH - UP - 6)))), half: 3.1 });
    const wall = (side) => (s) => (path(s).y > 0.5 ? side * 3.1 : null);
    const road = makeRoad(S, { path, length: LENGTH, step: 2, half: 3.1, left: wall(-1), right: wall(1), rail: new S.THREE.Color(EDGE) });
    return road;
  }

  /**
   * Up and over. `odds` is the N in "1 in N". `onTop` runs at the top, when the number has stopped.
   * Resolves with the wheels back on the bridge.
   */
  async function oddsClimb(odds, { label, onTop }) {
    lift ||= makeLift(); const { group, path } = lift;
    const from = car.z - 12; group.position.set(X, 0, from); group.visible = true; car.aim = X; car.want = car.speed = SPEED; car.grip = 5;
    const at = () => Math.max(0, from - car.z);
    S.setJam(from - 34, { rows: 23 });
    const far = ask.hold ?? S.signAt; ask.hide(); verdict.hold = far; verdict.place(car.z - far); verdict.g.children[0].visible = false;
    // From outside, the camera has to ride up with the car, and stay above the road behind it.
    // At the top it leans out over the edge, so you see how far down the traffic is.
    const eye = new S.THREE.Vector3(), aim = new S.THREE.Vector3(); let height = cam.up; const own = !cam.hold;
    const chase = { eye, aim, update(dt = 0) {
      const s = at(), back = cam.back + 0.6; const want = Math.max(path(s).y, path(Math.max(0, s - back)).y) + cam.up; height += (want - height) * (dt ? 1 - Math.exp(-dt * 9) : 1);
      const out = Math.sin(Math.PI * Math.min(1, s / LENGTH)) ** 2; verdict.g.position.x = -4.6 * out; eye.set(cam.x + 4.2 * out, height + 1.4 * out, car.z + back); aim.set(car.x - 3 * out, cam.aimY + path(Math.min(LENGTH, s + 12)).y * 0.65 + path(s).y * 0.35, car.z - cam.ahead);
    } };
    chase.update(); if (own) cam.hold = chase;
    const ride = () => {
      const s = at(); if (s >= LENGTH) return; const p = path(s), l = s > 1 ? lean(path, s) : { climb: 0 };
      car.y = p.y; car.pitch = l.climb; S.ground.y = p.y; S.ground.slope = Math.tan(l.climb);
      verdict.g.position.y = path(Math.min(LENGTH, s + far)).y * 0.8 + p.y * 0.2;
    };
    S.each.add(ride);
    // The number runs up with the road: tens, hundreds, thousands.
    const power = Math.log10(odds); let shown = '', last = 0, n = 0;
    const put = (v) => { const text = label(v); if (text === shown) return; shown = text; verdict.face.count('', text, v > 100 ? VIOLET : AMBER); sound.climbTick(Math.min(16, n++ * 0.6), 0.8 + v / odds); };
    const tidy = (v) => { const step = 10 ** Math.max(0, Math.floor(Math.log10(v)) - 1); return Math.min(odds, Math.round(v / step) * step); };
    put(10);
    await S.until(() => { const k = Math.min(1, at() / (UP - 8)); const now = performance.now(); if (k >= 1 || now - last > 55) { last = now; put(k >= 1 ? odds : tidy(10 ** (1 + (power - 1) * Math.sin((k * Math.PI) / 2)))); } return k >= 1; });
    onTop(); S.flash(0.22); S.jolt(0.35);
    S.sparks(46, car.x, car.y + 1, car.z - 3, { vz: -22, vy: 5, spread: 7, colors: [new S.THREE.Color(VIOLET), new S.THREE.Color('#ffd257'), new S.THREE.Color('#ffffff')], size: 0.3, life: 1.3 });
    S.slowMo(0.45, 700);
    await S.until(() => at() >= LENGTH - 7);
    S.each.delete(ride); Object.assign(S.ground, { y: 0, slope: 0 }); car.y = 0; car.pitch = 0; if (own && cam.hold === chase) cam.hold = null; car.grip = 3.2;
    S.jolt(0.9); sound.thud(true); for (const x of [-0.8, 0.8]) S.sparks(20, car.x + x, 0.1, car.z + 1, { vz: -18, spread: 5 });
    S.tween(420, (k) => { car.heave = -0.16 * Math.sin(Math.PI * k) * (1 - k); }).then(() => { car.heave = 0; });
  }

  /** Puts everything back where the ordinary answers expect it. */
  function clear() { verdict.hide(); verdict.g.position.x = verdict.g.position.y = 0; verdict.g.children[0].visible = true; verdict.panel.scale.set(1, 1, 1); if (lift) lift.group.visible = false; }
  return { climb, showPlace, oddsClimb, clear };
}
