// Take the Exit, on the road. The bridge splits in four, each road has an answer over it, and a hill hides what's on the
// other side. Your stars ride on the roof. After every road you wait at a red light: the slip road, or four more.
import { LANES, TRAFFIC } from './stage.js';
import { makeFace } from './signs.js';
import { signMaterial, solid } from './shade.js';
import { gantryFrame, Kit } from './models.js';
import { makeFork, makeSlip, branch, noseAt, lean, CREST, smooth } from './fork.js';

const JAM_AT = 119, HANG = 23, SPLIT = 15; // where the traffic waits, how far ahead the signs hang, how far past them the road splits
const OFF = '#2c3560', PICK = '#8a5a0a';

export function createExit(S, { sound }) {
  const { THREE, car, cam, U } = S; const { ground } = S;
  let set = null; // the scenery, made the first time it's needed
  let words = [], chosen = -1, mode = 'idle', pot = 0, going = null, best = HANG;
  const V = new THREE.Vector3();

  /* ---------- scenery ---------- */
  const put = (geo, mat, order = 3) => { const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = order; return m; };
  const sheet = (w, h, px) => { const face = makeFace(w, h, px); const mat = signMaterial(U, face.tex); mat.uniforms.uLitUp.value = 1; const m = put(new THREE.PlaneGeometry(w, h, 4, 1), mat, 6); return { m, face, mat, w, h }; };
  function build() {
    const px = S.small ? 60 : 78; S.setAside(56);
    // The four answers and the question, on one tall gantry.
    const board = new THREE.Group(); board.add(put(gantryFrame(9.9, 14.6), S.solidMat));
    const ask = sheet(17.6, 2.7, px); ask.m.position.set(0, 12.6, 0.1); board.add(ask.m);
    const spots = [[-4.65, 9.55], [-4.65, 6.55], [4.65, 6.55], [4.65, 9.55]].map(([x, y], i) => {
      const s = sheet(8.9, 2.75, px); s.m.position.set(x, y, 0.1); board.add(s.m);
      // A lit tube from each sign down to its own lane, with an arrow on the end.
      const tube = solid(U); const k = new Kit(); const lit = { light: 4, paint: true, gloss: 0 }; const out = i === 0 || i === 3; const d = Math.sign(x), X = LANES[i];
      if (out) { k.box(0.2, 5.2, 0.2, d * 9.35, 6.85, 0.1, lit); k.box(Math.abs(d * 9.35 - X) + 0.2, 0.2, 0.2, (d * 9.35 + X) / 2, 4.3, 0.1, lit); } else k.box(0.2, 0.7, 0.2, X, 4.85, 0.1, lit);
      k.add(new THREE.ConeGeometry(0.85, 1.05, 4).rotateX(Math.PI).scale(1, 1, 0.25), lit, new THREE.Matrix4().makeTranslation(X, out ? 3.75 : 4.05, 0.1));
      board.add(put(k.build(), tube, 5)); tube.uniforms.uTint.value.set(OFF);
      return { ...s, tube, x, y };
    });
    S.scene.add(board);
    // A sign over each road beyond the hill, which only says what it was once you can see for yourself.
    const fork = makeFork(S); const verdicts = [0, 1, 2, 3].map((i) => {
      const at = JAM_AT + 9; const p = branch(i)(at); const s = sheet(13.6, 4.6, S.small ? 40 : 54); s.m.position.set(p.x, p.y + 8.6, -at); const k = new Kit(); const steel = { color: new THREE.Color('#646c86'), gloss: 0.4 };
      for (const d of [-1, 1]) k.box(0.3, 11, 0.3, p.x + d * 4.1, p.y + 5, -at - 0.3, steel); fork.group.add(s.m, put(k.build(), S.solidMat)); return s;
    });
    // The chosen lane, painted with arrows running away from you.
    const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128; const c = cv.getContext('2d'); c.strokeStyle = '#ffc247'; c.lineWidth = 20; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(26, 92); c.lineTo(64, 44); c.lineTo(102, 92); c.stroke();
    const tex = new THREE.CanvasTexture(cv); tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 8; const lane = put(new THREE.PlaneGeometry(2.2, 48, 1, 24).rotateX(-Math.PI / 2), signMaterial(U, tex), 3);
    { const uv = lane.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * 12); } lane.visible = false; lane.position.y = 0.05; S.scene.add(lane);
    // The way out.
    const slip = makeSlip(S); const wait = new THREE.Group();
    wait.add(put(gantryFrame(9.9, 11.2), S.solidMat)); const out = sheet(8.9, 4.7, px), on = sheet(8.9, 4.7, px); out.m.position.set(-4.65, 7.6, 0.1); on.m.position.set(4.65, 7.6, 0.1); wait.add(out.m, on.m); wait.visible = false; S.scene.add(wait);
    const lights = solid(U), lk = new Kit(); const black = { color: new THREE.Color('#101218') };
    for (const x of [-7.9, 7.9]) { lk.box(0.16, 4.2, 0.16, x, 2.1, 0, black); lk.box(0.62, 1.7, 0.4, x, 4.5, 0, black); lk.add(new THREE.SphereGeometry(0.21, 14, 8), { color: new THREE.Color('#ff2a35'), light: 1 }, new THREE.Matrix4().makeTranslation(x, 5.02, 0.16)); lk.add(new THREE.SphereGeometry(0.21, 14, 8), { color: new THREE.Color('#35ff8a'), light: 2 }, new THREE.Matrix4().makeTranslation(x, 3.98, 0.16)); }
    const lamp = S.points(4); const line = new Kit(); line.box(14.2, 0.02, 0.45, 0, 0.03, 1.4, { color: new THREE.Color('#d9d9d2') });
    const post = new THREE.Group(); post.add(put(lk.build(), lights), put(line.build(), S.solidMat), lamp.m); post.visible = false; S.scene.add(post);
    const light = (go) => { lights.uniforms.uLit.value.set(go ? 0 : 1, go ? 1 : 0, 0, 1); [-7.9, 7.9].forEach((x, i) => { lamp.set(i * 2, x, 5.02, 0.4, new THREE.Color('#ff2a35'), 3.4, go ? 0 : 1); lamp.set(i * 2 + 1, x, 3.98, 0.4, new THREE.Color('#35ff8a'), 3.4, go ? 1 : 0); }); lamp.done(); };
    set = { board, ask, spots, fork, verdicts, lane, slip, wait, out, on, post, light }; hide();
  }

  /* The stars you're carrying: a light on the roof with the number, and the stars themselves in a heap behind it. */
  const MAX = 34; const shape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 + Math.PI / 2, r = i % 2 ? 0.075 : 0.17; shape[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const starGeo = new Kit().add(new THREE.ExtrudeGeometry(shape, { depth: 0.07, bevelEnabled: false }).translate(0, 0, -0.035), { color: new THREE.Color('#7a4a00'), light: 4, gloss: 0.6 }).build();
  const starMat = solid(U, { instanced: true }); const heap = new THREE.InstancedMesh(starGeo, starMat, MAX), loose = new THREE.InstancedMesh(starGeo, starMat, MAX * 2); const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), ONE = new THREE.Vector3(1, 1, 1);
  for (const m of [heap, loose]) { m.frustumCulled = false; m.renderOrder = 5; m.count = 0; for (let i = 0; i < m.instanceMatrix.count; i++) m.setColorAt(i, new THREE.Color('#ffffff')); }
  // Where each star sits: rows on the roof, each layer smaller than the one under it.
  const nest = []; for (let layer = 0; layer < 5; layer++) for (let r = 0; r < 4 - Math.min(3, layer); r++) for (let k = 0; k < 4 - Math.min(3, layer); k++) nest.push([(k - (3 - Math.min(3, layer)) / 2) * 0.3, 1.57 + layer * 0.13, 0.25 + (r - (3 - Math.min(3, layer)) / 2) * 0.27, (nest.length * 2.4) % 6.28]);
  const roof = sheet(0.86, 0.34, 300); roof.m.position.set(0, 1.86, 1.02);
  const rack = new Kit(); for (const x of [-0.56, 0.56]) rack.box(0.04, 0.05, 1.3, x, 1.56, 0.3, { color: new THREE.Color('#15171f') }); for (const z of [-0.3, 0.9]) rack.box(1.16, 0.04, 0.05, 0, 1.54, z, { color: new THREE.Color('#15171f') }); rack.box(0.9, 0.38, 0.12, 0, 1.86, 0.955, { color: new THREE.Color('#e9d9a4'), light: 4 });
  const load = new THREE.Group(); load.add(put(rack.build(), S.solidMat, 4), roof.m, heap); S.shell.add(load); S.scene.add(loose);
  const flying = [];
  function carry(n, { drop = false } = {}) {
    const had = Math.min(nest.length, MAX, pot); pot = n; const show = Math.min(nest.length, MAX, n); roof.face.roof(n); heap.count = show;
    for (let i = 0; i < show; i++) { const [x, y, z, t] = nest[i]; M.compose(V.set(x, y, z), Q.setFromEuler(E.set(-1.2, t, 0)), ONE); heap.setMatrixAt(i, M); } heap.instanceMatrix.needsUpdate = true;
    if (drop && !S.reduced) for (let i = had; i < show; i++) { const [x, y, z, t] = nest[i]; S.wait((i - had) * 90).then(() => S.tween(340, (k) => { M.compose(V.set(x, y + 1.6 * (1 - k), z), Q.setFromEuler(E.set(-1.2 + (1 - k) * 4, t, 0)), ONE); heap.setMatrixAt(i, M); heap.instanceMatrix.needsUpdate = true; }, S.ease.in)).then(() => S.sparks(4, car.x + x, car.y + y, car.z + z, { vz: -car.speed, spread: 1.4, size: 0.14 })); }
  }
  /** Everything on the roof goes over the bonnet. */
  function spill() {
    const n = heap.count; heap.count = 0; if (!n) return; roof.face.roof(0); if (S.reduced) return;
    const total = Math.min(MAX * 2, n * 2); for (let i = 0; i < total; i++) { const [x, y, z] = nest[i % n]; flying.push({ x: car.x + x, y: car.y + y, z: car.z + z, vx: S.R(-6, 6), vy: S.R(3, 11), vz: S.R(-9, 7), rx: S.R(0, 6), ry: S.R(0, 6), w: S.R(-11, 11), s: S.R(1.1, 2.3) }); }
  }
  function fly(dt) {
    if (!flying.length && !loose.count) return; loose.count = flying.length;
    flying.forEach((f, i) => { f.vy -= 12 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; const low = ground.y + 0.12; if (f.y < low && Math.abs(f.x - ground.x) < 3.6 && f.y > low - 1) { f.y = low; f.vy = Math.abs(f.vy) * 0.5; f.vx *= 0.8; f.vz *= 0.8; f.w *= 0.7; } f.rx += f.w * dt; f.ry += f.w * 0.7 * dt; M.compose(V.set(f.x, f.y, f.z), Q.setFromEuler(E.set(f.rx, f.ry, 0)), ONE.setScalar(f.s)); loose.setMatrixAt(i, M); }); ONE.setScalar(1); loose.instanceMatrix.needsUpdate = true;
  }

  /* ---------- putting things where they go ---------- */
  function hide() { set.board.visible = set.fork.group.visible = set.lane.visible = set.slip.group.visible = set.wait.visible = set.post.visible = false; S.cutAt(); S.openEdge(); }
  /** While you think, the split stays the same distance away. */
  function hold(dt = 1 / 60) {
    fly(dt); if (!set || (mode !== 'ask' && mode !== 'come')) return;
    const z = car.z - best; set.board.position.z = z; set.fork.group.position.z = z - SPLIT; S.cutAt(z - SPLIT);
    if (chosen >= 0) { set.lane.visible = true; set.lane.position.x += (LANES[chosen] - set.lane.position.x) * 0.3; set.lane.position.z = Math.round((car.z - 27) / 4) * 4; }
  }
  const home = () => (S.wide > 1 ? { back: 9.5, up: 3, ahead: 14, aimY: 5.6, swing: 0, zoom: 1.05, roll: 0, follow: 0.6, pull: 0.5 } : { back: 8.2, up: 2.8, ahead: 14, aimY: 3.6, swing: 0, zoom: 1, roll: 0, follow: 0.96, pull: 0.7 });
  const hangAt = () => (S.wide > 1 ? 36 : HANG);
  const paint = (i, face) => { set.spots[i].face.sign(words[i], { face, lines: 2 }); set.spots[i].tube.uniforms.uTint.value.set(face === 'pick' ? PICK : OFF); };
  function fresh() { car.free = true; car.y = 0; car.pitch = 0; car.turn = 0; car.nose = 0; car.tilt = 0; car.brake = 0; car.hazard = false; cam.hold = null; Object.assign(ground, { x: 0, y: 0, slope: 0 }); S.clearJam(); hide(); }

  /* ---------- driving along a road that isn't straight ---------- */
  /** Takes the car along `path` from s = 0 at z0. Returns a handle: { s, v, want, done }. */
  function follow(path, z0, { from = 0, chase = true } = {}) {
    const h = { s: from, v: car.speed, want: car.speed, on: true, chase, back: 8, up: 2.4, blend: 0 };
    const eye0 = S.eye.clone().sub(V.set(car.x, car.y, car.z)), aim0 = S.aim.clone().sub(V); const eye = new THREE.Vector3(), aim = new THREE.Vector3(); const at = (s) => (s > 0 ? path(s) : { ...path(0) });
    car.free = false;
    h.step = (dt) => {
      if (!h.on) return; h.v += (h.want - h.v) * (1 - Math.exp(-dt * h.grip || -dt * 2)); h.s += h.v * dt; car.speed = h.v; car.want = h.v;
      const p = at(h.s), l = h.s > 1 ? lean(path, h.s) : { yaw: 0, climb: 0 }; car.x += (p.x - car.x) * Math.min(1, dt * 9); car.y = p.y; car.z = z0 - h.s; car.turn = l.yaw * 0.95; car.pitch = l.climb; Object.assign(ground, { x: p.x, y: p.y, slope: l.climb });
      if (h.chase) { h.blend = Math.min(1, h.blend + dt / 0.7); const b = at(h.s - h.back), f = at(h.s + 13); eye.set(b.x, Math.max(b.y, p.y - 1.4) + h.up, z0 - h.s + h.back); aim.set(f.x, f.y + 1.5, z0 - h.s - 13); const k = smooth(h.blend); cam.hold = { eye: eye0.clone().add(V.set(car.x, car.y, car.z)).lerp(eye, k), aim: aim0.clone().add(V).lerp(aim, k) }; }
    };
    S.each.add(h.step); return h;
  }
  /** Swings the camera, wherever it is, to a new place. `to(k)` may move. */
  function crane(eye, aim, ms, e = S.ease.both) { const e0 = S.eye.clone(), a0 = S.aim.clone(); const h = { eye: e0.clone(), aim: a0.clone() }; cam.hold = h; return S.tween(ms, (k) => { h.eye.lerpVectors(e0, eye, k); h.aim.lerpVectors(a0, aim, k); }, e); }

  /* ---------- what's over the hill ---------- */
  function block(bad) {
    S.jamCars.length = 0; const z0 = set.fork.group.position.z;
    for (const i of bad) for (let r = 0; r < 9; r++) for (const c of [0, 1]) {
      const s = JAM_AT + 2.4 + r * 6.3 + c * 1.1; const p = branch(i)(s), l = lean(branch(i), s); const lorry = c === 1 && r === 2; if (c === 1 && r === 3) continue;
      S.jamCars.push({ x: p.x + (c ? 1.65 : -1.65) + S.R(-0.12, 0.12), y: p.y, z: z0 - s - (lorry ? 2 : 0), tip: l.climb, turn: l.yaw + S.R(-0.03, 0.03), kind: lorry ? 'lorry' : 'car', color: TRAFFIC[Math.floor(S.R(0, TRAFFIC.length))], road: i, row: r, col: c });
    }
    S.writeJam();
  }
  const red = () => (S.cb ? 'badcb' : 'bad');
  function tell(res) { words.forEach((w, i) => { const bad = res.bad.includes(w); set.verdicts[i].face.sign(w, { face: bad ? red() : 'safe', note: w === res.answer && res.rank ? `#${res.rank} answer` : bad ? 'Top 3' : '', lines: 1 }); }); }
  const overhead = (z0) => (S.wide > 1.2 ? [new THREE.Vector3(0, 34, z0 - 84), new THREE.Vector3(0, 4, z0 - 134)] : [new THREE.Vector3(0, 52, z0 - 86), new THREE.Vector3(0, 4, z0 - 140)]);

  async function wreck(road, z0) {
    // The hill drops away and there it is.
    sound.gridlock(); road.want = 11; road.grip = 2.6; car.brake = 1; U.uJam.value.set(branch(chosen)(JAM_AT).x, branch(chosen)(JAM_AT).y, z0 - JAM_AT, 1);
    const skid = (dt) => { car.tilt = Math.sin(road.s) * 0.02; if (Math.random() < dt * 30) for (const x of [-0.8, 0.8]) S.smoke(1, car.x + x, car.y + 0.2, car.z + 1.4, { size: 1.5, alpha: 0.35 }); }; S.each.add(skid);
    await S.until(() => road.s >= JAM_AT - 2.3); S.each.delete(skid); road.on = false; road.chase = false;
    car.speed = car.want = 0; car.hazard = true; S.jolt(2.8); S.flash(0.9); sound.crash(); const z = car.z - 2.1, y = car.y;
    S.sparks(90, car.x, y + 0.8, z, { vy: 4, vz: 3, spread: 9, life: 1.1, size: 0.26 }); S.smoke(14, car.x, y + 0.9, z, { up: 1.8, size: 2.6, life: 2.6, alpha: 0.4 });
    for (let i = 0; i < 40; i++) S.toss({ x: car.x + S.R(-0.8, 0.8), y: y + S.R(0.5, 1.3), z, vx: S.R(-6, 6), vy: S.R(2, 8), vz: S.R(-2, 8), sx: S.R(0.05, 0.3), sy: S.R(0.03, 0.1), sz: S.R(0.05, 0.3), color: ['#1b1e29', '#9aa0ad', '#ff2230', '#cfe6ff'][i % 4], life: 5 });
    spill(); S.slowMo(0.2, 1300);
    const hit = S.jamCars.filter((c) => c.road === chosen && c.row === 0).map((c) => ({ c, z: c.z, t: c.turn })); const x0 = car.x, cz = car.z, t0 = car.turn, p0 = car.pitch;
    S.tween(620, (k) => { hit.forEach(({ c, z: hz, t }, i) => { c.z = hz - 1.3 * k; c.turn = t + (i ? -0.2 : 0.2) * k; }); S.writeJam(); car.z = cz - 0.9 * k; car.x = x0 + 0.25 * k; car.turn = t0 + 0.42 * k; car.pitch = p0 - 0.16 * Math.sin(Math.PI * k); car.tilt = 0.06 * k; }, S.ease.out);
    car.flicker = 1; const me = new THREE.Vector3(car.x, y + 1.6, car.z - 2);
    await crane(new THREE.Vector3(car.x + 4.6, y + 3.4, car.z + 9.5), me, 900, S.ease.out);
    const fume = (dt) => { if (Math.random() < dt * 9) S.smoke(1, car.x, y + 1, car.z - 1.9, { up: 2.2, size: 1.8, life: 2.4, alpha: 0.35 }); }; S.each.add(fume);
    await S.wait(500); set.verdicts[chosen].face.matrix('You lose', { color: S.cb ? '#ff9a3a' : '#ff3a44', lines: 1 }); sound.thud(true);
    await crane(new THREE.Vector3(car.x * 0.96, y + 5.6, car.z + 17), new THREE.Vector3(car.x, y + 6.2, car.z - 12), 1500); await S.wait(500);
  }

  async function clear(res, z0) {
    road0.want = 34; sound.safe(1); S.sparks(26, car.x, car.y + 1, car.z, { vz: -24, spread: 5, colors: [new THREE.Color('#8dffc0'), new THREE.Color('#ffffff')] });
    await S.until(() => road0.s >= CREST + 14); road0.chase = false; const [e, a] = overhead(z0); cam.zoom = 1;
    S.move(cam, { zoom: S.wide > 1.2 ? 1.25 : 1.5 }, 1500); await crane(e, a, 1500, S.ease.both); await S.wait(1150);
  }

  let road0 = null;
  return {
    get mode() { return mode; },
    idle() { S.reset(); if (!set) build(); mode = 'idle'; fresh(); flying.length = 0; loose.count = 0; S.cycle([[1.3, () => carry(1)], [1.3, () => carry(3)], [2, () => carry(6)], [2, () => { spill(); carry(0); }]]); Object.assign(cam, { back: 6.4, up: 1.9, swing: 0.5, ahead: 5, aimY: 1.1 }); car.speed = car.want = 24; S.each.add(hold); },
    begin(n = 0, stars = 0) { S.reset(); if (!set) build(); mode = 'idle'; fresh(); flying.length = 0; loose.count = 0; S.each.add(hold); carry(stars); car.speed = car.want = 27; },
    /** Four roads, four answers. */
    async question(prompt, list) {
      words = list; chosen = -1; mode = 'come'; road0 = null; fresh(); Object.assign(cam, home()); S.setAside(56); car.want = 27; car.aim = 0; car.grip = 3.2;
      set.ask.face.sign(prompt, { lines: 2 }); words.forEach((_, i) => { paint(i, 'plain'); set.verdicts[i].face.matrix('?', { lines: 1 }); });
      set.board.visible = set.fork.group.visible = true; set.lane.position.x = 0; best = 210; hold();
      const to = hangAt(); if (S.reduced) best = to; else await S.tween(1150, (k) => { best = 210 + (to - 210) * k; }, S.ease.out); mode = 'ask';
    },
    /** Pull across into a lane. */
    steer(i) {
      if (mode !== 'ask' && mode !== 'come') return; if (i === chosen) return; if (chosen >= 0) paint(chosen, 'plain'); else set.lane.position.x = LANES[i];
      chosen = i; paint(i, 'pick'); car.aim = LANES[i]; car.grip = 5; sound.press?.();
    },
    get chosen() { return chosen; },
    /** Foot down. `verdict` is the server's answer, on its way while you climb. */
    async commit(verdict, onFate = () => {}) {
      mode = 'gone'; let res = null; let failed = false; verdict.then((r) => { res = r; failed = !r; }); const z0 = set.fork.group.position.z;
      if (S.reduced) { const r = await verdict; if (!r) return; onFate(r); hide(); S.setJam(car.z - (r.result === 'banned' ? 6 : 60)); if (r.result === 'banned') { car.want = car.speed = 0; car.hazard = true; spill(); } S.verdict.hold = 30; S.verdict.face.sign(r.answer, { face: r.result === 'banned' ? red() : 'safe', note: r.rank ? `Number ${r.rank}` : 'Safe', lines: 1 }); await S.wait(1500); S.verdict.hide(); S.clearJam(); if (r.result !== 'banned') carry(r.run.game.pot); return; }
      car.want = 36; car.grip = 6; S.move(cam, { back: 7.2, zoom: 1.08, pull: 0 }, 700, S.ease.out); sound.thud();
      await S.until(() => car.z <= z0 + 1); set.lane.visible = false;
      const road = follow(branch(chosen), z0); road0 = road; road.want = 34; going = road;
      S.until(() => road.s > 30).then(() => sound.thud()); S.until(() => road.s > 62).then(() => sound.thud(true));
      // Hold back near the top if the answer's still on its way.
      const slow = () => { if (!res && !failed && road.s > 55) road.want = 7; else if (res && road.want === 7) road.want = 32; }; S.each.add(slow);
      await S.until(() => (res || failed) && road.s > 60); S.each.delete(slow); if (failed) return;
      block(words.map((w, i) => (res.bad.includes(w) ? i : -1)).filter((i) => i >= 0));
      const banned = res.result === 'banned'; await S.until(() => road.s >= (banned ? 88 : 92)); tell(res); onFate(res);
      if (banned) await wreck(road, z0); else await clear(res, z0);
    },
    /** The red light: leave with what's on the roof, or drive on. */
    async offer({ pot: n, next, bad }, before) {
      const lay = () => {
        fresh(); mode = 'offer'; road0 = null; S.reset(); S.each.add(hold); fresh(); Object.assign(cam, { ...home(), aimY: S.wide > 1 ? 4 : 3.1, back: 8.4 }); car.z = Math.round(car.z / 36) * 36 + 33; car.x = LANES[1]; car.aim = LANES[1]; car.speed = 0; car.want = 0; car.brake = 1; 
        const z = car.z - 14; set.post.position.z = z; set.post.visible = true; set.light(false); set.wait.position.z = z - 15; set.wait.visible = true; set.slip.group.position.z = z + 2; set.slip.group.visible = true; S.openEdge(z + 2, z + 2 - set.slip.away);
        set.out.face.board('Stop', [{ text: `Keep ${n}`, star: true }], { face: 'exit' }); set.on.face.board('Next question', [{ text: `${bad} of 4 ${bad === 1 ? 'is' : 'are'} top 3` }, { text: `Win ${next} more`, star: true }], { dots: true });
        set.out.mat.uniforms.uLitUp.value = set.on.mat.uniforms.uLitUp.value = 1;
      };
      if (S.reduced) lay(); else await S.cut(lay);
      carry(before); if (n > before) S.wait(420).then(() => { carry(n, { drop: true }); sound.star(Math.min(9, n)); });
      // Both signs in view, creeping closer while you make up your mind.
      const h = { eye: new THREE.Vector3(), aim: new THREE.Vector3() }; cam.hold = h; const far = S.wide > 1 ? 9.5 : 8.8;
      const look = (k) => { h.eye.set(car.x * 0.5, 3, car.z + far - 1.1 * k); h.aim.set(car.x * 0.2, 4.4, car.z - 26); };
      look(0); let t = 0; S.each.add((dt) => { if (mode === 'offer') { t = Math.min(1, t + dt / 5); look(smooth(t)); } }); await S.wait(500);
    },
    /** Off the bridge, with everything. */
    async leave() {
      mode = 'left'; set.light(true); car.brake = 0; set.on.mat.uniforms.uLitUp.value = 0.22; sound.secret(); if (S.reduced) { await S.wait(600); return; }
      const z0 = set.slip.group.position.z; car.aim = -6.4; car.grip = 3; car.want = 22; car.speed = 6; await S.until(() => car.z <= z0 - 4);
      const road = follow(set.slip.path, z0, { from: z0 - car.z, chase: false }); road.want = 27;
      const e = S.eye.clone(), a = S.aim.clone(); const h = { eye: e.clone(), aim: a.clone() }; cam.hold = h; const e1 = new THREE.Vector3(-3.5, 6.4, z0 - 4); let k = 0;
      S.each.add((dt) => { k = Math.min(1, k + dt / 1.9); const m = smooth(k); e1.z = Math.min(z0 - 4, car.z + 34); h.eye.lerpVectors(e, e1, m); h.aim.lerpVectors(a, V.set(car.x, car.y + 1.2, car.z), Math.min(1, m * 1.3)); if (Math.random() < dt * 40) S.sparks(1, car.x + S.R(-0.5, 0.5), car.y + 1.8, car.z + 0.4, { vy: 1, spread: 1, size: 0.3, life: 1.2, colors: [new THREE.Color('#ffd257'), new THREE.Color('#fff3c4')] }); });
      await S.wait(3000);
    },
    /** Green, and back into it. */
    async on() { mode = 'on'; set.light(true); car.brake = 0; car.want = 30; car.speed = 4; set.out.mat.uniforms.uLitUp.value = 0.22; sound.thud(true); { const e = S.eye.clone().sub(V.set(car.x, car.y, car.z)), a = S.aim.clone().sub(V), h = { eye: new THREE.Vector3(), aim: new THREE.Vector3() }; const ride = () => { V.set(car.x, car.y, car.z); h.eye.copy(e).add(V); h.aim.copy(a).add(V); }; ride(); cam.hold = h; S.each.add(ride); S.wait(1200).then(() => S.each.delete(ride)); } await S.wait(S.reduced ? 200 : 1150); if (S.reduced) fresh(); else await S.cut(fresh); },
    /** You never chose: straight into the divider. */
    async empty() {
      if (mode === 'gone') return; mode = 'gone'; if (S.reduced || !set) { S.setJam?.(car.z - 6); car.want = car.speed = 0; return; }
      const z0 = set.fork.group.position.z; car.aim = 0; car.grip = 6; car.want = 34; const stop = z0 - noseAt(1) + 2.4; await S.until(() => car.z <= stop + 13); car.brake = 1; car.want = 14; await S.until(() => car.z <= stop);
      car.free = false; car.speed = car.want = 0; car.hazard = true; car.flicker = 1; S.jolt(2.6); S.flash(0.8); sound.crash(); S.sparks(80, car.x, 0.8, car.z - 2, { vy: 4, vz: 4, spread: 8, life: 1, size: 0.25 }); spill(); S.slowMo(0.25, 800);
      for (let i = 0; i < 30; i++) S.toss({ x: car.x, y: 0.8, z: car.z - 2, vx: S.R(-6, 6), vy: S.R(2, 8), vz: S.R(-1, 7), sx: 0.25, sy: 0.05, sz: 0.2, color: i % 2 ? '#ffc21f' : '#14151b', life: 4 });
      S.tween(500, (k) => { car.pitch = -0.2 * Math.sin(Math.PI * k); car.turn = 0.3 * k; }, S.ease.out); await crane(new THREE.Vector3(car.x + 4.5, 3.2, car.z + 9), new THREE.Vector3(car.x, 1.4, car.z - 2), 1100, S.ease.out); await S.wait(700);
    },
    /** All ten. */
    async home() { if (S.reduced) fresh(); else await S.cut(fresh); mode = 'left'; Object.assign(cam, { ...home(), back: 9, up: 1.7, aimY: 2.8 }); car.want = 24; S.setNight(5); await S.tween(S.reduced ? 300 : 3000, (k) => S.setSun(k), S.ease.both); },
    carry,
    /** The signs you can tap: where each one is on the screen now. */
    spots() {
      const box = (g, s) => { const at = []; for (const dx of [-0.5, 0.5]) for (const dy of [-0.5, 0.5]) at.push(S.project(V.set(s.m.position.x + dx * s.w, s.m.position.y + dy * s.h, g.position.z))); const x = at.map((p) => p.x), y = at.map((p) => p.y); return [Math.min(...x), Math.min(...y), Math.max(...x) - Math.min(...x), Math.max(...y) - Math.min(...y)]; };
      if (!set) return []; if (mode === 'ask') return set.spots.map((s) => box(set.board, s)); if (mode === 'offer') return [box(set.wait, set.out), box(set.wait, set.on)]; return [];
    },
    cough() {}, crash() {}, answer: () => Promise.resolve(),
  };
}
