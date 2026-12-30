// The opening. Every night the city asks a question, everyone gives the same answer, and so everyone is stuck on the same
// road. One driver, who is only ever two eyes in the dark, says something else.
import { LANES, TRAFFIC } from './stage.js';
import { Kit } from './models.js';
import { makeFace } from './signs.js';
import { signMaterial, solid } from './shade.js';
import { makeRoad, makeSlip, lean } from './fork.js';

const QUESTION = 'Name a pizza topping', THEIRS = 'Pepperoni';
/** Everything that's said, and how long each line needs, in ms. */
export const LINES = {
  asks: { text: 'Every night, the city asks a question.', ms: 4300 },
  same: { text: 'Everyone gives the same answer.', ms: 3300 },
  road: { text: 'So everyone takes the same road.', ms: 3300 },
  stuck: { text: 'It’s been jammed for years.', ms: 2900 },
  yours: { text: 'Pineapple.', ms: 1300, driver: true },
  left: { text: 'Nobody has ever left the city.', ms: 3600 },
  you: { text: 'Will you?', ms: 2000 },
};
const SIGNS = ['DON’T FOLLOW THE CROWD', 'DON’T SAY THE TOP 3'];

/** Two eyes behind the windscreen, the same ones as in the logo. look: 0 straight ahead to 1 sideways. open: 0 shut to 1. */
function makeEyes(S) {
  const { THREE } = S; const cv = document.createElement('canvas'); cv.width = 512; cv.height = 160; const c = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8; const mat = signMaterial(S.U, tex); mat.uniforms.uLitUp.value = 1.08; mat.depthTest = false; mat.depthWrite = false;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.35).rotateY(Math.PI), mat); m.position.set(0, 1.21, -0.5); m.renderOrder = 12; m.frustumCulled = false; m.visible = false; S.shell.add(m);
  const state = { look: 0, open: 0 }; let was = '';
  const dome = (r, tall) => { c.beginPath(); c.ellipse(0, 0, r, Math.max(0.01, tall), 0, Math.PI, Math.PI * 2); c.closePath(); };
  function draw() {
    const now = `${state.look.toFixed(3)}|${state.open.toFixed(3)}`; if (now === was) return; was = now;
    c.clearRect(0, 0, 512, 160); if (state.open > 0.02) for (const x of [150, 362]) {
      c.save(); c.translate(x, 122); c.rotate(x < 256 ? -0.06 : -0.06); c.shadowColor = 'rgba(255, 236, 196, 0.95)'; c.shadowBlur = 30; c.fillStyle = '#fffdf6'; dome(74, 78 * state.open); c.fill(); c.shadowBlur = 0;
      dome(74, 78 * state.open); c.clip(); c.translate(state.look * 33, 0); c.fillStyle = '#14131f'; dome(35, 52 * Math.min(1, state.open * 1.1)); c.fill(); c.restore();
    }
    tex.needsUpdate = true;
  }
  return { m, state, draw, async blink() { await S.tween(90, (k) => { state.open = 1 - k; }); await S.tween(130, (k) => { state.open = k; }); }, dispose() { S.shell.remove(m); m.geometry.dispose(); mat.dispose(); tex.dispose(); } };
}

/** The rest of the city's traffic: thousands of cars, too far off to need detail, on this bridge and the ones either side. */
function makeCrowd(S) {
  const { THREE } = S; const roads = [[-27, -2.4], [27, -2.4], [-46, -5.5], [46, -5.5]].map(([x, y]) => {
    const r = makeRoad(S, { path: () => ({ x, y, half: 5.6 }), length: 760, step: 12, left: () => x - 5.6, right: () => x + 5.6, half: 5.6, pillars: [60, 120, 180, 240, 300, 360, 420] }); r.group.position.z = 70; r.group.visible = true; return r;
  });
  const at = []; const row = (x, y, from, to) => { for (let z = from; z > to; z -= S.R(5.7, 6.9)) at.push([x + S.R(-0.15, 0.15), y, z]); };
  for (const x of LANES) { row(x, 0, 70, 25); row(x, 0, -86, -640); } for (const [x, y] of [[-27, -2.4], [27, -2.4], [-46, -5.5], [46, -5.5]]) for (const d of [-3.6, 0, 3.6]) row(x + d, y, 60, S.small ? -430 : -640);
  const k = new Kit(); const paint = { color: new THREE.Color('#ffffff'), gloss: 0.5, paint: true }; const red = { color: new THREE.Color('#ff2230'), light: 1 };
  k.box(1.76, 0.62, 4.3, 0, 0.62, 0, paint); k.box(1.4, 0.5, 2.2, 0, 1.15, 0.3, { color: new THREE.Color('#0c1020'), gloss: 0.9 }); k.box(1.24, 0.08, 1.6, 0, 1.43, 0.3, paint); for (const s of [-1, 1]) k.box(0.4, 0.18, 0.08, s * 0.6, 0.77, 2.14, red);
  const mat = solid(S.U, { instanced: true }); mat.uniforms.uLit.value.set(1, 0.25, 0, 1); const m = new THREE.InstancedMesh(k.build(), mat, at.length); m.frustumCulled = false; m.renderOrder = 3; const M = new THREE.Matrix4(), tint = new THREE.Color();
  const lights = S.points(at.length); at.forEach(([x, y, z], i) => { m.setMatrixAt(i, M.makeTranslation(x, y, z)); m.setColorAt(i, tint.set(TRAFFIC[i % TRAFFIC.length])); lights.set(i, x, y + 0.8, z + 2.3, S.U.uRed.value, 2.5, 0.85); }); lights.done(); S.scene.add(m, lights.m);
  return { dispose() { for (const o of [m, lights.m, ...roads.map((r) => r.group)]) { S.scene.remove(o); o.traverse((q) => { q.geometry?.dispose(); if (q !== lights.m) q.material?.dispose(); }); } m.dispose(); } };
}

/** Signs on the hard shoulder. */
function makeSigns(S, zs) {
  const { THREE } = S; const g = new THREE.Group(); const k = new Kit(); const steel = { color: new THREE.Color('#646c86'), gloss: 0.4 }; const free = [];
  zs.forEach((z, i) => {
    const face = makeFace(4.4, 2.7, S.small ? 90 : 120); face.sign(SIGNS[i % 2], { face: 'pick', lines: 3 }); const mat = signMaterial(S.U, face.tex); mat.uniforms.uLitUp.value = 1; const m = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.7), mat); m.position.set(10.9, 3.5, z); m.rotation.y = -0.2; m.frustumCulled = false; m.renderOrder = 6; g.add(m); free.push(face.tex, mat, m.geometry);
    for (const d of [-1.5, 1.5]) k.box(0.14, 8, 0.14, 10.9 + d, 0.6, z - 0.62, steel);
  });
  const posts = new THREE.Mesh(k.build(), S.solidMat); posts.frustumCulled = false; posts.renderOrder = 3; g.add(posts); S.scene.add(g);
  return { dispose() { S.scene.remove(g); posts.geometry.dispose(); free.forEach((x) => x.dispose()); } };
}

/**
 * Plays it on a stage. `say(key)` shows and speaks a line, `whisper()` is all the drivers whispering, `dark(on, ms)` blacks out the screen, `onTitle` runs when the
 * name should hit. Returns { done, stop }.
 */
export function playIntro(S, { sound, say = () => {}, dark = () => {}, whisper = () => {}, onTitle = () => {} }) {
  const { THREE, car, cam } = S; let dead = false; const body = S.parts.body.material.uniforms; const fill = body.uFill.value; const paint = body.uTint.value.clone(); const dim = (k) => { body.uFill.value = fill * k; body.uTint.value.copy(paint).multiplyScalar(0.35 + 0.65 * k); };
  const eye = new THREE.Vector3(), aim = new THREE.Vector3(); let shaky = 0.04; const extras = []; const add = (x) => { extras.push(x); return x; };
  const hand = (dt, t) => { if (S.reduced) return; eye.x += Math.sin(t * 1.9) * shaky * dt * 3; eye.y += Math.sin(t * 2.7 + 1) * shaky * dt * 3; };
  /** One camera move between two set-ups: [eye, aim, zoom] to [eye, aim, zoom]. `on` is a point it travels with. With reduced motion it's a still. */
  function shot(ms, a, b, e = S.ease.both, on = null) {
    const mix = (p, q, k) => p + (q - p) * k; let k = 0;
    const put = () => { eye.set(...a[0].map((v, i) => mix(v, b[0][i], k))); aim.set(...a[1].map((v, i) => mix(v, b[1][i], k))); if (on) for (const v of [eye, aim]) { v.x += on.x; v.y += on.y; v.z += on.z; } cam.zoom = mix(a[2] || 1, b[2] || a[2] || 1, k); };
    cam.hold = { eye, aim, update: on ? put : null };
    if (S.reduced) { k = 0.75; put(); return S.wait(ms); }
    put(); return S.tween(ms, (v) => { k = v; put(); }, e);
  }
  const alive = () => { if (dead) throw new Error('stopped'); };
  const line = (key) => { if (dead) return null; say(key); return S.wait(LINES[key].ms); };
  const later = (ms, fn) => S.wait(ms).then(() => { if (!dead) fn(); });
  const cutTo = async (fn) => { alive(); if (S.reduced) fn(); else await S.cut(() => { if (!dead) fn(); }); alive(); };
  const tall = innerWidth < innerHeight;
  function tidy() { extras.splice(0).forEach((x) => x.dispose()); dim(1); cam.stay = null; S.faceBack(false); S.setAside(27); S.openEdge(); S.root.visible = true; }

  async function roll() {
    S.reset(); S.setFrame(0, 0, 1); S.setNight(0, true);
    /* 1. Nothing but the voice. The city is got ready behind it. */
    dark(true, 0); S.root.visible = false; S.setAside(500); const crowd = add(makeCrowd(S)); const signs = add(makeSigns(S, [-30, -66, -102])); const eyes = add(makeEyes(S)); S.each.add(eyes.draw); S.each.add(hand);
    Object.assign(car, { speed: 0, want: 0, free: false, headlights: 0, x: LANES[0], aim: LANES[0], z: 0 });
    S.setJam(20, { rows: 17 }); S.ask.face.sign(QUESTION); S.ask.place(-46);
    later(900, () => sound.heartbeat()); await line('asks'); alive();
    /* 2. Every bridge out of the city, solid. Then every roof lights up with the same word. */
    dark(false, 1100); shaky = 0.12; let lit = 0; const n = 14;
    later(2100, () => { whisper(); S.tween(S.reduced ? 1 : 1700, (k) => { const now = Math.ceil(k * n); if (now > lit) { lit = now; S.tagJam(THEIRS, { share: now / n }); sound.climbTick(now); } }, S.ease.line); });
    later(4700, () => line('same')); await shot(8200, [[tall ? 0 : -16, 62, 74], [0, -6, -60], 1.1], [[0, 7.6, 22], [0, 4.4, -46], 1]); alive();
    /* 3. Down the hard shoulder, past all of them and the signs nobody reads. */
    await cutTo(() => { S.ask.hide(); shaky = 0.07; });
    later(300, () => line('road')); later(3800, () => line('stuck'));
    await shot(7000, [[6.85, 1.9, 6], [tall ? 9.2 : 7.6, 2.5, -18], tall ? 1.25 : 1.15], [[6.85, 2.1, -70], [tall ? 9.2 : 7.6, 2.6, -96], tall ? 1.25 : 1.15], S.ease.line); alive();
    /* 4. One car at the back, lights off. Two eyes open. They look at the way out. */
    await cutTo(() => { signs.dispose(); crowd.dispose(); extras.splice(0, 2); S.root.visible = true; S.setJam(70, { rows: 13 }); for (let i = S.jamCars.length - 1; i >= 0; i--) { const c = S.jamCars[i]; if (c.z < 5.5) S.jamCars.splice(i, 1); } S.tagJam(THEIRS); S.faceBack(true); dim(0.1); eyes.m.visible = true; shaky = 0.02; });
    const beat = [500, 1700, 2900, 4100].map((t) => later(t, () => sound.heartbeat()));
    (async () => { const s = eyes.state; await S.wait(900); if (dead) return; await S.tween(260, (k) => { s.open = k; }); await S.wait(700); await eyes.blink(); await S.wait(900); await S.tween(620, (k) => { s.look = k; s.open = 1 - 0.18 * k; }); })();
    const x = car.x; await shot(5200, [[x + 0.5, 1.25, tall ? -13 : -9], [x, 1.0, 0], 0.72], [[x, 1.2, tall ? -6.6 : -5], [x, 1.12, 0], 0.62], S.ease.both); alive();
    say('yours'); later(80, () => { car.headlights = 1; dim(0.55); S.flash(0.1); sound.submit(); eyes.state.open = 1; }); await S.wait(1150); alive(); void beat;
    /* 5. Off the road. Everyone behind goes for the gap at once. */
    const slip = makeSlip(S); const z0 = -5; slip.group.position.z = z0; add({ dispose() { S.scene.remove(slip.group); slip.group.traverse((q) => { q.geometry?.dispose(); if (q.material !== S.solidMat) q.material?.dispose(); }); } });
    await cutTo(() => {
      slip.group.visible = true; S.openEdge(z0, z0 - slip.away); S.faceBack(false); eyes.m.visible = false; dim(1); cam.stay = 0; shaky = 0.05;
      S.setJam(30, { rows: 17 }); for (let i = S.jamCars.length - 1; i >= 0; i--) { const c = S.jamCars[i]; if (c.lane === 0 && c.z < 5.6 && c.z > -17) S.jamCars.splice(i, 1); } S.tagJam(THEIRS);
    });
    const { path } = slip; let s = z0; const go = { v: 5 }; car.speed = 5; car.want = 30;
    const steer = (dt) => {
      go.v = Math.min(31, go.v + 15 * dt); s += go.v * dt; car.speed = go.v; const on = Math.max(0.01, s); const p = path(on), l = lean(path, Math.max(1, s)); const k = S.ease.both(Math.min(1, Math.max(0, (s + 5) / 17)));
      car.x = LANES[0] + (p.x - LANES[0]) * k; car.y = p.y; car.z = z0 - s; car.turn = l.yaw + 0.34 * Math.sin(Math.PI * Math.min(1, k)); car.pitch = l.climb; car.tilt = -0.07 * Math.sin(Math.PI * k);
    };
    if (S.reduced) { for (let i = 0; i < 60; i++) steer(0.03); } else { S.each.add(steer); later(60, () => { S.jolt(0.5); sound.safe(3); for (let i = 0; i < 6; i++) later(i * 70, () => S.smoke(4, car.x, 0.3, car.z + 1.8, { size: 1.8, alpha: 0.35 })); }); }
    pileUp();
    await shot(3600, [tall ? [-4.6, 7, 25] : [-3, 7, 25], [-6.4, 0.6, -4], tall ? 1.1 : 1], [[-12, 11.5, 12], [-20, 3.5, -52], tall ? 1.15 : 1], (t) => t ** 2.4 * (3.4 - 2.4 * t)); alive();
    /* 6. An empty road. */
    await cutTo(() => {
      S.each.delete(steer); extras.splice(extras.length - 1, 1)[0].dispose(); S.clearJam(); S.openEdge(); cam.stay = null; Object.assign(car, { free: true, x: LANES[1], aim: LANES[1], vx: 0, y: 0, z: car.z - 200, turn: 0, pitch: 0, tilt: 0, speed: 30, want: 32 }); S.faceBack(true); eyes.m.visible = true; Object.assign(eyes.state, { look: 0, open: 1 }); shaky = 0.03;
    });
    const by = { get x() { return car.x; }, y: 0, get z() { return car.z; } };
    later(700, () => S.tween(420, (k) => { eyes.state.look = 0.9 * k; })); later(1700, () => S.tween(300, (k) => { eyes.state.look = 0.9 * (1 - k); }));
    await shot(2700, [[1.6, 0.8, tall ? -9 : -7], [0, 1, 0], 0.85], [[-0.8, 1.05, tall ? -12 : -9.5], [0, 1.1, 0], 0.85], S.ease.line, by); alive();
    await cutTo(() => { S.faceBack(false); eyes.m.visible = false; sound.secret(); shaky = 0.03; });
    later(1000, () => line('left').then(() => line('you')));
    await shot(7100, [[0.5, 2, 10], [0, 1.5, -14], 1], [[0, 14, 30], [0, tall ? 5 : -1, -28], 1.05], S.ease.both, by); alive();
    /* The name. */
    S.jolt(1.2); S.flash(0.25); sound.thud(true); onTitle(); await S.wait(S.reduced ? 1500 : 2600);
  }
  /** The cars behind the empty space all lurch into it. */
  function pileUp() {
    const mad = S.jamCars.filter((c) => c.z > 5 && c.z < 31 && c.lane < 3).sort((a, b) => a.z - b.z); let hits = 0;
    mad.forEach((c, i) => {
      const from = { x: c.x, z: c.z }, to = { x: -4.6 + c.lane * 2.5 + S.R(-0.7, 0.7), z: c.z - 9.5 + (i % 3) * 0.7, turn: S.R(0.3, 1.1) * (c.lane ? 1 : -1) * (i % 2 ? 1 : 0.6) };
      later(S.reduced ? 1 : 520 + i * 120, async () => {
        await S.tween(S.reduced ? 1 : 520, (k) => { c.x = from.x + (to.x - from.x) * k; c.z = from.z + (to.z - from.z) * k; c.turn = to.turn * k; c.tip = 0; S.writeJam(); }, S.ease.in); if (dead) return;
        S.sparks(16, c.x, 0.8, c.z - 2, { spread: 5, vy: 4 }); S.smoke(3, c.x, 1, c.z - 2, { size: 2.6, alpha: 0.3 }); S.jolt(0.35); sound.thud(true); if (hits++ % 3 === 0) sound.crash(); if (hits === 4) sound.gridlock();
        S.tween(260, (k) => { c.y = 0.5 * Math.sin(Math.PI * k); c.tip = 0.14 * Math.sin(Math.PI * k); S.writeJam(); });
      });
    });
  }
  return { done: roll().then(tidy, (e) => { if (!dead) { tidy(); throw e; } }), stop() { if (dead) return; dead = true; tidy(); S.reset(); } };
}
