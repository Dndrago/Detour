// The opening: five shots, no captions. Everyone on the bridge has the same answer. You don't.
import { LANES } from './stage.js';
import { makeTraffic } from './traffic.js';

const QUESTION = 'Name a pizza topping', THEIRS = 'Pepperoni', YOURS = 'Pineapple';

/**
 * Plays it on a stage. `onTitle` runs when the name should hit the screen. Returns { done, stop }.
 * Uses only sounds that are already in the game.
 */
export function playIntro(S, { sound, onTitle = () => {} }) {
  const { THREE, car, cam } = S; const road = makeTraffic(S, { sound }); let dead = false;
  const eye = new THREE.Vector3(), aim = new THREE.Vector3(); let shaky = 0.04;
  const hand = (dt, t) => { if (S.reduced) return; eye.x += Math.sin(t * 1.9) * shaky * dt * 3; eye.y += Math.sin(t * 2.7 + 1) * shaky * dt * 3; };
  /** One camera move between two set-ups: [eye, aim] to [eye, aim]. With reduced motion it's a still. */
  function shot(ms, a, b, e = S.ease.both) {
    cam.hold = { eye, aim }; const mix = (p, q, k) => p + (q - p) * k;
    const put = (k) => { eye.set(...a[0].map((v, i) => mix(v, b[0][i], k))); aim.set(...a[1].map((v, i) => mix(v, b[1][i], k))); };
    if (S.reduced) { put(0.75); return S.wait(Math.min(ms, 1700)); }
    put(0); return S.tween(ms, put, e);
  }
  const alive = () => { if (dead) throw new Error('stopped'); };
  const crawl = (dt) => { for (const c of S.jamCars) c.z -= dt * 0.9; S.writeJam(); };

  /** Puts the answer board back up where the game expects it. */
  const unboard = () => { S.verdict.hide(); S.verdict.g.position.y = 0; S.verdict.g.children[0].visible = true; };

  async function roll() {
    S.reset(); S.setFrame(0, 0, 1); S.setNight(0, true); S.each.add(hand);
    /* 1. The bridge at night, solid with traffic, and one question over all of it. */
    Object.assign(car, { speed: 0, want: 0, free: false, headlights: 0, x: LANES[1], aim: LANES[1] });
    S.setJam(-9, { rows: 18 }); S.each.add(crawl);
    S.ask.face.sign(QUESTION); S.ask.place(-62);
    await shot(3300, [[0, 34, 52], [0, 10, -40]], [[0, 7.2, -30], [0, 7.4, -62]]); alive();
    /* 2. Down among them. Every roof lights up with the same word. */
    await cutTo(() => { S.ask.hide(); shaky = 0.09; });
    let lit = 0; const n = 12;
    const lights = S.tween(S.reduced ? 1 : 1500, (k) => { const now = Math.ceil(k * n); if (now > lit) { lit = now; S.tagJam(THEIRS, { share: now / n }); sound.climbTick(now); if (now === n) sound.thud(true); } }, S.ease.line);
    await shot(3000, [[-7.7, 2.5, 4], [1.5, 1.7, -16]], [[-7.7, 2.1, -27], [2.2, 1.7, -47]], S.ease.line); await lights; alive();
    /* 3. You, at the back. Your lights come on. */
    await cutTo(() => { S.setJam(-26, { rows: 12 }); S.tagJam(THEIRS); S.each.delete(crawl); car.headlights = 0; shaky = 0.05; cam.zoom = 0.62; });
    S.wait(620).then(() => { if (dead) return; car.headlights = 1; S.flash(0.12); sound.press(); });
    await shot(1900, [[2.6, 0.75, -9.4], [-1.75, 1, 0]], [[1.2, 0.85, -8], [-1.8, 0.95, 0]]); alive();
    /* 4. Over your roof: the question, and your answer going up under it a letter at a time. */
    const up = (n) => S.verdict.face.matrix(YOURS.slice(0, n), { lines: 1 });
    await cutTo(() => { cam.zoom = 1; car.headlights = 1; S.ask.face.sign(QUESTION); S.ask.place(-21); up(0); S.verdict.place(-20.6); S.verdict.g.position.y = -3.5; S.verdict.g.children[0].visible = false; shaky = 0.03; });
    const typing = (async () => { for (let i = 1; i <= YOURS.length; i++) { await S.wait(S.reduced ? 1 : i === 1 ? 260 : 105); if (dead) return; up(i); sound.key(); } })();
    const off = innerWidth < innerHeight ? 11 : 6.5;
    await shot(2100, [[-0.6, 3, off], [-0.2, 4.4, -20]], [[-0.4, 3.3, off - 2.2], [-0.1, 4.7, -20]], S.ease.out); await typing; alive();
    /* 5. Foot down, and over the lot of them. */
    sound.submit();
    await cutTo(() => { S.clearJam(); S.ask.hide(); unboard(); cam.hold = null; Object.assign(cam, { back: 5.4, up: 1.25, swing: 0.28, ahead: 12, aimY: 1.5, zoom: 1.05 }); car.free = true; car.speed = 8; car.want = 30; });
    let side = false; const far = innerWidth < innerHeight ? 10.4 : 8.6; // further back on a phone, so the whole car fits
    const beside = () => { if (S.reduced || dead || car.y < 1.2 || side) return; side = true; const h = { eye: new THREE.Vector3(), aim: new THREE.Vector3(), t: 0, update(dt) { h.t += dt; const a = -0.35 + h.t * 1.15; h.eye.set(car.x + Math.cos(a) * far, car.y + 2.4, car.z + Math.sin(a) * far); h.aim.set(car.x, car.y * 0.78 + 0.2, car.z - 0.3); if (car.y < 0.1) cam.hold = null; } }; h.update(0); cam.hold = h; };
    S.each.add(beside);
    const seen = S.reduced ? null : S.until(() => S.jamCars.length > 0).then(() => { if (!dead) S.tagJam(THEIRS); });
    await road.meet({ result: 'safe', road: 'secret', answer: YOURS }, { cruise: 26, onFate: () => sound.secret() }); await seen; alive();
    S.each.delete(beside); cam.hold = null;
    /* The name. */
    Object.assign(cam, { back: 7, up: 1.6, swing: 0.1, ahead: 14, aimY: 3 }); car.want = 40; car.aim = -1.8; S.jolt(1.2); S.flash(0.25); sound.thud(true); onTitle();
    S.move(cam, { back: 15, up: 3.4, swing: 0, aimY: 4.6 }, 2200, S.ease.out); await S.wait(S.reduced ? 1200 : 2300);
  }
  const cutTo = async (fn) => { if (S.reduced) { fn(); return; } await S.cut(fn); };
  return { done: roll().catch((e) => { if (!dead) throw e; }), stop() { dead = true; unboard(); S.reset(); } };
}
