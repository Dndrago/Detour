// Set the Trap: the word your friend picked is written on a truck, waiting down a side road with its lights off.
import { LANES } from './stage.js';
import { makeTraffic } from './traffic.js';
import { makeTruck } from './truck.js';
import { signMaterial } from './shade.js';
import { makeFace } from './signs.js';
import { Kit, gantryFrame } from './models.js';

const PARK = -13.5; // where its nose waits, off to the left of the bridge
const WIDE = 5.2; // half the width of the side road

export function createTrap(S, { sound, scares, scare }) {
  const { THREE, car, cam } = S; const road = makeTraffic(S, { sound, scares }); const truck = makeTruck(S);
  const put = (geo, mat, order = 3) => { const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = order; return m; };
  /* ---------- the junction ---------- */
  const junction = new THREE.Group(); const C = (h) => new THREE.Color(h);
  { const k = new Kit(); const tar = { color: C('#20232f'), gloss: 0.35 }, stone = { color: C('#3b4056'), gloss: 0.08 }, line = { color: C('#c9c9c2') }, rail = { color: C('#ffb347'), light: 4 };
    k.box(52, 0.3, WIDE * 2, -34.2, -0.14, 0, tar); k.box(52, 2.2, WIDE * 2 - 0.6, -34.2, -1.3, 0, { color: C('#1c1f2d'), gloss: 0 }); for (const s of [-1, 1]) { k.box(51, 0.86, 0.34, -34.4, 0.38, s * WIDE, stone); k.box(51, 0.045, 0.02, -34.4, 0.6, s * (WIDE - 0.19), rail); }
    for (let i = 0; i < 6; i++) k.box(0.5, 0.02, 0.9, -8.9, 0.03, -3.9 + i * 1.56, line); junction.add(put(k.build(), S.solidMat)); }
  // The question, hung over the side road for whoever's setting the trap.
  const hang = new THREE.Group(); const face = makeFace(15.6, 4, S.small ? 64 : 80), ask = put(new THREE.PlaneGeometry(6.6, 1.69), signMaterial(S.U, face.tex), 6); ask.material.uniforms.uLitUp.value = 1; ask.position.set(0, 6.35, 0.2); hang.add(put(gantryFrame(4.6, 7.4), S.solidMat), ask); hang.rotation.y = Math.PI / 2; hang.position.x = -12.6; junction.add(hang);
  junction.visible = false; S.scene.add(junction);
  // The word down the side of the trailer, for when it goes past.
  const sideFace = makeFace(9.4, 3, 60), side = put(new THREE.PlaneGeometry(9.4, 3).rotateY(Math.PI / 2), signMaterial(S.U, sideFace.tex), 6); side.position.set(1.34, 2.75, 9.6); truck.group.add(side); side.visible = false;
  // Its lights across the road.
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; { const c = cv.getContext('2d'); const g = c.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, 'rgba(255,240,210,0.62)'); g.addColorStop(1, 'rgba(255,240,210,0)'); c.filter = 'blur(7px)'; c.fillStyle = g; c.beginPath(); c.moveTo(4, 44); c.lineTo(4, 84); c.lineTo(256, 122); c.lineTo(256, 6); c.fill(); }
  const pool = put(new THREE.PlaneGeometry(24, 12).rotateX(-Math.PI / 2), signMaterial(S.U, new THREE.CanvasTexture(cv)), 3); pool.material.depthWrite = false; S.scene.add(pool);

  let mode = 'idle', lights = 1, nose = PARK, height = 0, J = 0, idleHum = 0;
  function each(dt) { idleHum += dt; const g = truck.group; g.position.set(nose, height + (S.reduced || !lights ? 0 : Math.abs(Math.sin(idleHum * 16)) * 0.012), J); g.rotation.y = -Math.PI / 2; truck.light(lights, 0.62); pool.visible = g.visible && lights > 0.3 && height > -0.5; pool.position.set(nose + 12.4, 0.045, J); pool.material.uniforms.uShow.value = lights; }
  /** Puts the junction and the truck at z. */
  function lay(z) { J = z; nose = PARK; height = 0; junction.position.z = z; junction.visible = truck.group.visible = true; S.openEdge(z + WIDE, z - WIDE); hang.visible = false; side.visible = false; truck.group.rotation.z = 0; }
  function clear() { junction.visible = truck.group.visible = false; S.openEdge(); }
  const write = (word) => { truck.say(word); sideFace.sign(word, { face: S.cb ? 'badcb' : 'bad', lines: 1, note: 'The trapped word' }); }; side.material.uniforms.uLitUp.value = 1.1;
  const show = (on) => { S.root.visible = on; car.headlights = on ? 1 : 0; S.U.uTail.value = on ? 0.5 : 0; };
  function start() { S.reset(); S.each.add(each); clear(); show(true); lights = 1; mode = 'road'; car.speed = car.want = 26; }
  /** Standing in the road, looking down the side street at it. */
  function face2face(far = S.wide > 1 ? 13 : 15) {
    start(); mode = 'set'; show(false); car.speed = car.want = 0; car.x = car.aim = 30; lay(Math.round(car.z / 36) * 36 - 18); const h = { eye: new THREE.Vector3(PARK + far, 2.2, J + 1.6), aim: new THREE.Vector3(PARK, S.wide > 1 ? 3.75 : 3.5, J - 0.1) }; cam.hold = h; let t = 0; S.each.add((dt) => { if (S.reduced) return; t += dt; h.eye.z = J + 1.6 * Math.cos(t * 0.35); });
  }
  const quote = (w) => w.charAt(0).toUpperCase() + w.slice(1);

  return {
    road,
    get mode() { return mode; },
    idle() { face2face(12); mode = 'idle'; S.cycle([[2.2, () => truck.say(quote('mushroom'))], [1.8, () => truck.say("Don't say it")]]); },
    begin() { start(); },
    /** Whoever has the phone is choosing the word. */
    set(prompt) { const lay2 = () => { face2face(); hang.visible = true; face.sign(prompt, { face: S.look, lines: 2 }); truck.say('?', '#ffb52e'); }; if (S.reduced) { lay2(); return Promise.resolve(); } return S.cut(lay2); },
    /** Each letter goes up on the truck as it's typed. */
    spell(text) { if (mode === 'set') truck.say(text.trim() || '?', text.trim() ? '#ff3a2a' : '#ffb52e'); },
    /** The word's in. It goes dark, and you drive off none the wiser. */
    async armed(word) { truck.say(quote(word)); sound.thud(true); S.jolt(0.3); await S.wait(S.reduced ? 300 : 750); if (!S.reduced) for (const v of [0, 1, 0]) { lights = v; await S.wait(80); } lights = 0; await S.wait(S.reduced ? 100 : 450); const on = () => { start(); S.verdict.face.matrix('Trap set', { color: '#ffb52e', lines: 1 }); S.verdict.hold = 27; }; if (S.reduced) on(); else await S.cut(on); },
    question(prompt) { if (mode !== 'road') start(); S.verdict.hide(); S.move(cam, road.home, 500); car.aim = LANES[1]; road.askOnSign(prompt); },
    crash: () => road.clip(), cough() {},
    /** dodged: the trapped word, if you got past without saying it. */
    async answer(res, { onFate, dodged }) {
      await road.meet(res, { cruise: 27, onFate }); if (res.result === 'banned' || !dodged) return;
      write(quote(dodged)); if (S.reduced) { S.verdict.face.sign(quote(dodged), { face: 'plain', note: 'The trapped word', lines: 1 }); S.verdict.hold = 30; await S.wait(1300); S.verdict.hide(); return; }
      // It comes out anyway, a second too soon.
      lay(car.z - 66); side.visible = true; lights = 0; car.want = 29; await S.until(() => car.z - J < 33); lights = 1; sound.thud(true); S.jolt(0.4); await S.wait(160);
      car.brake = 1; car.want = 6; car.hazard = true; S.move(cam, { zoom: 1.12, up: 2.3, aimY: 2.6 }, 300, S.ease.out); let bangs = 0;
      await S.tween(1500, (k) => { nose = PARK + 47 * k; if (nose > 8 && !bangs) { bangs = 1; S.jolt(1.3); sound.crash(); S.sparks(70, 8.4, 0.8, J, { vx: 10, vy: 5, spread: 8, life: 1.1 }); for (let i = 0; i < 30; i++) S.toss({ x: 8.4, y: 0.6, z: J + S.R(-1.5, 1.5), vx: S.R(3, 14), vy: S.R(2, 9), vz: S.R(-4, 4), sx: S.R(0.1, 0.5), sy: S.R(0.1, 0.4), sz: S.R(0.1, 0.5), color: '#3b4056', life: 3 }); } const past = Math.max(0, nose - 17) / 17; height = -13 * past * past; truck.group.rotation.z = 0; }, S.ease.line);
      car.brake = 0; car.hazard = false; car.want = 30; S.move(cam, road.home, 700); await S.wait(450); clear();
    },
    /** You said it. */
    async hit(word) {
      mode = 'hit'; write(quote(word)); S.setFrame(0, 0, 400);
      if (S.reduced) { S.ask.hide(); lay(car.z - 4); nose = -5; car.want = car.speed = 0; car.hazard = true; await S.wait(1800); return; }
      // It all looks fine. That's the trick.
      S.ask.hold = null; car.want = 32; car.speed = 30; S.verdict.face.sign(quote(word), { face: 'safe', note: 'Safe', lines: 1 }); S.verdict.place(car.z - 95); lay(car.z - 74); lights = 0; sound.thud(); S.wait(700).then(() => sound.thud()); S.move(cam, { back: 7.2, zoom: 1.06 }, 700, S.ease.out);
      await S.until(() => car.z - J < 26); lights = 1; S.flash(0.4); sound.thud(true); S.move(cam, { swing: 1.05, back: 8, up: 2.2, ahead: 3, aimY: 1.8, follow: 1 }, 420, S.ease.out); S.slowMo(0.3, 900);
      const from = car.z - J; await S.until(() => { nose = PARK + (car.x - 1.3 - PARK) * Math.min(1, 1 - (car.z - J) / from) ** 1.5; return car.z <= J + 0.2; });
      if (scares()) scare.hit(); else sound.crash(); S.flash(1); S.jolt(3); car.free = false; car.speed = 0; car.hazard = true; const x = car.x, z = car.z, n = nose; S.sparks(120, x, 1, z, { vx: 12, vy: 6, spread: 11, life: 1.3, size: 0.3 });
      for (let i = 0; i < 60; i++) S.toss({ x, y: S.R(0.4, 1.4), z: z + S.R(-1.5, 1.5), vx: S.R(4, 20), vy: S.R(2, 11), vz: S.R(-9, 5), sx: S.R(0.05, 0.35), sy: S.R(0.03, 0.12), sz: S.R(0.05, 0.35), color: ['#f5b83d', '#cfe6ff', '#1b1e29', '#ff2230'][i % 4], life: 5 });
      // Over the side you go, while the camera stays to read the truck.
      const e0 = S.eye.clone(), a0 = S.aim.clone(), h = { eye: e0.clone(), aim: a0.clone() }; cam.hold = h; const e1 = new THREE.Vector3(7.4, 1.7, J + 2.2), a1 = new THREE.Vector3(-8, 3.6, J - 0.6);
      S.slowMo(0.35, 1000); const roar = () => S.jolt(0.8); S.each.add(roar); S.wait(800).then(() => S.each.delete(roar));
      S.tween(1500, (k) => { car.x = x + 25 * k; car.y = 13 * k - 26 * k * k; car.z = z - 9 * k; car.turn = -3 * k; car.tilt = -7.5 * k; car.pitch = 2 * k; if (k > 0.98) S.root.visible = false; }, S.ease.line);
      S.tween(900, (k) => { nose = n + 1.1 * k; }, S.ease.out); await S.tween(1000, (k) => { h.eye.lerpVectors(e0, e1, k); h.aim.lerpVectors(a0, a1, k); }, S.ease.both);
      S.smoke(12, nose + 0.6, 1, J, { up: 1.6, size: 2, life: 2.4, alpha: 0.3 }); await S.wait(1100); truck.say('You lose'); sound.thud(true); S.jolt(0.4); await S.wait(1500);
    },
    empty: () => road.rollOut(),
    async home() { clear(); S.ask.hide(); S.verdict.hide(); show(true); S.move(cam, { back: 9, up: 1.7, aimY: 2.8 }, 1200); car.want = 24; S.setNight(5); await S.tween(S.reduced ? 300 : 3000, (k) => S.setSun(k), S.ease.both); },
    spots: () => [],
  };
}
