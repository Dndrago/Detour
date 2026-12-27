// Don't Look Back: you're driving, the mirror works, and there's a truck in it. How close it is, is how long you've got.
import { LANES } from './stage.js';
import { makeTraffic } from './traffic.js';
import { makeCockpit } from './cockpit.js';
import { chaser, Kit } from './models.js';
import { solid, signMaterial } from './shade.js';
import { makeFace } from './signs.js';
import { smooth } from './fork.js';

const SHAPE = 3; // the mirror is three times as wide as it's tall
const HIDDEN = 160;
/** How far behind you it is, in metres, when `k` of the gap is left. */
const reach = (k) => 3.4 + 66 * Math.max(0, Math.min(1, k)) ** 1.35;

export function createMirror(S, { sound, scares, scare }) {
  const { THREE, car, cam, U } = S; const road = makeTraffic(S, { sound, scares }); const seat = makeCockpit(S);
  const put = (geo, mat, order = 3) => { const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = order; return m; };

  /* ---------- the truck ---------- */
  const mat = solid(U); mat.uniforms.uLit.value.set(1, 1, 0, 1); mat.uniforms.uFill.value = 0.5; const truck = new THREE.Group(); truck.add(put(chaser(), mat, 3));
  const board = makeFace(12, 3.6, 56), sign = put(new THREE.PlaneGeometry(3.2, 0.96).rotateY(Math.PI), signMaterial(U, board.tex), 6); sign.position.set(0, 4.12, 2.12); sign.material.uniforms.uLitUp.value = 1.25; truck.add(sign); truck.visible = false; S.scene.add(truck);
  const say = (text, color = '#ff3a2a') => board.matrix(text, { color, lines: 2 });
  const lamps = S.points(9); S.scene.add(lamps.m); const RED = new THREE.Color('#ff4a20'), WHITE = new THREE.Color('#fff4dc');
  const chase = { dist: HIDDEN, want: HIDDEN, on: 1, held: false, x: LANES[1], smash: true, rate: 1.6 };

  /* ---------- the mirror ---------- */
  const glassMat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: null }, uOver: { value: null }, uHot: { value: 0 } },
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform sampler2D uMap, uOver; uniform float uHot; varying vec2 vUv; void main() { vec2 q = vUv; q.x = 1.0 - q.x; vec3 c = texture2D(uMap, q).rgb; vec2 e = abs(vUv - 0.5) * 2.0; c *= 1.0 - 0.45 * smoothstep(0.7, 1.05, max(e.x, e.y)); c = c * vec3(0.95, 1.0, 1.06) + vec3(1.0, 0.9, 0.7) * uHot * 0.12; vec4 t = texture2D(uOver, vUv); gl_FragColor = vec4(mix(c, t.rgb, t.a), 1.0); }',
  });
  const words = (() => { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 341; const c = cv.getContext('2d'); c.font = '700 33px "Overpass", system-ui, sans-serif'; c.textAlign = 'center'; c.fillStyle = 'rgba(255,255,255,0.72)'; c.fillText('Objects in mirror are closer than they appear', 512, 318); const t = new THREE.CanvasTexture(cv); t.anisotropy = 4; return t; })();
  glassMat.uniforms.uOver.value = words;
  const round = (w, h, r) => { const s = new THREE.Shape(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s; };
  const flat = (w, h, r) => { const g = new THREE.ShapeGeometry(round(w, h, r), 6); const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return g; };
  const mirror = new THREE.Group(); const glass = put(flat(SHAPE, 1, 0.14), glassMat, 21), rim = put(flat(SHAPE + 0.13, 1.13, 0.19), new THREE.MeshBasicMaterial({ color: '#0a0c13' }), 20), edge = put(flat(SHAPE + 0.17, 1.17, 0.21), new THREE.MeshBasicMaterial({ color: '#3a4058' }), 19), stalk = put(new THREE.PlaneGeometry(0.16, 1.2), new THREE.MeshBasicMaterial({ color: '#0a0c13' }), 18);
  for (const m of [glass, rim, edge, stalk]) { m.material.depthTest = false; mirror.add(m); } stalk.position.y = 1; mirror.visible = false; S.camera.add(mirror); S.scene.add(S.camera);
  S.rear.hide.push(mirror, S.root); let hang = 0; // 0 in place, 1 out of sight above

  /* ---------- the back of your car, for when you turn round ---------- */
  const back = new THREE.Group(); { const k = new Kit(); const seatC = { color: new THREE.Color('#1a1d2b'), gloss: 0.1 }, trim = { color: new THREE.Color('#0b0d15'), gloss: 0.1 };
    k.box(1.7, 0.5, 0.4, 0, 0.6, 1.75, seatC); for (const s of [-1, 1]) { k.box(0.12, 0.9, 0.12, s * 0.8, 1.2, 1.7, trim, [0.5, 0, s * 0.18]); } k.box(1.7, 0.16, 0.5, 0, 1.62, 1.3, trim); back.add(put(k.build(), seat.mat, 5)); } back.visible = false; S.shell.add(back);

  let mode = 'idle', left = 1, hum = 0; const V = new THREE.Vector3();
  /** Cars it goes through are thrown out of its way. */
  function plough(dt) {
    let any = false; for (const c of S.jamCars) {
      if (c.hit) { any = true; c.hit.vy -= 16 * dt; c.x += c.hit.vx * dt; c.z += c.hit.vz * dt; c.y = Math.max(0, (c.y || 0) + c.hit.vy * dt); c.turn += c.hit.w * dt; c.tip = (c.tip || 0) + c.hit.w * 0.6 * dt; continue; }
      if (c.z < car.z || Math.abs(c.x - chase.x) > 2.5 || c.z < truck.position.z - 2.5) continue; const s = Math.sign(c.x - chase.x || 1); c.hit = { vx: s * S.R(6, 14), vy: S.R(5, 11), vz: -S.R(16, 30), w: S.R(-7, 7) }; any = true;
      if (truck.position.z - car.z < 45) { S.jolt(0.35); S.sparks(16, c.x, 1, c.z, { vz: -25, spread: 6 }); }
    } if (any) S.writeJam();
  }
  function each(dt) {
    chase.dist += (chase.want - chase.dist) * (1 - Math.exp(-dt * chase.rate)); hum += dt; const d = chase.dist, near = 1 - Math.min(1, d / 60);
    chase.x += (car.x - chase.x) * Math.min(1, dt * 1.4); const sway = S.reduced ? 0 : Math.sin(hum * 1.7) * 0.12;
    truck.position.set(chase.x + sway, S.reduced ? 0 : Math.abs(Math.sin(hum * 13)) * 0.02, car.z + 2.3 + d); truck.rotation.z = sway * 0.05; const on = truck.visible ? chase.on : 0;
    mat.uniforms.uLit.value.set(on, on * 1.5, 0, on); sign.material.uniforms.uShow.value = on > 0.5 ? 1 : 0; const z = truck.position.z, x = truck.position.x, big = Math.max(0.5, Math.min(1, d / 7));
    U.uChase.value.set(x, z, on * (0.6 + near * 1.1)); let i = 0; for (const s of [-1, 1]) { lamps.set(i++, x + s * 1.02, 1.32, z - 0.4, WHITE, 6.5 * big, on); lamps.set(i++, x + s * 1.05, 0.95, z - 0.4, RED, 1.6, on * 0.8); } for (const q of [-0.92, -0.46, 0, 0.46, 0.92]) lamps.set(i++, x + q, 4.78, z + 2.1, RED, 1.1, on * 0.8); lamps.done();
    glassMat.uniforms.uHot.value = on * near; if (truck.visible && !S.reduced && mode !== 'dark') plough(dt); if (near > 0.72 && on && mode === 'ask' && !S.reduced) S.jolt((near - 0.72) * 0.55);
    // The mirror stays at the top of whatever you can see of the road.
    const { camera } = S, deep = 0.72, tall = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * deep, wide = tall * camera.aspect; const w = Math.min(wide * 0.9, tall * 0.36 * SHAPE), k = w / SHAPE; mirror.scale.setScalar(k); const rattle = S.reduced ? 0 : near * 0.0022;
    mirror.position.set(Math.sin(hum * 47) * rattle, tall / 2 - k * 0.62 + hang * k * 1.6 + Math.sin(hum * 61) * rattle, -deep); mirror.rotation.z = Math.sin(hum * 39) * rattle * 2;
    S.rear.cam.position.set(car.x, 1.45 + car.y, car.z + 1.2); S.rear.cam.lookAt(V.set(car.x + (chase.x - car.x) * 0.5, 1.7, car.z + 40));
  }
  const eyes = () => (S.wide > 1.5 ? { x: 0, y: 1.22, z: 0.14, lookX: 0.2, lookY: 3.2, lookZ: -20 } : { x: 0, y: 1.22, z: 0.14, lookX: 0.2, lookY: 2.5, lookZ: -20 });
  function start() { S.reset(); S.each.add(each); truck.visible = true; say('Behind you.'); S.wait(1); Object.assign(chase, { dist: HIDDEN, want: HIDDEN, on: 1, x: LANES[1], rate: 1.6 }); back.visible = false; hang = 0; car.speed = car.want = 27; }
  function getIn() { seat.enter(); Object.assign(seat.seat, eyes()); mirror.visible = true; glassMat.uniforms.uMap.value = S.rear.on(SHAPE); S.rear.cam.fov = 21; S.rear.cam.updateProjectionMatrix(); }
  function getOut() { mirror.visible = false; S.rear.live = false; if (seat.on) seat.leave(); }

  /** It's got you. The lights go out, the mirror's empty, and you turn round to check. */
  async function caught() {
    if (mode === 'caught') return; mode = 'dark'; S.ask.hide(); const loud = !!scares();
    if (S.reduced || !loud) return shunt();
    if (!seat.on) getIn(); scare.quiet(2600); car.want = 0; car.speed = Math.min(car.speed, 10); car.hazard = false; chase.rate = 9; chase.want = 12; S.setFrame(0, 0, 500);
    for (const v of [0, 1, 0, 0.7, 0]) { chase.on = v; await S.wait(70); } truck.visible = false; S.tween(700, (k) => { car.headlights = 1 - 0.8 * k; }); await S.wait(1000);
    // Look over your shoulder.
    back.visible = true; const s = seat.seat, from = { ...s }; S.tween(500, (k) => { hang = k; }).then(() => { mirror.visible = false; S.rear.live = false; });
    await S.tween(950, (k) => { const a = (Math.PI + car.turn) * k; s.lookX = from.lookX * (1 - k) + Math.sin(a) * 20; s.lookZ = -Math.cos(a) * 20; s.lookY = from.lookY + (1.55 - from.lookY) * k; s.x = 0.12 * k; s.y = 1.22 + 0.06 * k; s.z = 0.14 + 0.5 * k; if (k > 0.5) S.faceBack(true); }, S.ease.both);
    await S.wait(650);
    // There it is.
    mode = 'caught'; say("Shouldn't have stopped."); truck.visible = true; chase.on = 1; chase.rate = 14; chase.dist = 9; chase.want = 9; scare.hit(); S.flash(1); S.jolt(3); back.visible = false;
    for (let i = 0; i < 60; i++) S.toss({ x: car.x + S.R(-0.7, 0.7), y: S.R(1, 1.6), z: car.z + 1.8, vx: S.R(-3, 3), vy: S.R(0, 4), vz: S.R(-7, 3) - car.speed, sx: S.R(0.01, 0.05), sy: S.R(0.01, 0.05), sz: 0.01, color: '#dff0ff', life: 2 });
    const roar = () => S.jolt(1.1); S.each.add(roar); S.wait(260).then(() => { chase.rate = 5; chase.want = 2.7; }); S.tween(700, (k) => { s.lookY = 1.9 + 2.9 * k; }, S.ease.out);
    await S.wait(1250); S.each.delete(roar); await S.wait(650); return undefined;
  }
  /** The same thing without the fright: from outside, it pushes you down the road. */
  async function shunt() {
    mode = 'caught'; getOut(); say("Shouldn't have stopped."); S.setFrame(0, 0, 1); car.want = 6; cam.hold = null; Object.assign(cam, { back: 11, up: 3, swing: Math.PI - 0.5, ahead: 6, aimY: 2 }); S.faceBack(true); chase.on = 1; chase.rate = 5; chase.dist = S.reduced ? 0.5 : 14; chase.want = 0.35;
    if (S.reduced) { car.speed = car.want = 0; await S.wait(1500); return; }
    await S.until(() => chase.dist < 0.7); sound.crash(); S.jolt(1); S.sparks(40, car.x, 0.7, car.z + 2.2, { vz: 4, spread: 6 }); car.speed = 17; car.want = 12; car.turn = 0.12; await S.wait(1900);
  }

  return {
    road,
    /** The start screen: you, from the front, and what's behind you. */
    idle() { start(); getOut(); mode = 'idle'; { const h = { eye: new THREE.Vector3(), aim: new THREE.Vector3(), update() { h.eye.set(car.x + 3, 1.35, car.z - 8.6); h.aim.set(car.x - 0.1, 1.9, car.z + 4); } }; h.update(); cam.hold = h; } S.faceBack(true); chase.dist = chase.want = 6; },
    begin() { start(); getIn(); mode = 'ask'; chase.dist = HIDDEN; chase.want = 70; },
    question(prompt) { mode = 'ask'; road.askOnSign(prompt, { to: S.wide > 1.5 ? 50 : 44, from: 130 }); },
    /** The clock is the truck. */
    tick(ms, total) { left = Math.max(0, ms / total); if (mode === 'ask') { chase.want = reach(left); chase.rate = 1.6; } },
    crash: () => { S.jolt(0.8); return road.clip(); },
    cough() {},
    async answer(res, { onFate }) {
      const banned = res.result === 'banned'; mode = 'go'; chase.want = banned ? Math.max(18, chase.dist) : chase.dist + 16; chase.rate = 0.8;
      const done = road.meet(res, { cruise: 27, onFate }); if (!banned) { await done; return; }
      if (S.reduced) { await done; await caught(); return; }
      await S.until(() => !car.free); chase.want = 26; chase.rate = 0.9; await S.wait(1500); await caught();
    },
    empty: () => caught(),
    async home() { mode = 'home'; S.ask.hide(); chase.want = HIDDEN; car.want = 24; S.setNight(5); await S.tween(S.reduced ? 300 : 3000, (k) => S.setSun(smooth(k)), S.ease.both); },
    spots: () => [],
  };
}
