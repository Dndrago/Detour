// Beyond the City: one road from the coast, through the desert, up into the stars.
// Same surface as createWorld in world.js, so the game page drives it without knowing which one it has.
import * as THREE from 'three';
import './setup.js';
import { makeSky, makeOverlay } from './sky.js';
import { createRng } from './rng.js';

const AMBER = '#F5B83D';
const RED = '#E5323F';
const RED_CB = '#F07A1A';
const ROAD_COLORS = { close: '#F5B83D', side: '#4FB283', alley: '#8F9BC4', secret: '#C9B8FF' };
/** How far each road kind swings out, how high it lifts, and how long it takes (ms). */
const ROADS = {
  close: { out: 5, lift: 0, ms: 1200 },
  side: { out: 11, lift: 0, ms: 1700 },
  alley: { out: 17, lift: 0, ms: 2100 },
  secret: { out: 13, lift: 11, ms: 2300 },
};

// Where each area starts along the road (0 to 1), and how far one safe answer takes you inside it.
const STATIONS = [0.05, 0.36, 0.66, 0.975];
const STEP = [0.085, 0.085, 0.066, 0];
const SPACE_Z = -900;

const PALETTES = [
  { top: '#1D2E63', mid: '#3C6E9C', horizon: '#A9CDD0', fog: '#5E93AE', near: 90, far: 620, stars: 0, sun: 0, light: 1, key: '#FFF1D6' },
  { top: '#33265C', mid: '#8F4A60', horizon: '#F2A65E', fog: '#A8644F', near: 90, far: 640, stars: 0.35, sun: 0.75, light: 0.95, key: '#FFC58A' },
  { top: '#05060F', mid: '#0B0D28', horizon: '#15143C', fog: '#0F1030', near: 200, far: 900, stars: 1.6, sun: 0, light: 0.9, key: '#DAD4FF' },
  { top: '#04050C', mid: '#0B0B24', horizon: '#1C1848', fog: '#13123A', near: 260, far: 1100, stars: 1.8, sun: 0, light: 1, key: '#FFF0C8' },
].map((p) => ({ ...p, ...Object.fromEntries(['top', 'mid', 'horizon', 'fog', 'key'].map((k) => [k, new THREE.Color(p[k])])) }));

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

const N = 900; // samples along the road

function buildRoad() {
  const pts = [];
  for (let z = 60; z >= SPACE_Z; z -= 60) pts.push(new THREE.Vector3(Math.sin(z * 0.011) * 26 + Math.sin(z * 0.0047) * 14, 3, z));
  // The road leaves the ground and climbs in a long bend.
  const { x } = pts.at(-1);
  for (let i = 1; i <= 9; i++) pts.push(new THREE.Vector3(x + Math.sin(i * 0.75) * 52, 3 + i * i * 2.6, SPACE_Z - i * 62));
  const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const P = curve.getSpacedPoints(N);
  const side = P.map((p, i) => {
    const a = P[Math.max(0, i - 1)];
    const b = P[Math.min(N, i + 1)];
    return new THREE.Vector3(-(b.z - a.z), 0, b.x - a.x).normalize();
  });
  return { P, side };
}

/** A flat strip along the road. `place(i)` gives its offset, lift and half width at each sample. */
function strip(road, place, color, { opacity = 1, order = 0 } = {}) {
  const pos = new Float32Array((N + 1) * 6);
  const col = new Float32Array((N + 1) * 6);
  const idx = [];
  for (let i = 0; i < N; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(idx);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: opacity < 1, opacity }));
  mesh.frustumCulled = false;
  mesh.renderOrder = order;
  const base = new THREE.Color(color);
  function write(from = 0, to = N, tint = base) {
    for (let i = from; i <= to; i++) {
      const { off, lift, half } = place(i);
      const p = road.P[i];
      const s = road.side[i];
      for (let k = 0; k < 2; k++) {
        const o = off + (k ? half : -half);
        const j = i * 6 + k * 3;
        pos[j] = p.x + s.x * o; pos[j + 1] = p.y + lift; pos[j + 2] = p.z + s.z * o;
        col[j] = tint.r; col[j + 1] = tint.g; col[j + 2] = tint.b;
      }
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;
  }
  write();
  return { mesh, write };
}

function dotTexture(soft) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(soft ? 0.12 : 0.45, `rgba(255,255,255,${soft ? 0.55 : 1})`);
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

const mat = (color, extra = {}) => new THREE.MeshLambertMaterial({ color, flatShading: true, ...extra });

function scatter(geo, material, items) {
  const mesh = new THREE.InstancedMesh(geo, material, items.length);
  const o = new THREE.Object3D();
  items.forEach((it, i) => {
    o.position.set(it.x, it.y, it.z);
    o.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
    o.scale.set(it.sx ?? it.s ?? 1, it.sy ?? it.s ?? 1, it.sz ?? it.s ?? 1);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
  });
  mesh.frustumCulled = false;
  return mesh;
}

export async function createWorld(canvas, { reducedMotion = false } = {}) {
  if (!canvas) return null;
  const small = matchMedia('(pointer: coarse)').matches || Math.min(screen.width, screen.height) < 560;
  let pixelRatio = Math.min(devicePixelRatio || 1, small ? 1.5 : 2);
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: pixelRatio < 1.5, powerPreference: 'high-performance', alpha: false, stencil: false });
  } catch { return null; }
  if (!renderer.getContext()) return null;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

  const rng = createRng(77);
  const road = buildRoad();
  /** Height of the land beside the road. The road itself always sits on a level shelf. */
  const xAt = (z) => road.P[Math.min(N, Math.max(0, zIndex(z)))].x;
  const zTable = road.P.map((p) => p.z);
  function zIndex(z) {
    let lo = 0;
    let hi = N;
    while (lo < hi) { const m = (lo + hi) >> 1; if (zTable[m] > z) lo = m + 1; else hi = m; }
    return lo;
  }

  const S = { uFogColor: { value: new THREE.Color() }, uFlash: { value: 0 }, uTime: { value: 0 } };
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0, 90, 600);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.5, 4000);
  const sky = makeSky(S);
  const overlay = makeOverlay();
  const key = new THREE.DirectionalLight('#fff', 1.9);
  key.position.set(-0.6, 0.8, 0.5);
  const fill = new THREE.HemisphereLight('#C8D4FF', '#3A3350', 1.3);
  scene.add(sky.mesh, overlay.mesh, key, fill);

  /* ---------- The coast ---------- */
  const seaUniforms = { uTime: S.uTime, uFogColor: S.uFogColor, uNear: { value: 90 }, uFar: { value: 600 } };
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(1400, 900), new THREE.ShaderMaterial({
    uniforms: seaUniforms,
    vertexShader: 'varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }',
    fragmentShader: `uniform float uTime, uNear, uFar; uniform vec3 uFogColor; varying vec3 vW; varying float vD;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        float swell = 0.5 + 0.5 * sin(vW.z * 0.055 + sin(vW.x * 0.03 + uTime * 0.25) * 2.0 + uTime * 0.35);
        vec3 c = mix(vec3(0.07, 0.24, 0.40), vec3(0.13, 0.40, 0.53), swell);
        vec2 cell = floor(vW.xz * vec2(0.10, 0.55));
        float glint = step(0.93, h(cell)) * (0.5 + 0.5 * sin(uTime * 1.4 + h(cell + 3.0) * 40.0));
        c += vec3(0.75, 0.85, 0.85) * glint * 0.35 * smoothstep(420.0, 60.0, vD);
        gl_FragColor = vec4(mix(c, uFogColor, smoothstep(uNear, uFar, vD)), 1.0);
      }`,
  }));
  sea.rotation.x = -Math.PI / 2;
  sea.position.set(0, -7, -130);
  scene.add(sea);

  /* ---------- The land: green shelf by the sea, dunes further on ---------- */
  const LAND_W = 700;
  const land = new THREE.PlaneGeometry(LAND_W, 1100, 90, 130);
  land.rotateX(-Math.PI / 2);
  land.translate(0, 0, -430);
  const grass = new THREE.Color('#3F7F63');
  const cliff = new THREE.Color('#8A7F72');
  const sand = new THREE.Color('#D08A52');
  const dune = new THREE.Color('#A95F3C');
  const heightAt = (x, z) => {
    const d = x - xAt(z);
    const away = smooth(9, 60, Math.abs(d));
    const desert = smooth(-330, -430, z);
    const hills = (Math.sin(x * 0.021 + z * 0.013) + Math.sin(x * 0.047 - z * 0.031) * 0.5 + 1.5) * 9 * away;
    const dunes = (Math.sin(z * 0.028 + Math.sin(x * 0.02) * 2) + 1) * 8 * away + Math.sin(x * 0.09 + z * 0.05) * 1.2 * away;
    const coast = d < 0 ? 1.6 - smooth(8, 26, -d) * 26 : 1.6 + hills;
    return THREE.MathUtils.lerp(coast, 1.6 + dunes, desert) - smooth(-820, -930, z) * 60;
  };
  {
    const pos = land.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = heightAt(x, z);
      pos.setY(i, y);
      const desert = smooth(-300, -430, z);
      c.copy(y < -1 ? cliff : grass).lerp(y > 9 ? sand : dune, desert);
      c.offsetHSL(0, 0, (rng.next() - 0.5) * 0.035);
      c.toArray(col, i * 3);
    }
    land.setAttribute('color', new THREE.BufferAttribute(col, 3));
    land.computeVertexNormals();
  }
  const ground = new THREE.Mesh(land, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  scene.add(ground);

  const beside = (z, min, max, sign = 0) => {
    const d = rng.range(min, max) * (sign || (rng.chance(0.5) ? 1 : -1));
    const x = xAt(z) + d;
    return { x, z, y: heightAt(x, z) };
  };
  // Pines on the land side of the coast road.
  const pines = Array.from({ length: 170 }, () => { const s = rng.range(0.7, 1.7); const p = beside(rng.range(40, -350), 14, 150, 1); return { ...p, y: p.y + 4.5 * s, s, ry: rng.next() * 6 }; });
  scene.add(scatter(new THREE.ConeGeometry(2.6, 10, 6), mat('#23573F'), pines));
  // White houses with lit windows, and a lighthouse on the headland.
  const houses = Array.from({ length: 16 }, () => { const p = beside(rng.range(0, -320), 22, 70, 1); return { ...p, y: p.y + 2.4, ry: rng.next() * 3, sx: rng.range(5, 8), sy: 5, sz: rng.range(5, 7) }; });
  scene.add(scatter(new THREE.BoxGeometry(1, 1, 1), mat('#E8E4DA'), houses));
  scene.add(scatter(new THREE.ConeGeometry(0.82, 0.6, 4), mat('#3D4A78'), houses.map((h) => ({ ...h, y: h.y + 4, ry: h.ry + Math.PI / 4, sy: 5 }))));
  const LIGHT_Z = -215;
  const lx = xAt(LIGHT_Z) - 62;
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(17), mat('#7C746B'));
  rock.position.set(lx, -12, LIGHT_Z);
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3.8, 34, 10), mat('#EEF0F6'));
  tower.position.set(lx, 18, LIGHT_Z);
  const lampRoom = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 4, 10), new THREE.MeshBasicMaterial({ color: '#FFE49A' }));
  lampRoom.position.set(lx, 37, LIGHT_Z);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(3.6, 4, 10), mat('#3D4A78'));
  cap.position.set(lx, 41, LIGHT_Z);
  scene.add(rock, tower, lampRoom, cap);

  /* ---------- The desert ---------- */
  const mesas = Array.from({ length: 26 }, () => { const z = rng.range(-400, -930); const p = beside(z, 85, 300); const h = rng.range(26, 80); return { x: p.x, z, y: h / 2 - 6, sx: rng.range(14, 38), sy: h, sz: rng.range(14, 34), ry: rng.next() * 3 }; });
  scene.add(scatter(new THREE.CylinderGeometry(0.72, 1, 1, 8), mat('#B5603C'), mesas));
  scene.add(scatter(new THREE.CylinderGeometry(0.76, 0.76, 0.08, 8), mat('#E0965E'), mesas.map((m) => ({ ...m, y: m.y + m.sy / 2 }))));
  const cacti = Array.from({ length: 70 }, () => ({ ...beside(rng.range(-420, -850), 12, 70), s: rng.range(0.7, 1.5), ry: rng.next() * 6 }));
  const green = mat('#2F6B4C');
  scene.add(scatter(new THREE.CapsuleGeometry(0.75, 6, 2, 6), green, cacti.map((c) => ({ ...c, y: c.y + 3 * c.s }))));
  scene.add(scatter(new THREE.CapsuleGeometry(0.45, 2.4, 2, 5), green, cacti.flatMap((c) => [1, -1].map((k) => ({
    x: c.x + Math.cos(c.ry) * 1.7 * k * c.s, z: c.z - Math.sin(c.ry) * 1.7 * k * c.s, y: c.y + (k > 0 ? 4.4 : 3.5) * c.s, s: c.s,
  })))));

  /* ---------- Space ---------- */
  const dot = dotTexture(false);
  const glow = dotTexture(true);
  const starPos = [];
  const starCol = [];
  for (let i = 0; i < 1500; i++) {
    const v = new THREE.Vector3(rng.range(-1, 1), rng.range(-1, 1), rng.range(-1, 1)).normalize().multiplyScalar(rng.range(260, 900));
    starPos.push(v.x, v.y + 90, v.z - 1200);
    const c = new THREE.Color(rng.chance(0.2) ? '#FFE49A' : rng.chance(0.25) ? '#C9B8FF' : '#EEF0F6');
    starCol.push(c.r, c.g, c.b);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.Float32BufferAttribute(starCol, 3));
  const starMat = new THREE.PointsMaterial({ map: dot, size: 3.4, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, fog: false });
  const stars = new THREE.Points(starGeo, starMat);
  stars.frustumCulled = false;
  scene.add(stars);

  const space = new THREE.Group();
  const planet = (r, color, i, out, up) => {
    const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 3), mat(color, { fog: false }));
    m.position.copy(road.P[i]).addScaledVector(road.side[i], out);
    m.position.y += up;
    space.add(m);
    return m;
  };
  const ringed = planet(44, '#8F7FD6', Math.round(N * 0.86), 165, 45);
  const ring = new THREE.Mesh(new THREE.RingGeometry(58, 84, 56), new THREE.MeshBasicMaterial({ color: '#FFE49A', side: THREE.DoubleSide, transparent: true, opacity: 0.62, fog: false }));
  ring.rotation.set(1.25, 0.25, 0);
  ringed.add(ring);
  planet(26, '#3E8F9E', Math.round(N * 0.8), -120, 20);
  planet(15, '#C8764F', Math.round(N * 0.9), -78, 34);
  planet(70, '#3B4C94', N, -260, 30);
  const rocks = Array.from({ length: 70 }, () => { const i = rng.int(Math.round(N * 0.71), N); const p = road.P[i]; const o = rng.range(16, 90) * (rng.chance(0.5) ? 1 : -1); return { x: p.x + road.side[i].x * o, y: p.y + rng.range(-26, 34), z: p.z + road.side[i].z * o, s: rng.range(0.6, 3.6), rx: rng.next() * 6, ry: rng.next() * 6 }; });
  space.add(scatter(new THREE.DodecahedronGeometry(1), mat('#6C6A8C', { fog: false }), rocks));
  // The last star, waiting where the road ends.
  const lastStar = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: '#FFE9B0', transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  lastStar.position.copy(road.P[N]).addScaledVector(road.P[N].clone().sub(road.P[N - 6]).normalize(), 170);
  lastStar.position.y += 12;
  space.add(lastStar);
  space.visible = false;
  scene.add(space);

  /* ---------- The road, the detours and your trail ---------- */
  const off = new Float32Array(N + 1);
  const lift = new Float32Array(N + 1);
  const tar = strip(road, () => ({ off: 0, lift: 0, half: 4.2 }), '#22242F');
  const edges = [-3.7, 3.7].map((o) => strip(road, () => ({ off: o, lift: 0.06, half: 0.12 }), '#C9CDE0'));
  // Detour roads only exist where an answer opened one.
  const detour = strip(road, (i) => ({ off: off[i], lift: lift[i] + (off[i] ? 0.03 : -0.4), half: off[i] ? 1.9 : 0 }), '#22242F');
  const detourLine = strip(road, (i) => ({ off: off[i], lift: lift[i] + (off[i] ? 0.07 : -0.4), half: off[i] ? 1.5 : 0 }), ROAD_COLORS.side, { opacity: 0.4, order: 1 });
  const trail = strip(road, (i) => ({ off: off[i], lift: lift[i] + 0.12, half: 0.3 }), AMBER, { order: 2 });
  scene.add(tar.mesh, ...edges.map((e) => e.mesh), detour.mesh, detourLine.mesh, trail.mesh);

  const headMat = new THREE.SpriteMaterial({ map: glow, color: AMBER, transparent: true, depthWrite: false, depthTest: false, fog: false, blending: THREE.AdditiveBlending });
  const head = new THREE.Sprite(headMat);
  head.scale.setScalar(8);
  head.renderOrder = 5;
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.62, 12, 8), new THREE.MeshBasicMaterial({ color: '#FFF3D0', fog: false }));
  scene.add(head, core);

  // Everyone else, still on the main road.
  const CARS = 150;
  const carU = Float32Array.from({ length: CARS }, () => rng.range(0, 0.7));
  const carGeo = new THREE.BufferGeometry();
  carGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(CARS * 3), 3));
  const carMat = new THREE.PointsMaterial({ map: dot, color: RED, size: 2, transparent: true, depthWrite: false });
  const cars = new THREE.Points(carGeo, carMat);
  cars.frustumCulled = false;
  scene.add(cars);

  /* ---------- State ---------- */
  const amber = new THREE.Color(AMBER);
  const redColor = new THREE.Color(RED);
  const st = { u: STATIONS[0], area: 0, steps: 0, dim: 0, dimTarget: 0, red: 0, rise: 0, shake: 0, turn: 1, running: false, disposed: false, lost: false, px: 0, py: 0, tx: 0, ty: 0 };
  const tweens = new Set();
  let raf = 0;
  let last = 0;
  let lastRender = 0;
  let dirty = true;
  let stats = {};

  function tween(ms, fn, ease = easeInOut) {
    return new Promise((done) => {
      if (ms <= 1) { fn(1); poke(); done(); return; }
      tweens.add({ t: 0, ms, fn, ease, done });
      poke();
    });
  }

  const at = (u, target) => {
    const f = clamp01(u) * N;
    const i = Math.min(N - 1, Math.floor(f));
    return target.lerpVectors(road.P[i], road.P[i + 1], f - i);
  };
  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const v3 = new THREE.Vector3();

  function applyPalette(u) {
    // Blend across the stretch before each new area.
    let k = 0;
    for (let i = 1; i < STATIONS.length; i++) k += smooth(STATIONS[i] - 0.09, STATIONS[i] - 0.005, u);
    const a = PALETTES[Math.min(PALETTES.length - 1, Math.floor(k))];
    const b = PALETTES[Math.min(PALETTES.length - 1, Math.floor(k) + 1)];
    const t = k % 1;
    const mix = (key2) => a[key2] + (b[key2] - a[key2]) * t;
    sky.uniforms.uSkyTop.value.copy(a.top).lerp(b.top, t);
    sky.uniforms.uSkyMid.value.copy(a.mid).lerp(b.mid, t);
    sky.uniforms.uHorizon.value.copy(a.horizon).lerp(b.horizon, t);
    S.uFogColor.value.copy(a.fog).lerp(b.fog, t);
    scene.fog.color.copy(S.uFogColor.value);
    scene.fog.near = seaUniforms.uNear.value = mix('near');
    scene.fog.far = seaUniforms.uFar.value = mix('far');
    sky.uniforms.uStars.value = mix('stars');
    sky.uniforms.uSun.value = mix('sun');
    key.color.copy(a.key).lerp(b.key, t);
    key.intensity = 2 * mix('light');
    starMat.opacity = smooth(1.2, 2, k);
    space.visible = k > 1.05;
    sea.visible = k < 1.6;
    ground.visible = k < 2.4;
  }

  function update(dt) {
    for (const tw of tweens) {
      tw.t += dt * 1000;
      const k = clamp01(tw.t / tw.ms);
      tw.fn(tw.ease(k), k);
      if (k >= 1) { tweens.delete(tw); tw.done(); }
    }
    if (!reducedMotion) S.uTime.value += dt;
    st.dim = damp(st.dim, st.dimTarget, 6, dt);
    st.px = damp(st.px, st.tx, 4, dt);
    st.py = damp(st.py, st.ty, 4, dt);
    applyPalette(st.u);

    const f = clamp01(st.u) * N;
    const i = Math.min(N - 1, Math.floor(f));
    const o = off[i] + (off[i + 1] - off[i]) * (f - i);
    const l = lift[i] + (lift[i + 1] - lift[i]) * (f - i);
    at(st.u, v1);
    core.position.copy(v1).addScaledVector(road.side[i], o + st.shake * 1.4);
    core.position.y += l + 0.8;
    head.position.copy(core.position);
    trail.mesh.geometry.setDrawRange(0, i * 6);

    // The camera follows, half-joining each detour.
    at(st.u - 0.017, v2);
    at(st.u + 0.036, v3);
    camera.position.copy(v2).addScaledVector(road.side[i], o * 0.55 + st.px * 2);
    camera.position.y += 7.4 + l * 0.7 + st.rise + st.py;
    if (st.shake) camera.position.x += st.shake * 0.5;
    v3.addScaledVector(road.side[i], o * 0.35);
    v3.y += 3.5 + l * 0.5 + st.rise * 0.3;
    camera.lookAt(v3);

    const pos = carGeo.attributes.position.array;
    for (let c = 0; c < CARS; c++) {
      if (!reducedMotion) { carU[c] += dt * (0.0016 + (c % 7) * 0.00022) * (1 - st.red); if (carU[c] > 0.7) carU[c] -= 0.7; }
      at(carU[c], v2);
      const s = road.side[Math.min(N, Math.round(carU[c] * N))];
      const lane = c % 2 ? 2.2 : -2.2;
      pos[c * 3] = v2.x + s.x * lane; pos[c * 3 + 1] = v2.y + 0.8; pos[c * 3 + 2] = v2.z + s.z * lane;
    }
    carGeo.attributes.position.needsUpdate = true;

    const pulse = reducedMotion ? 1 : 1 + 0.05 * Math.sin(S.uTime.value * 1.7);
    lastStar.scale.setScalar((60 + 110 * smooth(0.9, 1, st.u)) * pulse);
    if (!reducedMotion) ringed.rotation.y += dt * 0.03;
    headMat.color.copy(amber).lerp(redColor, st.red);
    overlay.uniforms.uDimAmt.value = st.dim;
    overlay.uniforms.uRedAmt.value = st.red;
  }

  /* ---------- Drawing ---------- */
  let sampled = 0;
  let slow = 0;
  function resize() {
    const w = Math.max(1, canvas.clientWidth);
    const h = Math.max(1, canvas.clientHeight);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = camera.aspect < 0.8 ? 66 : camera.aspect < 1.25 ? 58 : 50;
    camera.updateProjectionMatrix();
    overlay.uniforms.uAspect.value = camera.aspect;
    poke();
  }
  function frame(now) {
    if (!st.running) return;
    raf = requestAnimationFrame(frame);
    const ms = Math.min(100, now - last);
    last = now;
    update(ms / 1000);
    const busy = tweens.size > 0 || dirty || Math.abs(st.dim - st.dimTarget) > 0.002;
    if (busy || (!reducedMotion && now - lastRender >= 32)) {
      renderer.render(scene, camera);
      const r = renderer.info.render;
      stats = { calls: r.calls, triangles: r.triangles, points: r.points };
      lastRender = now;
      dirty = false;
    } else if (reducedMotion) stop();
    // A slow device gets fewer pixels, once it has proved it needs them.
    if (sampled < 60) { sampled++; if (sampled > 10) slow += ms; if (sampled === 60 && slow / 50 > 24 && pixelRatio > 0.8) { pixelRatio *= 0.7; sampled = 0; slow = 0; resize(); } }
  }
  function poke() {
    dirty = true;
    if (st.running || st.disposed || st.lost || document.hidden) return;
    st.running = true;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() { st.running = false; cancelAnimationFrame(raf); }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const onVisibility = () => { if (document.hidden) stop(); else poke(); };
  const onLost = (e) => { e.preventDefault(); st.lost = true; stop(); };
  const onRestored = () => { st.lost = false; resize(); };
  document.addEventListener('visibilitychange', onVisibility);
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);

  /* ---------- Moves ---------- */
  function driveTo(u, ms) {
    const from = st.u;
    return tween(reducedMotion ? 1 : ms, (e) => { st.u = from + (u - from) * e; });
  }
  function clearDetours() {
    off.fill(0); lift.fill(0);
    detour.write(); detourLine.write(); trail.write();
  }

  const world = {
    tier: small ? 'low' : 'high',
    mode: 'beyond',
    setScroll() {},
    setPointer(x, y) { st.tx = x == null ? 0 : x; st.ty = y == null ? 0 : y; poke(); },
    goToDistrict(i, { instant = false } = {}) {
      const area = Math.min(STATIONS.length - 1, Math.max(0, Math.trunc(i) || 0));
      if (instant && area === 0) clearDetours();
      st.area = area; st.steps = 0;
      if (instant) { st.u = STATIONS[area]; poke(); return Promise.resolve(); }
      return driveTo(STATIONS[area], 900 + Math.abs(STATIONS[area] - st.u) * 9000);
    },
    /** A safe answer: the road kind you earned opens beside the main one, and you take it. */
    takeSideStreet(kind = 'side') {
      const k = ROADS[kind] || ROADS.side;
      const from = st.u;
      const room = (STATIONS[st.area + 1] ?? 1) - 0.012;
      const to = Math.min(room, from + STEP[st.area]);
      if (to - from < 0.01) return driveTo(to, 500);
      st.steps++; st.turn *= -1;
      const a = Math.round(from * N);
      const b = Math.round(to * N);
      // On the coast the left is all sea, so ground roads turn inland and only a secret road may cross it.
      const dir = st.area === 0 && kind !== 'secret' ? 1 : st.turn;
      for (let i = a; i <= b; i++) {
        const w = Math.sin(Math.PI * ((i - a) / (b - a))) ** 2;
        off[i] = w * k.out * dir || 0;
        lift[i] = w * k.lift;
      }
      detour.write(a, b);
      detourLine.write(a, b, new THREE.Color(ROAD_COLORS[kind] || ROAD_COLORS.side));
      trail.write(a, b);
      return driveTo(to, k.ms);
    },
    crash() {
      if (reducedMotion) return Promise.resolve();
      return tween(600, (e, k) => { st.shake = k < 1 ? Math.sin(k * 42) * Math.exp(-k * 5) * 1.6 : 0; }, (t) => t);
    },
    deadEnd() { return world.crash(); },
    gridlock() {
      return Promise.all([
        tween(reducedMotion ? 1 : 900, (e) => { st.red = 0.9 * e; }, easeOut),
        reducedMotion ? null : tween(2600, (e) => { st.rise = 10 * e; }, easeOut),
      ]);
    },
    recover(ms = 700) {
      const { red, rise } = st;
      return tween(reducedMotion ? 1 : ms, (e) => { st.red = red * (1 - e); st.rise = rise * (1 - e); }, easeOut);
    },
    async escape() {
      if (st.u < STATIONS[3] - 0.001) await world.goToDistrict(3);
      await driveTo(1, 2600);
    },
    reset() {
      tweens.clear();
      clearDetours();
      Object.assign(st, { u: STATIONS[0], area: 0, steps: 0, red: 0, rise: 0, shake: 0 });
      poke();
    },
    setDim(on) { st.dimTarget = on ? 1 : 0; poke(); },
    setHeadColor(hex) { try { amber.set(hex); trail.write(0, N, amber); poke(); } catch { /* keep amber */ } },
    setPaused(on) { if (on) stop(); else poke(); },
    setColorblind(on) { redColor.set(on ? RED_CB : RED); carMat.color.copy(redColor); overlay.uniforms.uRedColor.value.copy(redColor); poke(); },
    stats: () => ({ ...stats, pixelRatio }),
    dispose() {
      st.disposed = true;
      stop();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      dot.dispose(); glow.dispose();
      renderer.dispose();
    },
  };
  resize();
  return world;
}
