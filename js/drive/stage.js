// The close-up road the game modes happen on: a bridge through the city at night, your car, and whatever's in the way.
// Loaded only when a mode opens, so the daily run never pays for it. A mode's director (flat.js, ...) tells it what to do.
import { SITE } from '../site.js';
import * as THREE from 'three';
import '../world/setup.js';
import { PALETTES, makePalette, mixPalette, DAWN } from '../world/layout.js';
import { createRng } from '../world/rng.js';
import { makeUniforms, solid, roadMaterial, towerMaterial, waterMaterial, skyMaterial, planetMaterial, glowMaterial, signMaterial, wordMaterial, LAMP } from './shade.js';
import { heroCar, wheelParts, WHEELS, jamCar, lorry, parapet, lampPair, gantryFrame, cube, litCube } from './models.js';
import { makeFace, makeWord, letterCells, lettering } from './signs.js';

export const LANES = [-5.4, -1.8, 1.8, 5.4];
const FAR_AWAY = 9999;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt));
export const ease = {
  line: (t) => t,
  out: (t) => 1 - (1 - t) ** 3,
  in: (t) => t * t * t,
  both: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
};
export const TRAFFIC = ['#7d8496', '#2c3140', '#a7adba', '#3b4a6d', '#5a2f3a', '#d8dbe2', '#22364a', '#6d6658'];

// Each area has its own sky, so you can tell where you are from the colour alone.
const hue = (top, mid, low, fog, near, far) => ({ ...PALETTES[0], skyTop: new THREE.Color(top), skyMid: new THREE.Color(mid), horizon: new THREE.Color(low), fog: new THREE.Color(fog), fogNear: near, fogFar: far });
const NIGHTS = [
  hue('#0a0a2e', '#2a2272', '#8a3f9e', '#33246c', 50, 560), // Downtown: violet
  hue('#170a26', '#4a1c4c', '#d0643c', '#4c2440', 40, 460), // Back Streets: ember
  hue('#041428', '#0c4460', '#2fa3a0', '#114654', 70, 760), // Overpass: teal
  hue('#120508', '#451018', '#b32c2a', '#3c1018', 26, 330), // Tunnels: red
  hue('#0b1424', '#33506c', '#9fb8c6', '#486378', 50, 620), // The Pass: mist
  PALETTES[5],
];

const OUTSIDE = [
  hue('#0a1f3c', '#2a5f8a', '#f0a77c', '#3f7390', 90, 900), // The Coast: dusk over the sea
  hue('#2a1030', '#8a3a3a', '#f2a24e', '#a45238', 70, 620), // The Desert
  hue('#04030f', '#160a3a', '#5a2f9e', '#120a2c', 160, 1400), // Outer Space
  hue('#0b0626', '#3a1a78', '#ff9ad0', '#3a2070', 160, 1400), // The Last Star
];

/** What this device can manage. The stage also watches its own frame rate and eases off. */
function budget() {
  const nav = typeof navigator === 'undefined' ? {} : navigator;
  const small = Math.min(screen.width, screen.height) < 560 || matchMedia('(pointer: coarse)').matches;
  const weak = (nav.hardwareConcurrency || 4) <= 4 || (nav.deviceMemory || 4) <= 3;
  return { small, weak, ratio: Math.min(devicePixelRatio || 1, small ? (weak ? 1.5 : 2) : 2) };
}

export async function createStage(canvas, { reduced = false, color = '#F5B83D', name = '', colourblind = false, sign = null, place = 'city' } = {}) {
  let renderer;
  const can = budget();
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch { return null; }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  await lettering();

  const U = makeUniforms();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.3, 2600);
  const rng = createRng(77);
  const trash = []; // everything to free at the end
  const keep = (x) => { trash.push(x); return x; };
  const mesh = (geo, mat, { order = 0 } = {}) => { const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = order; keep(geo); keep(mat); return m; };
  if (colourblind) U.uRed.value.set('#ff8a1f');

  /* ---------- the world around the road ---------- */
  const sky = mesh(new THREE.SphereGeometry(1, 24, 16), skyMaterial(U), { order: -10 });
  const water = mesh(new THREE.PlaneGeometry(1400, 1500, 1, 40).rotateX(-Math.PI / 2), waterMaterial(U), { order: 1 });
  water.position.y = -14;
  const shift = { value: 60 }; // how far behind you the city goes before it comes round again
  const towers = (() => {
    const n = can.weak ? 150 : 230; const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    const g = new THREE.InstancedBufferGeometry(); g.index = box.index; g.attributes.position = box.attributes.position; g.attributes.normal = box.attributes.normal; g.instanceCount = n;
    const place = new Float32Array(n * 4), size = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1; const row = rng.next();
      const w = rng.range(12, 30);
      place.set([side * (mix(62, 260, row * row) + w / 2), 0, -(i / n) * 900 + rng.range(-6, 6), 0], i * 4);
      size.set([w, rng.range(22, 60) * (0.7 + row * 1.5) * (rng.next() < 0.12 ? 1.7 : 1), rng.range(12, 30), rng.next()], i * 4);
    }
    g.setAttribute('aPlace', new THREE.InstancedBufferAttribute(place, 4)); g.setAttribute('aSize', new THREE.InstancedBufferAttribute(size, 4));
    const up = mesh(g, towerMaterial(U, { own: { uShift: shift } })); const down = mesh(g, towerMaterial(U, { flip: true, own: { uShift: shift } }));
    return [up, down];
  })();

  /** A flat strip of road, `half` wide, from a little behind the camera to the fog. */
  function strip(half, near = 40, far = 520) {
    const cols = 4, rows = 150; const pos = [], ax = [], idx = [];
    for (let r = 0; r <= rows; r++) { const z = near - (near + far) * (r / rows) ** 1.6; for (let c = 0; c <= cols; c++) { const x = mix(-half, half, c / cols); pos.push(x, 0, z); ax.push(x); } }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const a = r * (cols + 1) + c; idx.push(a, a + 1, a + cols + 1, a + 1, a + cols + 2, a + cols + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aX', new THREE.Float32BufferAttribute(ax, 1)); g.setIndex(idx);
    return g;
  }
  // The bridge can be made to stop at a point, where a mode's own roads take over.
  const cut = { value: -1e7 }, gap = { value: new THREE.Vector2(1e7, 1e7) };
  const deck = mesh(strip(8.6), roadMaterial(U, { uEnd: cut }), { order: 2 });
  const plainSolid = keep(solid(U));
  const many = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.frustumCulled = false; m.renderOrder = 3; const white = new THREE.Color(1, 1, 1); for (let i = 0; i < n; i++) m.setColorAt(i, white); keep(geo); keep(mat); keep(m); return m; };
  const M = new THREE.Matrix4();
  const EDGE = 12, EDGES = 40, LAMPS = 13;
  const edges = many(parapet(EDGE), solid(U, { instanced: true, own: { uEnd: cut, uGap: gap } }), EDGES);
  for (let i = 0; i < EDGES; i++) edges.setMatrixAt(i, M.makeTranslation(0, 0, 24 - i * EDGE));
  const lamps = many(lampPair(), solid(U, { instanced: true, own: { uEnd: cut, uGap: gap } }), LAMPS);
  for (let i = 0; i < LAMPS; i++) lamps.setMatrixAt(i, M.makeTranslation(0, 0, (1 - i) * LAMP.gap));

  /* Planets for the far end of Beyond the City. */
  const planets = new THREE.Group(); planets.visible = false;
  if (place === 'beyond') for (const [x, y, z, r, a, b, ring] of [[-190, 95, -640, 74, '#ff9a5c', '#7a2a6a', 1], [235, 170, -820, 46, '#8fd8ff', '#23407a', 0], [90, 60, -900, 22, '#ffe9b0', '#a0683a', 0]]) {
    const m = mesh(new THREE.SphereGeometry(r, 40, 26), planetMaterial(a, b), { order: -5 }); m.position.set(x, y, z); planets.add(m);
    if (ring) { const o = mesh(new THREE.RingGeometry(r * 1.35, r * 2.05, 70), new THREE.MeshBasicMaterial({ color: '#d8a8c8', transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false }), { order: -4 }); o.position.set(x, y, z); o.rotation.set(1.25, 0.32, 0); planets.add(o); }
  }

  /* ---------- soft lights ---------- */
  const glowMat = keep(glowMaterial(U));
  function points(n, mat = glowMat, order = 8) {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), info = new Float32Array(n * 2);
    const attr = (k, a, s) => { const b = new THREE.BufferAttribute(a, s); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, b); return b; };
    const P = attr('position', pos, 3), Cc = attr('color', col, 3), I = attr('aInfo', info, 2);
    const m = new THREE.Points(g, mat); m.frustumCulled = false; m.renderOrder = order; keep(g);
    return { m, set(i, x, y, z, c, size, a) { pos.set([x, y, z], i * 3); if (c) col.set([c.r, c.g, c.b], i * 3); info.set([size, a], i * 2); }, fade(i, a) { info[i * 2 + 1] = a; }, done() { P.needsUpdate = Cc.needsUpdate = I.needsUpdate = true; } };
  }
  const lampGlow = points(LAMPS * 2, keep(glowMaterial(U, { own: { uEnd: cut } })));
  { const c = new THREE.Color('#ffd296'); for (let i = 0; i < LAMPS; i++) for (const s of [0, 1]) lampGlow.set(i * 2 + s, (s ? 1 : -1) * LAMP.x, LAMP.y - 0.1, (1 - i) * LAMP.gap, c, 3.4, 0.85); lampGlow.done(); }

  // The other bridge, with its own stream of headlights coming the other way.
  const other = mesh(strip(5), roadMaterial(U, { uHalf: { value: 5 } }), { order: 2 });
  let aside = 27; other.position.set(aside, -2.2, 0);
  const STREAM = 90; const stream = points(STREAM * 2);
  const streamCars = Array.from({ length: STREAM }, () => ({ z: rng.range(0, 620), v: rng.range(17, 26), x: rng.next() < 0.5 ? -2 : 2 }));
  const HEADC = new THREE.Color('#fff1d6');

  /* ---------- your car ---------- */
  const heroMat = keep(solid(U)); heroMat.uniforms.uTint.value.set(color); heroMat.uniforms.uFill.value = 0.34;
  const parts = heroCar(); const wheel = wheelParts();
  const car = {
    x: LANES[1], y: 0, z: 0, vx: 0, aim: LANES[1], speed: 0, want: 0, grip: 3.2, turn: 0, pitch: 0, spin: 0,
    brake: 0, wobble: 0, limp: 0, tilt: 0, nose: 0, heave: 0, free: true, hazard: false, headlights: 1, flicker: 0,
    drop: [0, 0, 0, 0], burst: [false, false, false, false], scrape: 0,
  };
  const root = new THREE.Group(), shell = new THREE.Group();
  root.add(shell);
  const heroBody = mesh(parts.body, heroMat, { order: 4 }), bumper = mesh(parts.bumper, heroMat, { order: 4 }), pipe = mesh(parts.pipe, heroMat, { order: 4 });
  pipe.position.set(0.48, 0.3, 1.8);
  shell.add(heroBody, bumper, pipe);
  const plateFace = keep(makeFace(0.62, 0.145, 620)); plateFace.plate(name || SITE.name);
  const plate = mesh(new THREE.PlaneGeometry(0.62, 0.145), signMaterial(U, plateFace.tex), { order: 5 });
  plate.position.set(0, 0.6, 2.11); plate.rotation.x = -0.06; shell.add(plate);
  const wheels = WHEELS.map(([x, y, z]) => {
    const hub = new THREE.Group(), roll = new THREE.Group(); hub.position.set(x, y, z);
    const t = mesh(wheel.tyre, heroMat, { order: 4 }), r = mesh(wheel.rim, heroMat, { order: 4 }); roll.add(t, r); hub.add(roll); root.add(hub);
    return { hub, roll, tyre: t, rim: r, x, y, z };
  });
  const carGlow = points(6);

  /** The road under the car, for modes that leave the flat. */
  const ground = { x: 0, y: 0, slope: 0 };

  /* ---------- traffic in the way ---------- */
  const JAM = 72;
  const jam = many(jamCar(), solid(U, { instanced: true }), JAM); jam.count = 0;
  jam.material.uniforms.uLit.value.set(1, 0.25, 0, 1);
  const lorries = many(lorry(), jam.material, 6); lorries.count = 0;
  const jamGlow = points(JAM * 2 + 12);
  const jamCars = []; // { x, z, y, turn, kind }
  const tint = new THREE.Color(), Q = new THREE.Quaternion(), E3 = new THREE.Euler(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(1, 1, 1);
  // A lit box on every roof in the queue, all saying the same thing.
  const tagFace = keep(makeFace(2.1, 0.56, 150)); const tags = new THREE.InstancedMesh(keep(new THREE.BoxGeometry(2.1, 0.56, 0.3)), keep(signMaterial(U, tagFace.tex)), JAM);
  tags.frustumCulled = false; tags.renderOrder = 4; tags.count = 0; keep(tags); const tag = { on: 0, text: '' };
  /** Lights up `share` of the roofs with a word. Pass nothing to turn them off. */
  function tagJam(text = '', { share = 1, face = 'bad' } = {}) { if (text && text !== tag.text) tagFace.tag(text, { face: colourblind && face === 'bad' ? 'badcb' : face }); tag.text = text; tag.on = text ? share : 0; writeJam(); }
  function writeJam() {
    let a = 0, b = 0, g = 0, r = 0;
    for (const c of jamCars) {
      M.compose(V1.set(c.x, c.y || 0, c.z), Q.setFromEuler(E3.set(c.tip || 0, c.turn || 0, 0)), V2.set(1, 1, 1));
      if (c.kind === 'lorry') { lorries.setMatrixAt(b++, M); } else { jam.setMatrixAt(a, M); jam.setColorAt(a++, tint.set(c.color)); }
      if (tag.on && c.kind !== 'lorry' && (r + 0.5) / jamCars.length < tag.on) { M.compose(V1.set(c.x, (c.y || 0) + 1.74, c.z + 0.1), Q, V2); tags.setMatrixAt(r++, M); }
      const back = c.kind === 'lorry' ? 3.3 : 2.25, w = c.kind === 'lorry' ? 0.9 : 0.6, y = c.kind === 'lorry' ? 0.7 : 0.78;
      for (const s of [-1, 1]) if (g < JAM * 2 + 12) jamGlow.set(g++, c.x + s * w, y + (c.y || 0), c.z + back, U.uRed.value, 1.5, 0.8);
    }
    for (let i = g; i < JAM * 2 + 12; i++) jamGlow.fade(i, 0);
    jam.count = a; lorries.count = b; tags.count = r; tags.instanceMatrix.needsUpdate = true;
    jam.instanceMatrix.needsUpdate = lorries.instanceMatrix.needsUpdate = true; if (jam.instanceColor) jam.instanceColor.needsUpdate = true;
    jamGlow.done();
  }

  /* ---------- signs over the road ---------- */
  const frameGeo = keep(gantryFrame());
  function gantry(w = 15.6, h = 3.7, y = 6.9) {
    const g = new THREE.Group(); const face = keep(makeFace(w, h, can.small ? 64 : 80)); const mat = signMaterial(U, face.tex);
    const frame = new THREE.Mesh(frameGeo, plainSolid); frame.frustumCulled = false; frame.renderOrder = 3;
    const panel = mesh(new THREE.PlaneGeometry(w, h, 6, 1), mat, { order: 6 }); panel.position.set(0, y, 0.1);
    const back = mesh(new THREE.PlaneGeometry(w, h).rotateY(Math.PI), plainFill(), { order: 3 }); back.position.set(0, y, 0);
    g.add(frame, panel, back); g.visible = false; scene.add(g);
    return { g, face, mat, panel, hold: null, place(z) { g.position.z = z; g.visible = true; }, hide() { g.visible = false; this.hold = null; } };
  }
  function plainFill() { return new THREE.MeshBasicMaterial({ color: '#1a1e2e' }); }
  const ask = gantry(), verdict = gantry(13.4, 3.2, 6.6);

  /* ---------- the word you're typing, across the road ---------- */
  const wordFace = keep(makeWord()); const wordMat = wordMaterial(U, wordFace.tex);
  const wordMesh = mesh(new THREE.PlaneGeometry(1, 1, 8, 14).rotateX(-Math.PI / 2), wordMat, { order: 3 }); wordMesh.visible = false;
  const word = {
    text: '', ahead: 4.6, wide: 7.7, long: 13, tilt: 0, base: 0, hint: 'Type here', riding: true, on: false,
    /** Shows what's in the box. It rides ahead of the car until set() leaves it behind. */
    type(text) {
      const grew = text.trim().length > word.text.trim().length; word.text = text; word.on = word.riding = true; wordMesh.visible = true;
      const at = wordFace.write(text, { hint: word.hint }); const u = wordMat.uniforms; u.uSet.value = 0; u.uShow.value = 1; u.uInk.value.set('#ffffff');
      u.uNew.value.set(at.from - 0.004, at.to + 0.004, grew ? 1 : 0); word.lines = at.lines;
    },
    /** Paints it onto the tarmac, to be driven over. */
    set() { if (!word.on) return; if (!word.text.trim()) { word.hide(); return; } word.riding = false; wordMat.uniforms.uSet.value = 1; },
    ink(hex) { wordMat.uniforms.uInk.value.set(hex); },
    /** Puts a word on the road at z, for the cutscene. */
    paint(text, z, { ink = '#ffffff', x = 0, wide = word.wide, long = word.long } = {}) { wordFace.write(text); word.text = text; word.on = true; word.riding = false; const u = wordMat.uniforms; u.uSet.value = 1; u.uShow.value = 1; u.uNew.value.set(0, 0, 0); u.uInk.value.set(ink); wordMesh.visible = true; wordMesh.position.set(x, 0.03, z); wordMesh.scale.set(wide, 1, long); },
    /** Not on the list: it breaks up and blows away. */
    smash() {
      if (!word.on || !word.text.trim() || reduced) { word.hide(); return; }
      const { x, y, z } = wordMesh.position; const wide2 = word.wide / 2, long2 = Math.cos(word.tilt) * word.long / 2, tall = Math.sin(word.tilt) * word.long / 2;
      for (let i = 0; i < 90; i++) { const v = R(-0.7, 0.7); toss({ x: x + R(-wide2, wide2) * 0.9, y: y + 0.1 + v * tall, z: z + v * long2, vx: R(-5, 5), vy: R(2, 8), vz: -car.speed * R(0.2, 0.8), sx: R(0.1, 0.4), sy: 0.05, sz: R(0.1, 0.5), color: '#f4f5fb', life: 1.6 }); }
      word.hide();
    },
    /** Where and how it lies: flat on the road, or standing up for someone sitting in the car. */
    shape(o = {}) { Object.assign(word, { ahead: 4.6, wide: 7.7, long: 13, tilt: 0, base: 0, hint: 'Type here' }, o); },
    hide() { word.on = false; word.text = ''; wordMesh.visible = false; },
    update(dt) {
      const gapU = deck.material.uniforms.uWord.value; if (!word.on) { gapU.z = 0; return; } const n = wordMat.uniforms.uNew.value; n.z = Math.max(0, n.z - dt * 3.4);
      if (word.riding) { const grow = 1 + n.z * n.z * 0.05; wordMesh.rotation.x = word.tilt; wordMesh.position.set(cam.x * (word.tilt ? 1 : 0.9), ground.y + 0.03 + word.base + Math.sin(word.tilt) * word.long / 2, car.z - word.ahead - Math.cos(word.tilt) * word.long / 2); wordMesh.scale.set(word.wide * grow, 1, word.long * grow); if (!word.text.trim()) wordMat.uniforms.uShow.value = reduced ? 0.8 : 0.72 + Math.sin(clock * 4.5) * 0.28; } else if (wordMesh.position.z > car.z + 24) word.hide();
      const half = wordMesh.scale.z * 0.46, lie = word.tilt ? 0 : 1; gapU.set(wordMesh.position.z - half, wordMesh.position.z + half, lie);
    },
  };

  /* ---------- sparks, smoke and loose bits ---------- */
  const SPARKS = can.weak ? 260 : 420, SMOKES = 60, BITS = 420;
  const sparkPts = points(SPARKS, glowMat, 9), smokePts = points(SMOKES, keep(glowMaterial(U, { smoke: true })), 7);
  const live = Array.from({ length: SPARKS }, () => ({ t: 1, life: 1 })), puffs = Array.from({ length: SMOKES }, () => ({ t: 1, life: 1 }));
  let nextSpark = 0, nextPuff = 0, nextBit = 0;
  const hot = ['#fff2c4', '#ffc65a', '#ff8a2a'].map((c) => new THREE.Color(c));
  const R = (a, b) => a + Math.random() * (b - a);
  function sparks(n, x, y, z, { vx = 0, vy = 3, vz = 0, spread = 4, size = 0.22, life = 0.6, colors = hot } = {}) {
    if (reduced) return;
    for (let i = 0; i < n; i++) {
      const s = live[nextSpark]; nextSpark = (nextSpark + 1) % SPARKS;
      Object.assign(s, { x, y, z, vx: vx + R(-1, 1) * spread, vy: vy + R(-0.4, 1) * spread * 0.7, vz: vz + R(-1, 1) * spread, t: 0, life: life * R(0.5, 1.3), size: size * R(0.6, 1.5), c: colors[Math.floor(Math.random() * colors.length)] });
    }
  }
  const GREY = new THREE.Color('#7f869c');
  function smoke(n, x, y, z, { up = 1.4, size = 1.6, life = 1.6, vz = 0, alpha = 0.3, tone = GREY } = {}) {
    if (reduced) return;
    for (let i = 0; i < n; i++) { const s = puffs[nextPuff]; nextPuff = (nextPuff + 1) % SMOKES; Object.assign(s, { x: x + R(-0.3, 0.3), y, z: z + R(-0.3, 0.3), vx: R(-0.6, 0.6), vy: up * R(0.6, 1.3), vz: vz + R(-0.6, 0.6), t: 0, life: life * R(0.7, 1.3), size: size * R(0.7, 1.3), alpha, c: tone }); }
  }
  const bits = many(cube(), solid(U, { instanced: true }), BITS), glows = many(litCube(), solid(U, { instanced: true }), BITS);
  const bitList = [...Array(BITS)].map(() => null), glowList = [...Array(BITS)].map(() => null);
  bits.count = glows.count = BITS;
  for (let i = 0; i < BITS; i++) { M.makeScale(0, 0, 0); bits.setMatrixAt(i, M); glows.setMatrixAt(i, M); }
  /** Throw a small block. It falls, bounces and settles on the road. */
  function toss(o) { bitList[nextBit % BITS] = { rx: R(0, 6), ry: R(0, 6), wx: R(-9, 9), wy: R(-9, 9), t: 0, life: 4, ...o }; bits.setColorAt(nextBit % BITS, tint.set(o.color || '#ffffff')); bits.instanceColor.needsUpdate = true; nextBit++; }

  /* A letter standing on the road, made of lit blocks, waiting to be driven through. */
  let letter = null;
  function standLetter(ch, { x, z, high = 3.3, color: c = '#dd1220' }) {
    dropLetter();
    const rows = 22, s = high / rows; const cells = letterCells(ch, rows).slice(0, BITS); tint.set(c);
    cells.forEach(([cx, cy], i) => { glowList[i] = { x: x + cx * s, y: cy * s + 0.05, z, s: s * 0.985, still: true, rx: 0, ry: 0, t: 0, life: 3 }; glows.setColorAt(i, tint); });
    for (let i = cells.length; i < BITS; i++) glowList[i] = null;
    glows.instanceColor.needsUpdate = true; glows.count = cells.length; letter = { x, z, high };
    writeBits(glows, glowList, 0);
    return letter;
  }
  function burstLetter(speed) {
    if (!letter) return;
    for (const b of glowList) if (b?.still) Object.assign(b, { still: false, vx: (b.x - car.x) * R(1.5, 5) + R(-2, 2), vy: R(1, 7) + b.y * 1.2, vz: -speed * R(0.5, 1.25), wx: R(-12, 12), wy: R(-12, 12) });
    letter = null;
  }
  function dropLetter() { glowList.fill(null); glows.count = 0; letter = null; }
  const S3 = new THREE.Vector3();
  function writeBits(m, list, dt) {
    let any = false;
    for (let i = 0; i < list.length; i++) {
      const b = list[i]; if (!b) continue; any = true;
      if (!b.still) {
        b.t += dt; b.vy -= 14 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
        const low = ground.y + (b.s || b.sy) * 0.5;
        if (b.y < low && b.y > low - 1.5 && Math.abs(b.x - ground.x) < 8.4) { b.y = low; b.vy = Math.abs(b.vy) * 0.35; b.vx *= 0.7; b.vz *= 0.72; b.wx *= 0.6; b.wy *= 0.6; }
        b.rx += b.wx * dt; b.ry += b.wy * dt;
      }
      const k = b.t > b.life ? 0 : b.t > b.life - 0.5 ? (b.life - b.t) * 2 : 1;
      { const near = clamp((eyeNow.z - b.z - 2) / 3); if (!b.still && near < 1) { m.setMatrixAt(i, M.compose(V1.set(b.x, b.y, b.z), Q, S3.setScalar((b.s || 0.1) * k * near))); if (k === 0) list[i] = null; continue; } }
      if (b.sx) S3.set(b.sx * k, b.sy * k, b.sz * k); else S3.setScalar(b.s * k);
      m.setMatrixAt(i, M.compose(V1.set(b.x, b.y, b.z), Q.setFromEuler(E3.set(b.rx, b.ry, 0)), S3));
      if (k === 0) list[i] = null;
    }
    if (any) m.instanceMatrix.needsUpdate = true;
  }

  scene.add(planets, sky, ...towers, water, deck, other, edges, lamps, lampGlow.m, stream.m, root, carGlow.m, jam, lorries, tags, jamGlow.m, wordMesh, sparkPts.m, smokePts.m, bits, glows);

  /* ---------- colours of the night ---------- */
  const pal = makePalette(), from = makePalette(), to = makePalette(); let palT = 1, sun = 0;
  // The bridge stays in the open, so the tunnel's near-black fog is swapped for the storm's.
  const nights = place === 'beyond' ? OUTSIDE : NIGHTS;
  mixPalette(to, nights[0], nights[0], 0); mixPalette(from, to, to, 0);
  /** What stands beside the road: the city, open sea, desert rock, or nothing but stars. */
  function scenery(i) {
    if (place !== 'beyond') return; const space = i >= 2;
    towers.forEach((t) => { t.visible = i === 1; t.material.uniforms.uRock.value = 1; }); towers[1].visible = false;
    water.visible = !space; water.material.uniforms.uSand.value = i === 1 ? 1 : 0; sky.material.uniforms.uStars.value = space ? 1 : 0; planets.visible = space; other.visible = stream.m.visible = !space && i !== 1;
  }
  function setNight(i, instant = false) { mixPalette(from, pal, pal, 0); const n = nights[clamp(i, 0, nights.length - 1)]; scenery(i); mixPalette(to, n, n, 0); palT = instant ? 1 : 0; }

  /* ---------- camera ---------- */
  // back, up: where it sits behind the car. ahead, aimY: what it looks at. swing: angle around the car. follow: how much it goes along sideways. pull: how far it looks back to the middle.
  const cam = { back: 8.6, up: 2.7, ahead: 14, aimY: 2.3, swing: 0, follow: 0.72, pull: 0, zoom: 1, roll: 0, x: car.x, hold: null };
  const shake = { a: 0 };
  const jolt = (a) => { if (!reduced) shake.a = Math.max(shake.a, a); };
  let frame = { top: 0, bottom: 0, right: 0 }; // the part of the screen that's free for the road, in px from each edge
  let W = 1, H = 1, ratio = can.ratio;
  function lens() {
    const h = Math.max(120, H - frame.top - frame.bottom), w = Math.max(120, W - frame.right), aspect = w / h;
    const across = THREE.MathUtils.degToRad(34 * cam.zoom), tall = THREE.MathUtils.degToRad(33 * cam.zoom);
    const v = Math.max(tall, 2 * Math.atan(Math.tan(across / 2) / aspect));
    camera.fov = THREE.MathUtils.radToDeg(v); camera.aspect = aspect;
    camera.setViewOffset(w, h, 0, -frame.top, W, H);
    U.uPx.value = (h * ratio) / (2 * Math.tan(v / 2));
  }
  function size() { W = Math.max(1, canvas.clientWidth); H = Math.max(1, canvas.clientHeight); renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); lens(); }

  /* ---------- looking back ---------- */
  /** The scenery is built to be seen from behind the car. This turns it round. */
  let turned = false;
  function faceBack(on) { if (on === turned) return; turned = on; const k = on ? -1 : 1; for (const o of [deck, other, edges, lamps, lampGlow.m]) o.scale.z = k; water.position.z = car.z - 500 * k; shift.value = on ? 840 : 60; }
  /** A mirror: what's behind you, drawn small. Call rear.on() with its shape and use rear.tex. */
  const rear = { cam: new THREE.PerspectiveCamera(24, 3, 1.5, 900), target: null, live: false, hide: [], n: 0,
    on(aspect) { if (!rear.target) { const w = can.weak ? 420 : 560; rear.target = new THREE.WebGLRenderTarget(w, Math.round(w / aspect), { samples: can.weak ? 0 : 4 }); keep(rear.target); } rear.cam.aspect = aspect; rear.cam.updateProjectionMatrix(); rear.live = true; return rear.target.texture; },
    draw() {
      if (!rear.live || turned || (rear.n++ % (can.weak ? 3 : 2) && !rear.sharp)) return;
      const was = rear.hide.map((o) => o.visible); rear.hide.forEach((o) => { o.visible = false; }); faceBack(true); const px = U.uPx.value, at = U.uCam.value.clone(); U.uPx.value = rear.target.height / (2 * Math.tan(THREE.MathUtils.degToRad(rear.cam.fov / 2)));
      U.uCam.value.copy(rear.cam.position); sky.position.copy(rear.cam.position); renderer.setRenderTarget(rear.target); renderer.render(scene, rear.cam); renderer.setRenderTarget(null);
      U.uCam.value.copy(at); sky.position.copy(eyeNow); U.uPx.value = px; faceBack(false); rear.hide.forEach((o, i) => { o.visible = was[i]; });
    } };
  const draw = () => { rear.draw(); renderer.render(scene, camera); };
  const watch = new ResizeObserver(() => { if (raf) resize = true; else size(); }); watch.observe(canvas);

  /* ---------- time ---------- */
  const tweens = []; let pace = 1; // slow motion
  /** Runs fn(eased, raw) over ms of stage time. */
  const tween = (ms, fn, e = ease.both) => new Promise((done) => { tweens.push({ t: 0, ms: Math.max(1, ms), fn, e, done }); });
  const wait = (ms) => tween(ms, () => {});
  /** Resolves on the first frame where test() is true. */
  const until = (test) => new Promise((done) => { tweens.push({ test, done }); });
  const move = (obj, goal, ms, e = ease.both) => { const start = Object.fromEntries(Object.keys(goal).map((k) => [k, obj[k]])); return tween(ms, (k) => { for (const key of Object.keys(goal)) obj[key] = mix(start[key], goal[key], k); }, e); };
  async function slowMo(to, ms) { if (reduced) return; pace = to; await new Promise((r) => setTimeout(r, ms)); pace = 1; }
  const each = new Set(); // a director's own per-frame work

  const eye = new THREE.Vector3(), aim = new THREE.Vector3(), eyeNow = new THREE.Vector3(), P0 = new THREE.Vector3(); let clock = 0;
  function update(dt) {
    clock += dt; U.uTime.value += reduced ? 0 : dt;
    for (let i = tweens.length - 1; i >= 0; i--) {
      const t = tweens[i];
      if (t.test) { if (t.test()) { tweens.splice(i, 1); t.done(); } continue; }
      t.t += dt * 1000; const k = clamp(t.t / t.ms); t.fn(t.e(k), k); if (k >= 1) { tweens.splice(i, 1); t.done(); }
    }
    for (const fn of each) fn(dt, clock);

    // car
    if (car.free) {
      car.speed = damp(car.speed, car.want, car.brake > 0.5 ? 3.4 : 1.7, dt);
      const pull = (car.aim - car.x) * car.grip * 2.2 - car.vx * car.grip;
      car.vx += pull * dt * car.grip * 0.9; car.x += car.vx * dt;
      car.z -= car.speed * dt;
    }
    const heading = car.free ? Math.atan2(car.vx, Math.max(6, car.speed)) : 0;
    const t = clock; const shiver = reduced ? 0 : car.wobble * Math.min(1, car.speed / 14);
    const [a, b, c, d] = car.drop;
    root.position.set(car.x + Math.sin(t * 5.1) * shiver * 0.1, car.y, car.z);
    root.rotation.order = 'YXZ'; root.rotation.set(car.pitch, -heading * 1.15 + car.turn + Math.sin(t * 4.3) * shiver * 0.03, 0);
    const buzz = reduced ? 0 : Math.sin(t * 31) * 0.004 + Math.sin(t * 17.3) * 0.004;
    shell.position.y = car.heave - (a + b + c + d) / 4 + buzz * Math.min(1, car.speed / 20) + Math.abs(Math.sin(t * 13)) * shiver * 0.035;
    shell.rotation.set(car.nose - ((a + b) - (c + d)) / 2 / 2.7 * -1 + (car.want - car.speed) * 0.0016, 0, ((a + c) - (b + d)) / 2 / 1.6 - car.vx * 0.011 + car.tilt + Math.sin(t * 9.7) * shiver * 0.02);
    car.spin -= car.speed * dt / 0.34;
    wheels.forEach((w, i) => {
      w.roll.rotation.x = car.spin * (car.burst[i] ? 1.3 : 1); w.hub.position.y = w.y - (car.burst[i] ? 0.12 : 0) + (car.burst[i] ? Math.abs(Math.sin(t * 24 + i)) * 0.02 * Math.min(1, car.speed / 10) : 0);
      w.hub.rotation.y = i > 1 ? clamp(-heading * 2.2, -0.5, 0.5) : 0; w.hub.rotation.z = car.burst[i] ? Math.sin(t * 9 + i) * 0.06 * Math.min(1, car.speed / 10) : 0;
      w.tyre.visible = !car.burst[i];
    });
    const blink = car.hazard && (t * 1.6) % 1 < 0.5 ? 1 : 0; const dead = car.flicker && Math.sin(t * 37) + Math.sin(t * 23.7) > 0.7 ? 0.1 : 1;
    U.uCar.value.set(car.x, car.y, car.z); U.uGround.value.set(ground.y, ground.slope); const yaw = root.rotation.y; U.uCarDir.value.set(-Math.sin(yaw), -Math.cos(yaw));
    U.uHead.value = car.headlights * dead; U.uTail.value = (0.45 + car.brake * 0.9) * dead;
    heroMat.uniforms.uLit.value.set((0.5 + car.brake * 0.6) * dead, car.headlights, blink, 1);
    { const cs = Math.cos(yaw), sn = Math.sin(yaw); let i = 0;
      const put = (lx, ly, lz, col, sz, al) => carGlow.set(i++, car.x + lx * cs + lz * sn, car.y + ly + shell.position.y, car.z - lx * sn + lz * cs, col, sz, al);
      for (const s of [-1, 1]) { put(s * 0.62, 0.86, 2.1, U.uRed.value, 1.2 + car.brake * 1.3, (0.3 + car.brake * 0.6) * dead); put(s * 0.52, 0.62, -2.2, HEADC, 1.6, 0.5 * car.headlights * dead); put(s * 0.56, 0.72, 2.12, hot[1], 0.9, blink * 0.8); }
      carGlow.done(); }

    // camera
    for (const g of [ask, verdict]) if (g.hold !== null) g.place(car.z - g.hold);
    word.update(dt);
    cam.x = damp(cam.x, car.x * cam.follow, 5, dt);
    if (cam.hold?.update) cam.hold.update(dt);
    if (cam.hold) { eye.copy(cam.hold.eye); aim.copy(cam.hold.aim); } else {
      const s = Math.sin(cam.swing), k = Math.cos(cam.swing);
      eye.set(cam.x + s * cam.back, cam.up + car.y * 0.6, car.z + k * cam.back); aim.set(mix(car.x, cam.x, k > 0 ? k : 0) * (1 - cam.pull) - s * cam.ahead, cam.aimY + car.y * 0.6, car.z - k * cam.ahead);
    }
    eyeNow.copy(eye);
    shake.a *= Math.exp(-dt * 5);
    if (shake.a > 0.002) { eyeNow.x += Math.sin(t * 71) * shake.a * 0.4; eyeNow.y += Math.sin(t * 83 + 1) * shake.a * 0.4; }
    camera.position.copy(eyeNow); camera.lookAt(aim); camera.rotateZ(cam.roll + (shake.a > 0.002 ? Math.sin(t * 57) * shake.a * 0.03 : 0)); lens();
    U.uCam.value.copy(eyeNow);
    U.uBend.value.set(reduced ? 0.00012 : Math.sin(car.z * 0.0021) * 0.0003, -0.00011);
    sky.position.copy(eyeNow); planets.position.set(eyeNow.x, 0, eyeNow.z);

    // the road goes on for ever: slide the repeating parts along with the car
    deck.position.z = other.position.z = Math.round(car.z / 3) * 3 + 0; water.position.z = car.z - (turned ? -500 : 500);
    edges.position.z = Math.round(car.z / EDGE) * EDGE; lamps.position.z = lampGlow.m.position.z = Math.round(car.z / LAMP.gap) * LAMP.gap;
    for (let i = 0; i < STREAM; i++) {
      const s = streamCars[i]; s.z -= (s.v + car.speed) * dt * (reduced ? 0 : 1); if (s.z < -30) s.z += 620;
      for (const e of [0, 1]) stream.set(i * 2 + e, aside + s.x + (e ? 0.6 : -0.6), -1.5, car.z - s.z, HEADC, 1.7, 0.75);
    }
    stream.done();

    // bits in the air
    for (let i = 0; i < SPARKS; i++) {
      const s = live[i]; if (s.t >= s.life) { sparkPts.fade(i, 0); continue; }
      s.t += dt; s.vy -= 11 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; if (s.y < ground.y + 0.04 && s.y > ground.y - 1) { s.y = ground.y + 0.04; s.vy *= -0.4; }
      sparkPts.set(i, s.x, s.y, s.z, s.c, s.size, clamp(1 - s.t / s.life) * 1.3);
    }
    sparkPts.done();
    for (let i = 0; i < SMOKES; i++) {
      const s = puffs[i]; if (s.t >= s.life) { smokePts.fade(i, 0); continue; }
      s.t += dt; const k = s.t / s.life; s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
      smokePts.set(i, s.x, s.y, s.z, s.c, s.size * (0.5 + k * 1.6), s.alpha * Math.min(1, k * 8) * (1 - k));
    }
    smokePts.done();
    writeBits(bits, bitList, dt); writeBits(glows, glowList, dt);

    // colours
    if (palT < 1) palT = Math.min(1, palT + dt / 2.2);
    mixPalette(pal, from, to, palT); if (sun > 0) mixPalette(pal, pal, DAWN, sun);
    U.uFog.value.copy(pal.fog); U.uSkyTop.value.copy(pal.skyTop); U.uSkyMid.value.copy(pal.skyMid); U.uHorizon.value.copy(pal.horizon); U.uSun.value = sun;
    U.uFlash.value = Math.max(0, U.uFlash.value - dt * 3.2);
  }

  /* ---------- loop, with an eye on the frame rate ---------- */
  let raf = 0, last = 0, paused = false, gone = false, slow = 0, seen = 0, resize = false;
  function loop(now) {
    raf = requestAnimationFrame(loop);
    const ms = Math.min(80, now - last || 16); last = now;
    if (resize) { resize = false; size(); } // just before drawing, as resizing wipes the canvas
    update((ms / 1000) * pace); draw();
    seen++;
    if (seen > 20 && ratio > 0.8) { slow = damp(slow, ms, 1, ms / 1000); if (seen > 100 && slow > 23) { ratio = Math.max(0.8, ratio * 0.8); seen = 0; slow = 0; resize = true; } }
  }
  const go = () => { if (!raf && !paused && !gone && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const onHide = () => (document.hidden ? stop() : go()); document.addEventListener('visibilitychange', onHide);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); }); canvas.addEventListener('webglcontextrestored', () => { size(); go(); });
  size(); for (const k of [edges, lamps]) k.instanceMatrix.needsUpdate = true;

  /** Back to a clean road and a whole car. */
  /** Plays [seconds, action] steps round and round until the next reset. With reduced motion, only the first. */
  function cycle(steps) {
    let i = 0, left = steps[0][0]; steps[0][1](); if (reduced) return;
    each.add((dt) => { left -= dt; if (left > 0) return; i = (i + 1) % steps.length; left = steps[i][0]; steps[i][1](); });
  }
  function reset() {
    for (const t of tweens.splice(0)) t.done(); pace = 1; shake.a = 0; sun = 0; each.clear();
    Object.assign(car, { x: LANES[1], aim: LANES[1], vx: 0, y: 0, speed: 22, want: 22, grip: 3.2, turn: 0, pitch: 0, brake: 0, wobble: 0, tilt: 0, nose: 0, heave: 0, free: true, hazard: false, headlights: 1, flicker: 0, scrape: 0, drop: [0, 0, 0, 0], burst: [false, false, false, false] });
    Object.assign(cam, { back: 8.6, up: 2.7, ahead: 14, aimY: 2.3, swing: 0, follow: 0.72, pull: 0, zoom: 1, roll: 0, hold: null });
    bumper.visible = pipe.visible = true; for (const p of [bumper, pipe]) p.rotation.set(0, 0, 0); bumper.position.set(0, 0, 0); plate.rotation.z = 0;
    ask.hide(); verdict.hide(); word.hide(); word.shape(); wordMesh.rotation.x = 0; clearJam(); dropLetter(); Object.assign(ground, { x: 0, y: 0, slope: 0 }); cut.value = -1e7; gap.value.set(1e7, 1e7); U.uChase.value.set(0, 0, 0); faceBack(false); rear.live = false;
  }

  /* ---------- traffic ---------- */
  const clearJam = () => { jamCars.length = 0; tag.on = 0; tag.text = ''; U.uJam.value.set(0, 0, -FAR_AWAY, 0); writeJam(); };
  /** Fill the road from z onwards. `lanes`: where each column of cars sits. */
  function setJam(z, { lanes = LANES, rows = 10, lorryAt = null } = {}) {
    jamCars.length = 0;
    lanes.forEach((x, l) => {
      let at = z - (l % 2) * 1.2;
      for (let r = 0; r < rows && jamCars.length < JAM; r++) {
        const big = lorryAt && lorryAt[0] === l && lorryAt[1] === r; const len = big ? 11.5 : R(5.6, 6.5);
        jamCars.push({ x: x + R(-0.12, 0.12), z: at - (big ? 3.4 : 2.2), turn: R(-0.02, 0.02), kind: big ? 'lorry' : 'car', color: TRAFFIC[Math.floor(R(0, TRAFFIC.length))], lane: l, row: r });
        at -= len;
      }
    });
    U.uJam.value.set(0, 0, z, 1); writeJam();
  }

  const stage = {
    cb: colourblind, look: sign ? { back: sign.sign, edge: sign.ink, ink: sign.ink } : 'plain',
    THREE, U, scene, camera, car, cam, root, shell, wheels, parts: { bumper, pipe, plate, body: heroBody }, ask, verdict, word, jamCars, each, cycle, reduced, small: can.small,
    ground, points, glowMat, rear, faceBack, solidMat: plainSolid, eye, aim, HEADC,
    /** Where the bridge stops (z), and the hole in its left edge (from z, to z). */
    cutAt(z = -1e7) { cut.value = z; }, openEdge(a = 1e7, b = 1e7) { gap.value.set(a, b); },
    /** Moves the other bridge out of the way. */
    setAside(x) { aside = x; other.position.x = x; },
    /** Where a point in the world is on the screen, in px. */
    project(v) { const d = Math.max(0, eyeNow.z - v.z - 14); P0.set(v.x + U.uBend.value.x * d * d, v.y + U.uBend.value.y * d * d, v.z).project(camera); return { x: (P0.x + 1) * W / 2, y: (1 - P0.y) * H / 2, z: P0.z }; },
    /** A cut, as in a film: a blink of black while everything moves. */
    async cut(fn) { const c = canvas.style; c.transition = 'opacity 110ms linear'; c.opacity = 0; await new Promise((r) => setTimeout(r, 120)); fn(); c.opacity = 1; },
    /** The lowest bit of screen the road has, in px from the top. */
    get floor() { return H - frame.bottom; },
    get wide() { return W / Math.max(120, H - frame.top - frame.bottom); },
    tween, wait, until, move, slowMo, jolt, ease, sparks, smoke, toss, standLetter, burstLetter, dropLetter, setJam, tagJam, writeJam, clearJam, setNight, gantry, reset, R,
    get letter() { return letter; },
    /** How far ahead a sign hangs while you think: nearer when the keyboard leaves a wide, short view. */
    get signAt() { return W / Math.max(120, H - frame.top - frame.bottom) > 1 ? 23 : 30; },
    flash(a = 0.5) { if (!reduced) U.uFlash.value = a; },
    /** The road shows between `top` and `bottom` px from the edges; the keyboard and words have the rest. */
    setFrame(top, bottom, ms = 260, right = 0) { const a = { ...frame }; return tween(ms, (k) => { frame = { top: mix(a.top, top, k), bottom: mix(a.bottom, bottom, k), right: mix(a.right, right, k) }; }, ease.out); },
    setSun(k) { sun = k; }, get sun() { return sun; },
    setPaint(hex) { try { heroMat.uniforms.uTint.value.set(hex); } catch { /* keep the old paint */ } },
    setPlate(text) { plateFace.plate(text || SITE.name); },
    setColorblind(on) { stage.cb = !!on; U.uRed.value.set(on ? '#ff8a1f' : '#ff2a35'); },
    setPaused(on) { paused = !!on; if (paused) stop(); else go(); },
    stats: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, ratio, ms: slow }),
    /** For tests and films: time by hand, then one frame. */
    tick: update,
    step(dt) { update(dt); draw(); },
    dispose() { gone = true; stop(); watch.disconnect(); document.removeEventListener('visibilitychange', onHide); for (const x of trash) x.dispose?.(); renderer.dispose(); },
    // The daily run's world has these; here the director decides what happens instead.
    goToDistrict: (i, { instant = false } = {}) => { setNight(i, instant); return Promise.resolve(); },
    takeSideStreet: () => Promise.resolve(), deadEnd() {}, crash() {}, gridlock: () => Promise.resolve(), recover: () => Promise.resolve(), escape: () => Promise.resolve(),
    setDim() {}, setScroll() {}, setPointer() {}, setHeadColor(hex) { stage.setPaint(hex); },
  };
  reset(); setNight(0, true); go();
  return stage;
}
