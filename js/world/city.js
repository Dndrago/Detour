// The city: buildings, ground, roads, props, mountains, tunnel, clouds, billboard.
// Everything is generated from a seeded RNG, unlit, and merged into a handful of draw calls.
import * as THREE from 'three';
import './setup.js';
import { createRng } from './rng.js';
import { FOG_PARS_V, FOG_V, FOG_PARS_F, HASH, TUNNEL_LIGHT } from './glsl.js';
import {
  route, routeAtZ, routeTAtZ, roadHalfWidthAtZ, ZONES, TUNNEL, TRENCH, ELEVATED, CAMERA_POINTS,
} from './layout.js';

const tmpV = new THREE.Vector3();
const tmpV2 = new THREE.Vector3();

// ---------- merged vertex-coloured geometry (props, mountains) ----------
class Builder {
  constructor() { this.pos = []; this.col = []; }
  tri(a, b, c, color, shadeByNormal = true) {
    let k = 1;
    if (shadeByNormal) {
      const n = tmpV.subVectors(b, a).cross(tmpV2.subVectors(c, a)).normalize();
      k = 0.55 + 0.45 * Math.max(0, n.dot(LIGHT_DIR)) + 0.12 * n.y;
    }
    for (const p of [a, b, c]) {
      this.pos.push(p.x, p.y, p.z);
      this.col.push(color.r * k, color.g * k, color.b * k);
    }
  }
  quad(a, b, c, d, color, shade = true) { this.tri(a, b, c, color, shade); this.tri(a, c, d, color, shade); }
  box(cx, cy, cz, sx, sy, sz, color, rotY = 0) {
    const hx = sx / 2, hz = sz / 2;
    const cs = Math.cos(rotY), sn = Math.sin(rotY);
    const P = (x, y, z) => new THREE.Vector3(cx + x * cs + z * sn, cy + y, cz - x * sn + z * cs);
    const y0 = -sy / 2, y1 = sy / 2;
    const v = [P(-hx, y0, -hz), P(hx, y0, -hz), P(hx, y0, hz), P(-hx, y0, hz),
      P(-hx, y1, -hz), P(hx, y1, -hz), P(hx, y1, hz), P(-hx, y1, hz)];
    this.quad(v[4], v[7], v[6], v[5], color); // top
    this.quad(v[3], v[2], v[6], v[7], color); // +z
    this.quad(v[1], v[0], v[4], v[5], color); // -z
    this.quad(v[2], v[1], v[5], v[6], color); // +x
    this.quad(v[0], v[3], v[7], v[4], color); // -x
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.computeBoundingSphere();
    return g;
  }
}
const LIGHT_DIR = new THREE.Vector3(0.45, 0.75, 0.35).normalize();

// ---------- window texture: one texel per window ----------
function makeWindowTexture(rng) {
  const N = 64;
  const data = new Uint8Array(N * N * 4);
  for (let y = 0; y < N; y++) {
    const rowBias = rng.next();
    const rowWarm = rng.next();
    for (let x = 0; x < N; x++) {
      const i = (y * N + x) * 4;
      data[i] = Math.floor((rng.next() * 0.6 + rowBias * 0.4) * 255);   // lit threshold
      data[i + 1] = Math.floor(rng.next() * 255);                          // brightness
      data[i + 2] = Math.floor((rng.next() < 0.25 ? 0 : (rowWarm < 0.3 ? 0.4 : 1)) * 255); // warmth
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

// ---------- mountains ----------
export const MOUNTAINS = [];
function addMountain(list, x, z, R, H, base = -24) { list.push({ x, z, R, H, base }); }
function mountainHeight(m, x, z) {
  const d = Math.hypot(x - m.x, z - m.z);
  if (d >= m.R) return -Infinity;
  return m.base + m.H * (1 - d / m.R);
}
function planMountains(rng) {
  const list = [];
  // The mountain the tunnel climbs through. Exit sits on its far slope.
  addMountain(list, 0, -1535, 174, 174, -0.5);
  // Route samples used to keep peaks off the road and out of the tunnel.
  const roadSamples = [];
  for (let z = -1200; z > -2300; z -= 6) {
    const p = routeAtZ(z);
    roadSamples.push({ x: p.x, y: p.y, z, tunnel: z <= TUNNEL.z0 && z >= TUNNEL.z1 });
  }
  const ok = (m) => {
    for (const s of roadSamples) {
      const h = mountainHeight(m, s.x, s.z);
      if (h === -Infinity) continue;
      if (s.tunnel) { if (h > s.y - 3 && h < s.y + TUNNEL.height + 4) return false; } else if (h > s.y - 5) return false;
    }
    for (const o of list) if (Math.hypot(o.x - m.x, o.z - m.z) < (o.R + m.R) * 0.45) return false;
    return true;
  };
  // Peaks flanking the pass.
  let tries = 0;
  while (list.length < 26 && tries++ < 900) {
    const z = rng.range(-1480, -2160);
    const side = rng.chance(0.5) ? -1 : 1;
    const x = side * rng.range(70, 520);
    const R = rng.range(90, 230);
    const H = R * rng.range(0.75, 1.35);
    const m = { x, z, R, H, base: -30 };
    if (ok(m)) list.push(m);
  }
  // Distant ranges for every horizon.
  for (let i = 0; i < 34; i++) {
    const z = rng.range(400, -3600);
    const side = rng.chance(0.5) ? -1 : 1;
    const x = side * rng.range(900, 1500);
    const R = rng.range(220, 420);
    list.push({ x, z, R, H: R * rng.range(0.5, 0.9), base: -40 });
  }
  // Far hills ahead of the open road (low, wide).
  for (let i = 0; i < 10; i++) {
    const x = rng.range(-1400, 1400);
    if (Math.abs(x) < 160) continue;
    list.push({ x, z: rng.range(-3000, -3500), R: rng.range(200, 380), H: rng.range(50, 120), base: -10 });
  }
  return list;
}
function buildMountain(b, m, rng) {
  const N = 9;
  const rock = new THREE.Color('#121625');
  const rockHi = new THREE.Color('#1a2032');
  const snow = new THREE.Color('#3b4560');
  const a0 = rng.next() * Math.PI * 2;
  const apex = new THREE.Vector3(m.x + rng.range(-0.12, 0.12) * m.R, m.base + m.H, m.z + rng.range(-0.12, 0.12) * m.R);
  const levels = [0, 0.36, 0.7];
  const radii = [1, 0.62, 0.3];
  const rings = levels.map((lv, li) => {
    const ring = [];
    const cx = m.x + (apex.x - m.x) * lv, cz = m.z + (apex.z - m.z) * lv;
    for (let i = 0; i < N; i++) {
      const a = a0 + (i / N) * Math.PI * 2 + rng.range(-0.18, 0.18) + li * 0.3;
      const r = m.R * radii[li] * rng.range(0.78, 1.15);
      const y = m.base + m.H * (lv + (li ? rng.range(-0.07, 0.07) : 0));
      ring.push(new THREE.Vector3(cx + Math.cos(a) * r, y, cz + Math.sin(a) * r));
    }
    return ring;
  });
  const snowy = m.H > 120;
  for (let l = 0; l < rings.length - 1; l++) {
    const A = rings[l], B = rings[l + 1];
    const col = l === 0 ? rock : (snowy && l === 1 ? rockHi : rockHi);
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      b.tri(A[i], B[i], B[j], col);
      b.tri(A[i], B[j], A[j], col);
    }
  }
  const top = rings[rings.length - 1];
  for (let i = 0; i < N; i++) b.tri(top[i], apex, top[(i + 1) % N], snowy ? snow : rockHi);
}

// ---------- building lots ----------
function makeLots(rng, mountains) {
  const lots = [];
  const streets = { z: [], x: [] };
  const sightA = new THREE.Vector2(CAMERA_POINTS[3][0].x, CAMERA_POINTS[3][0].z);
  const sightB = new THREE.Vector2(BILLBOARD.x, BILLBOARD.z);
  const segDist = (px, pz) => {
    const abx = sightB.x - sightA.x, abz = sightB.y - sightA.y;
    let t = ((px - sightA.x) * abx + (pz - sightA.y) * abz) / (abx * abx + abz * abz);
    t = Math.min(1, Math.max(0, t));
    return Math.hypot(px - (sightA.x + abx * t), pz - (sightA.y + abz * t));
  };
  const clearOfRoute = (x0, x1, z0, z1, margin) => {
    for (const z of [z0, (z0 + z1) / 2, z1]) {
      const p = routeAtZ(z);
      const hw = roadHalfWidthAtZ(z) + margin;
      if (x1 > p.x - hw && x0 < p.x + hw) return false;
    }
    return true;
  };
  const inMountain = (x, z) => mountains.some((m) => mountainHeight(m, x, z) > -4);

  function grid(o) {
    for (let z = o.z0; z > o.z1; z -= o.pitchZ) {
      streets.z.push({ z, x0: o.x0, x1: o.x1, w: o.street, zone: o.zone });
      const bz0 = z - o.street / 2, bz1 = z - o.pitchZ + o.street / 2;
      for (let x = o.x0; x < o.x1; x += o.pitchX) {
        const bx0 = x + o.street / 2, bx1 = x + o.pitchX - o.street / 2;
        const nx = rng.int(1, o.lotsX), nz = rng.int(1, o.lotsZ);
        for (let i = 0; i < nx; i++) {
          for (let j = 0; j < nz; j++) {
            if (!rng.chance(o.density)) continue;
            const lx0 = bx0 + (bx1 - bx0) * i / nx + 0.6, lx1 = bx0 + (bx1 - bx0) * (i + 1) / nx - 0.6;
            const lz0 = bz0 - (bz0 - bz1) * j / nz - 0.6, lz1 = bz0 - (bz0 - bz1) * (j + 1) / nz + 0.6;
            const w = (lx1 - lx0) * rng.range(0.78, 1), d = (lz0 - lz1) * rng.range(0.78, 1);
            const cx = (lx0 + lx1) / 2, cz = (lz0 + lz1) / 2;
            if (w < 3 || d < 3) continue;
            if (!clearOfRoute(cx - w / 2, cx + w / 2, cz + d / 2, cz - d / 2, o.margin)) continue;
            if (inMountain(cx, cz)) continue;
            if (o.keep && !o.keep(cx, cz)) continue;
            let h = o.height(cx, cz);
            if (segDist(cx, cz) < Math.max(w, d) / 2 + 6) h = Math.min(h, 3.5);
            lots.push({ x: cx, z: cz, w, d, h, zone: o.zone, lit: o.lit(), tint: o.tint() });
          }
        }
      }
    }
  }
  const tintFrom = (a, b) => () => new THREE.Color(a).lerp(new THREE.Color(b), rng.next());

  // Downtown: dense towers lining the avenue. Rooftop level near the start.
  grid({
    zone: 'downtown', z0: 60, z1: -385, x0: -300, x1: 300, pitchZ: 46, pitchX: 40, street: 10,
    lotsX: 2, lotsZ: 2, density: 0.93, margin: 4,
    height: (x, z) => {
      const near = 1 - THREE.MathUtils.smoothstep(Math.abs(x), 30, 260) * 0.7;
      let h = 26 + Math.pow(rng.next(), 1.5) * 120 * near;
      if (z > -12 && Math.abs(x) < 70) h = Math.min(h, 46);
      return h;
    },
    lit: () => rng.range(0.32, 0.6), tint: tintFrom('#141833', '#20264d'),
  });
  // Back streets: low and close.
  grid({
    zone: 'backstreets', z0: -392, z1: -705, x0: -190, x1: 260, pitchZ: 30, pitchX: 26, street: 6,
    lotsX: 3, lotsZ: 2, density: 0.9, margin: 2.5,
    height: () => 6 + Math.pow(rng.next(), 1.3) * 13,
    keep: (x, z) => Math.hypot(x - BILLBOARD.x, z - BILLBOARD.z) > 18,
    lit: () => rng.range(0.18, 0.42), tint: tintFrom('#1f1728', '#2b2036'),
  });
  // Below the overpass: mid-rise sprawl.
  grid({
    zone: 'overpass', z0: -712, z1: -1125, x0: -420, x1: 440, pitchZ: 44, pitchX: 40, street: 9,
    lotsX: 2, lotsZ: 2, density: 0.8, margin: 6,
    height: (x, z) => {
      const p = routeAtZ(z);
      const dx = Math.abs(x - p.x);
      const h = 8 + Math.pow(rng.next(), 1.6) * 40;
      return dx < 60 ? Math.min(h, p.y - 12 > 6 ? p.y - 12 : h) : h;
    },
    keep: (x, z) => Math.abs(z + 985) > 14, // train line
    lit: () => rng.range(0.18, 0.4), tint: tintFrom('#141a33', '#1d2446'),
  });
  // Edge of town above the tunnels: warehouses, thinning out.
  grid({
    zone: 'tunnels', z0: -1132, z1: -1420, x0: -380, x1: 380, pitchZ: 50, pitchX: 46, street: 10,
    lotsX: 2, lotsZ: 1, density: 0.55, margin: 14,
    height: () => 4 + rng.next() * 8,
    lit: () => rng.range(0.02, 0.12), tint: tintFrom('#1b1c2c', '#262536'),
  });
  // Far skyline silhouettes on both sides.
  for (const side of [-1, 1]) {
    grid({
      zone: 'far', z0: 100, z1: -1150, x0: side < 0 ? -760 : 300, x1: side < 0 ? -300 : 760,
      pitchZ: 60, pitchX: 60, street: 14, lotsX: 1, lotsZ: 1, density: 0.6, margin: 0,
      height: () => 20 + Math.pow(rng.next(), 2) * 90,
      lit: () => rng.range(0.25, 0.45), tint: tintFrom('#171c3a', '#20264c'),
    });
  }
  return { lots, streets };
}

export const BILLBOARD = { x: 62, y: 17, z: -556, w: 30, h: 10.5 };

// ---------- buildings (one InstancedMesh) ----------
function makeBuildings(lots, rng, shared, windowTex) {
  const extra = [];
  // Rooftop clutter and a few antennas on tall towers.
  for (const l of lots) {
    if (l.zone === 'far') continue;
    if (rng.chance(0.45) && l.w > 7) {
      extra.push({ x: l.x + rng.range(-0.25, 0.25) * l.w, z: l.z + rng.range(-0.25, 0.25) * l.d, y: l.h,
        w: rng.range(2, 4.5), d: rng.range(2, 4.5), h: rng.range(1.5, 3.5), tint: l.tint.clone().multiplyScalar(0.8), lit: 0, roof: true });
    }
    if (l.h > 95 && rng.chance(0.5)) {
      extra.push({ x: l.x, z: l.z, y: l.h, w: 0.6, d: 0.6, h: rng.range(10, 22), tint: new THREE.Color('#2b3158'), lit: 0, antenna: true });
    }
  }
  // Cranes over the overpass district (mast + jib + counter weight).
  const cranes = [[78, -905, 92, 0.4], [-60, -1010, 80, 2.2], [120, -760, 70, 1.4]];
  const craneParts = [];
  for (const [x, z, h, rot] of cranes) craneParts.push({ x, z, h, rot });

  const all = lots.map((l) => ({ ...l, y: 0 })).concat(extra);
  const geo = new THREE.BoxGeometry(1, 1, 1);
  geo.translate(0, 0.5, 0);
  const mesh = new THREE.InstancedMesh(geo, null, all.length);
  const tint = new Float32Array(all.length * 3);
  const info = new Float32Array(all.length * 4);
  const m = new THREE.Matrix4();
  all.forEach((b, i) => {
    m.makeScale(b.w, b.h, b.d);
    m.setPosition(b.x, b.y || 0, b.z);
    mesh.setMatrixAt(i, m);
    tint[i * 3] = b.tint.r; tint[i * 3 + 1] = b.tint.g; tint[i * 3 + 2] = b.tint.b;
    info[i * 4] = b.lit;
    info[i * 4 + 1] = rng.next();
    info[i * 4 + 2] = b.lit > 0 ? 1 : 0;
    info[i * 4 + 3] = b.zone === 'backstreets' ? 1 : 0;
  });
  geo.setAttribute('aTint', new THREE.InstancedBufferAttribute(tint, 3));
  geo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(info, 4));

  mesh.material = new THREE.ShaderMaterial({
    uniforms: { ...shared, uWin: { value: windowTex } },
    vertexShader: /* glsl */ `
      attribute vec3 aTint;
      attribute vec4 aInfo;
      varying vec3 vTint;
      varying vec4 vInfo;
      varying vec2 vFace;
      varying vec3 vN;
      varying float vFaceW;
      varying float vH;
      ${FOG_PARS_V}
      void main() {
        vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vec3 lp = position * sc;
        bool xFace = abs(normal.x) > 0.5;
        float faceW = xFace ? sc.z : sc.x;
        float along = (xFace ? lp.z : lp.x) + faceW * 0.5;
        vFace = vec2(along, lp.y);
        vFaceW = faceW;
        vH = sc.y;
        vN = normal;
        vTint = aTint;
        vInfo = aInfo;
        vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${FOG_V}
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uWin;
      uniform float uLight;
      uniform vec3 uGlow;
      varying vec3 vTint;
      varying vec4 vInfo;
      varying vec2 vFace;
      varying vec3 vN;
      varying float vFaceW;
      varying float vH;
      ${FOG_PARS_F}
      float hash(float n) { return fract(sin(n * 91.7) * 43758.5); }
      void main() {
        float side = 1.0 - step(0.5, abs(vN.y));
        float shade = vN.y > 0.5 ? 0.62 : (abs(vN.x) > 0.5 ? (vN.x > 0.0 ? 0.92 : 0.74) : (vN.z > 0.0 ? 1.0 : 0.82));
        vec3 col = vTint * shade;
        // Faint glow from the street on the lower floors.
        col += uGlow * exp(-vFace.y / 10.0) * 0.16 * side;
        float back = vInfo.w;
        float cw = back > 0.5 ? 3.0 : 2.4;
        float ch = back > 0.5 ? 3.6 : 3.3;
        float cols = max(1.0, floor(vFaceW / cw));
        vec2 g = vec2(vFace.x / (vFaceW / cols), (vFace.y - 1.2) / ch);
        vec2 cell = floor(g);
        vec2 f = fract(g);
        vec2 fw = fwidth(g);
        float mx = smoothstep(0.2 - fw.x, 0.2 + fw.x, f.x) * (1.0 - smoothstep(0.8 - fw.x, 0.8 + fw.x, f.x));
        float my = smoothstep(0.28 - fw.y, 0.28 + fw.y, f.y) * (1.0 - smoothstep(0.82 - fw.y, 0.82 + fw.y, f.y));
        vec2 off = vec2(vInfo.y * 61.0 + dot(vN, vec3(17.0, 0.0, 29.0)), vInfo.y * 37.0);
        vec4 tx = texture2D(uWin, (cell + floor(off) + 0.5) / 64.0);
        float lit = step(tx.r, vInfo.x);
        vec3 warm = vec3(1.0, 0.82, 0.55);
        vec3 cool = vec3(0.62, 0.74, 1.0);
        vec3 wc = mix(cool, warm, tx.b) * (0.45 + 0.55 * tx.g);
        float detail = 1.0 - smoothstep(0.22, 0.55, max(fw.x, fw.y));
        float sharp = mx * my * lit;
        float win = mix(vInfo.x * 0.42, sharp, detail);
        float band = step(1.2 + 0.28 * ch, vFace.y) * step(vFace.y, vH - 1.6) * vInfo.z * side;
        col = mix(col, col * 0.7 + wc * 0.06, band * (1.0 - lit) * detail * mx * my);
        col += wc * win * band * 0.95 * uLight;
        // Lit shop fronts on the ground floor.
        float shop = step(vFace.y, 3.0) * step(0.9, vFace.y) * vInfo.z * side * step(0.55, tx.g) * mx;
        col += warm * 0.22 * shop * uLight;
        col = mix(col, uFogColor, fogAmount());
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  mesh.frustumCulled = false;
  return { mesh, cranes: craneParts, count: all.length };
}

// ---------- roads (one merged mesh) ----------
function makeRoads(streets, shared) {
  const pos = [], uv = [], kind = [], tun = [], idx = [];
  let base = 0;
  const pushStrip = (pts, sides, hws, k, vs) => {
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], s = sides[i], hw = hws[i];
      const inT = p.z <= TUNNEL.z0 + 2 && p.z >= TUNNEL.z1 - 2 ? 1 : 0;
      pos.push(p.x - s.x * hw, p.y, p.z - s.z * hw, p.x + s.x * hw, p.y, p.z + s.z * hw);
      uv.push(-hw, vs[i], hw, vs[i]);
      kind.push(k, k); tun.push(inT, inT);
      if (i > 0) { const a = base + (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    base += pts.length * 2;
  };
  // Main route, sampled densely.
  {
    const pts = [], sides = [], hws = [], vs = [];
    const N = 900;
    let dist = 0;
    let prev = null;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const p = route.getPoint(t);
      const tg = route.getTangent(t);
      const s = new THREE.Vector3(-tg.z, 0, tg.x).normalize();
      if (prev) dist += p.distanceTo(prev);
      prev = p.clone();
      pts.push(p.clone().add(new THREE.Vector3(0, 0.12, 0)));
      sides.push(s);
      hws.push(roadHalfWidthAtZ(p.z));
      vs.push(dist);
    }
    pushStrip(pts, sides, hws, 0, vs);
  }
  // Grid streets.
  for (const s of streets.z) {
    if (s.zone === 'far' || s.zone === 'tunnels') continue;
    const y = 0.06;
    const a = new THREE.Vector3(s.x0, y, s.z), b = new THREE.Vector3(s.x1, y, s.z);
    const side = new THREE.Vector3(0, 0, 1);
    pushStrip([a, b], [side, side], [s.w / 2 - 0.5, s.w / 2 - 0.5], 1, [0, s.x1 - s.x0]);
  }
  for (const s of streets.x) {
    const y = 0.03;
    const a = new THREE.Vector3(s.x, y, s.z0), b = new THREE.Vector3(s.x, y, s.z1);
    const side = new THREE.Vector3(1, 0, 0);
    pushStrip([a, b], [side, side], [s.w / 2, s.w / 2], 1, [0, s.z0 - s.z1]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aUV', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aKind', new THREE.Float32BufferAttribute(kind, 1));
  g.setAttribute('aTunnel', new THREE.Float32BufferAttribute(tun, 1));
  g.setIndex(idx);
  g.computeBoundingSphere();
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...shared },
    vertexShader: /* glsl */ `
      attribute vec2 aUV;
      attribute float aKind;
      attribute float aTunnel;
      varying vec2 vUV;
      varying float vKind;
      varying float vTunnel;
      varying vec3 vWorld;
      ${FOG_PARS_V}
      void main() {
        vUV = aUV; vKind = aKind; vTunnel = aTunnel;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${FOG_V}
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uGlow;
      uniform float uLight;
      varying vec2 vUV;
      varying float vKind;
      varying float vTunnel;
      varying vec3 vWorld;
      ${FOG_PARS_F}
      ${HASH}
      ${TUNNEL_LIGHT}
      void main() {
        vec3 col = vec3(0.098, 0.106, 0.141);
        float u = vUV.x, v = vUV.y;
        float fu = fwidth(u);
        float detail = 1.0 - smoothstep(0.12, 0.5, fu);
        float m = 0.0;
        if (vKind < 0.5) {
          // lanes every 3.6, dashed; solid edge lines; solid centre pair
          float au = abs(u);
          float dl = abs(fract(au / 3.6 + 0.5) - 0.5) * 3.6;
          float dash = step(0.55, fract(v / 9.0));
          float lane = (1.0 - smoothstep(0.07, 0.07 + fu * 1.5, dl)) * dash * step(1.0, au);
          float centre = 1.0 - smoothstep(0.08, 0.08 + fu * 1.5, abs(au - 0.25));
          m = max(lane, centre * 0.8);
        } else {
          float centre = (1.0 - smoothstep(0.06, 0.06 + fu * 1.5, abs(u))) * step(0.5, fract(v / 6.0));
          m = centre * 0.6;
        }
        col = mix(col, vec3(0.62, 0.64, 0.7), m * detail * 0.55);
        // Wet asphalt: the sky and street glow catch at grazing angles.
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 4.0);
        col += (uGlow * 0.45 + uFogColor * 0.25) * fres * (1.0 - vTunnel);
        if (vTunnel > 0.5) col += vec3(1.0, 0.5, 0.18) * tunnelGlow(-vWorld.z) * 0.28;
        col = mix(col, uFogColor, fogAmount());
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false;
  return mesh;
}

// ---------- ground ----------
function makeGround(shared) {
  const g = new THREE.PlaneGeometry(4400, 4800, 1, 1);
  g.rotateX(-Math.PI / 2);
  g.translate(0, 0, -1500);
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...shared },
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      ${FOG_PARS_V}
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${FOG_V}
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uGround;
      uniform vec3 uGlow;
      varying vec3 vWorld;
      ${FOG_PARS_F}
      void main() {
        if (abs(vWorld.x) < ${TRENCH.half.toFixed(1)} && vWorld.z < ${TRENCH.z0.toFixed(1)} && vWorld.z > ${(TRENCH.z1 - 1).toFixed(1)}) discard;
        vec3 col = uGround;
        vec3 V = normalize(cameraPosition - vWorld);
        float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0);
        col += uGlow * fres * 0.25;
        col = mix(col, uFogColor, fogAmount());
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false;
  return mesh;
}

// ---------- props: overpass deck, pillars, trench, cranes, billboard frame, mountains ----------
function makeProps(rng, mountains, cranes) {
  const b = new Builder();
  const concrete = new THREE.Color('#2a2f45');
  const concreteDark = new THREE.Color('#1c2034');
  // Road decks: slab edges and pillars wherever the route is in the air.
  const deck = (z0, z1, groundY, minY) => {
    const N = Math.ceil(Math.abs(z1 - z0) / 1.6);
    let prevL = null, prevR = null, prevLb = null, prevRb = null;
    let lastPillar = Infinity;
    for (let i = 0; i <= N; i++) {
      const z = z0 + (z1 - z0) * (i / N);
      const t = routeTAtZ(z);
      const p = route.getPoint(t);
      const tg = route.getTangent(t);
      const s = new THREE.Vector3(-tg.z, 0, tg.x).normalize();
      const hw = roadHalfWidthAtZ(z) + 0.4;
      const L = p.clone().addScaledVector(s, -hw).add(new THREE.Vector3(0, 1.1, 0));
      const R = p.clone().addScaledVector(s, hw).add(new THREE.Vector3(0, 1.1, 0));
      const Lb = L.clone().add(new THREE.Vector3(0, -3.2, 0));
      const Rb = R.clone().add(new THREE.Vector3(0, -3.2, 0));
      if (prevL && p.y > minY) {
        b.quad(prevLb, Lb, L, prevL, concrete, false);
        b.quad(Rb, prevRb, prevR, R, concrete, false);
        b.quad(prevLb, prevRb, Rb, Lb, concreteDark, false);
      }
      prevL = L; prevR = R; prevLb = Lb; prevRb = Rb;
      if (p.y > groundY + 8 && Math.abs(lastPillar - z) > 34) {
        lastPillar = z;
        b.box(p.x, (p.y - 2 + groundY) / 2, p.z, 3.2, p.y - 2 - groundY, 3.2, concreteDark);
      }
    }
  };
  deck(ELEVATED.z0, ELEVATED.z1, 0, 0.5);
  deck(TUNNEL.z1 - 2, -2105, 18, 22);
  // Trench walls and the tunnel portal.
  const tl = TRENCH.z0 - TRENCH.z1;
  for (const sx of [-1, 1]) b.box(sx * (TRENCH.half + 0.5), -8, (TRENCH.z0 + TRENCH.z1) / 2, 1, 16.5, tl, concrete);
  b.box(0, -1.4, TRENCH.z1 - 0.6, TRENCH.half * 2 + 2, 3.2, 1.2, concrete);      // lintel
  // Cranes.
  const steel = new THREE.Color('#3a4062');
  for (const c of cranes) {
    b.box(c.x, c.h / 2, c.z, 1.8, c.h, 1.8, steel);
    const jibLen = 58, back = 16;
    const dx = Math.cos(c.rot), dz = -Math.sin(c.rot);
    b.box(c.x + dx * (jibLen / 2 - back / 2), c.h + 0.8, c.z + dz * (jibLen / 2 - back / 2), jibLen + back, 1.4, 1.4, steel, c.rot);
    b.box(c.x - dx * (back - 2), c.h - 0.6, c.z - dz * (back - 2), 4, 3, 3, concreteDark, c.rot);
    b.box(c.x, c.h + 3.5, c.z, 1.2, 5, 1.2, steel);
    c.tip = new THREE.Vector3(c.x + dx * (jibLen - back / 2), c.h + 0.2, c.z + dz * (jibLen - back / 2));
    c.top = new THREE.Vector3(c.x, c.h + 6.4, c.z);
  }
  // Billboard posts and frame.
  {
    const bb = BILLBOARD;
    const cam = CAMERA_POINTS[3][0];
    const yaw = Math.atan2(cam.x - bb.x, cam.z - bb.z);
    bb.yaw = yaw;
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    const nx = Math.sin(yaw), nz = Math.cos(yaw);
    const frame = new THREE.Color('#2c3150');
    for (const k of [-0.32, 0.32]) b.box(bb.x + rx * bb.w * k - nx * 0.6, (bb.y - bb.h / 2) / 2, bb.z + rz * bb.w * k - nz * 0.6, 1.1, bb.y - bb.h / 2, 1.1, frame, yaw);
    b.box(bb.x - nx * 0.35, bb.y, bb.z - nz * 0.35, bb.w + 1.2, bb.h + 1.2, 0.5, frame, yaw);
    b.box(bb.x + nx * 0.9, bb.y + bb.h / 2 + 0.5, bb.z + nz * 0.9, bb.w * 0.9, 0.3, 1.6, frame, yaw);
  }
  // Exit portal frame on the mountain.
  {
    const p = routeAtZ(TUNNEL.z1 + 4);
    b.box(p.x, p.y + TUNNEL.height + 1.4, p.z, TUNNEL.half * 2 + 3, 3, 3, concrete);
    for (const sx of [-1, 1]) b.box(p.x + sx * (TUNNEL.half + 0.8), p.y + 5, p.z, 1.6, TUNNEL.height + 8, 3, concrete);
  }
  for (const m of mountains) buildMountain(b, m, rng);
  const mesh = new THREE.Mesh(b.geometry(), new THREE.MeshBasicMaterial({ vertexColors: true, fog: true }));
  mesh.frustumCulled = false;
  return mesh;
}

// ---------- tunnel tube ----------
function makeTunnel(shared) {
  const prof = [[-TUNNEL.half, -0.6], [-TUNNEL.half, 7.6], [-5.8, TUNNEL.height], [5.8, TUNNEL.height], [TUNNEL.half, 7.6], [TUNNEL.half, -0.6]];
  let total = 0;
  const cum = [0];
  for (let i = 1; i < prof.length; i++) {
    total += Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]);
    cum.push(total);
  }
  const pos = [], sAttr = [], idx = [];
  const steps = 220;
  for (let i = 0; i <= steps; i++) {
    const z = TUNNEL.z0 + (TUNNEL.z1 - TUNNEL.z0) * (i / steps);
    const t = routeTAtZ(z);
    const p = route.getPoint(t);
    const tg = route.getTangent(t);
    const s = new THREE.Vector3(-tg.z, 0, tg.x).normalize();
    prof.forEach(([px, py], j) => {
      pos.push(p.x + s.x * px, p.y + py, p.z + s.z * px);
      sAttr.push(cum[j] / total);
    });
    if (i > 0) {
      const a = (i - 1) * prof.length, c = i * prof.length;
      for (let j = 0; j < prof.length - 1; j++) idx.push(a + j, c + j, a + j + 1, a + j + 1, c + j, c + j + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aS', new THREE.Float32BufferAttribute(sAttr, 1));
  g.setIndex(idx);
  g.computeBoundingSphere();
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...shared },
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute float aS;
      varying float vS;
      varying vec3 vWorld;
      ${FOG_PARS_V}
      void main() {
        vS = aS;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${FOG_V}
      }`,
    fragmentShader: /* glsl */ `
      varying float vS;
      varying vec3 vWorld;
      ${FOG_PARS_F}
      ${HASH}
      ${TUNNEL_LIGHT}
      void main() {
        float v = -vWorld.z;
        float glow = tunnelGlow(v);
        float top = exp(-pow((vS - 0.5) * 4.2, 2.0));
        vec3 orange = vec3(1.0, 0.52, 0.2);
        vec3 col = vec3(0.075, 0.066, 0.06);
        float tiles = step(abs(vS - 0.5), 0.3) > 0.5 ? 1.0 : 0.86 + 0.14 * step(0.5, fract(v / 2.4));
        col *= tiles;
        col += orange * glow * (0.16 + 0.5 * top);
        // a pale reflective strip at shoulder height
        float strip = 1.0 - smoothstep(0.004, 0.012, abs(abs(vS - 0.5) - 0.36));
        col += vec3(0.5, 0.42, 0.36) * strip * 0.25 * (0.4 + glow);
        float fd = (fract(v / 12.0 + 0.5) - 0.5) * 12.0;
        float fixture = (1.0 - smoothstep(0.7, 1.1, abs(fd))) * (1.0 - smoothstep(0.035, 0.05, abs(vS - 0.5)));
        col += vec3(1.0, 0.72, 0.42) * fixture * tunnelFlicker(tunnelFixture(v)) * 1.1;
        if (!gl_FrontFacing) col = vec3(0.07, 0.075, 0.1);
        col = mix(col, uFogColor, fogAmount());
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false;
  return mesh;
}

// ---------- cloud layer below the pass ----------
function makeClouds(shared) {
  const g = new THREE.PlaneGeometry(3600, 900, 1, 1);
  g.rotateX(-Math.PI / 2);
  g.translate(0, 26, -1790);
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...shared },
    transparent: true,
    depthWrite: true,
    vertexShader: /* glsl */ `
      varying vec3 vWorld;
      ${FOG_PARS_V}
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        ${FOG_V}
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uFlash;
      uniform vec3 uGlow;
      varying vec3 vWorld;
      ${FOG_PARS_F}
      float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(h2(i), h2(i + vec2(1, 0)), u.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), u.x), u.y);
      }
      float fbm(vec2 p) {
        float a = 0.5, s = 0.0;
        for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; }
        return s;
      }
      void main() {
        vec2 p = vWorld.xz / 140.0 + vec2(uTime * 0.012, uTime * 0.004);
        float n = fbm(p);
        float n2 = fbm(p * 2.7 - vec2(uTime * 0.01, 0.0));
        float d = smoothstep(0.25, 0.85, n * 0.7 + n2 * 0.4);
        vec3 base = uFogColor * 0.62;
        vec3 top = mix(uFogColor, uGlow, 0.5) * 1.15;
        vec3 col = mix(base, top, d);
        float fl = uFlash * smoothstep(0.35, 0.9, fbm(vWorld.xz / 400.0 + 3.0));
        col += vec3(0.55, 0.6, 0.75) * fl * (0.4 + d);
        // fade out at the edges of the layer
        float ex = 1.0 - smoothstep(1450.0, 1790.0, abs(vWorld.x));
        float ez = smoothstep(-1345.0, -1440.0, vWorld.z) * smoothstep(-2235.0, -2150.0, vWorld.z);
        float a = ex * ez * (0.82 + 0.18 * d);
        col = mix(col, uFogColor, fogAmount() * 0.85);
        gl_FragColor = vec4(col, a);
      }`,
  });
  const mesh = new THREE.Mesh(g, mat);
  mesh.renderOrder = 2;
  mesh.frustumCulled = false;
  return mesh;
}

// ---------- billboard face ----------
function makeBillboard() {
  const W = 1024, H = 360;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#2b3266');
  grad.addColorStop(1, '#1d2350');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(238,240,246,0.85)';
  ctx.lineWidth = 8;
  ctx.strokeRect(22, 22, W - 44, H - 44);
  ctx.fillStyle = '#EEF0F6';
  ctx.textBaseline = 'middle';
  ctx.font = '800 82px Overpass, "Arial Black", Arial, sans-serif';
  ctx.fillText('Say what they said.', 70, 128);
  ctx.fillStyle = 'rgba(238,240,246,0.72)';
  ctx.font = '700 58px Overpass, Arial, sans-serif';
  ctx.fillText('Not what everyone said.', 70, 236);
  const tex = new THREE.CanvasTexture(cv);
  tex.anisotropy = 4;
  const bb = BILLBOARD;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(bb.w, bb.h), new THREE.MeshBasicMaterial({ map: tex, fog: true }));
  mesh.position.set(bb.x, bb.y, bb.z);
  mesh.rotation.y = bb.yaw;
  return mesh;
}

// ---------- static lights (lamps, string lights, crane beacons, tunnel fixtures) ----------
function staticLightList(rng, cranes) {
  const L = [];
  const add = (p, color, size, mode) => L.push({ p, color, size, mode, seed: rng.next() });
  const lamp = new THREE.Color('#cfd8ff');
  const bulb = new THREE.Color('#ffe2b0');
  const beacon = new THREE.Color('#e8ecff');
  const sodium = new THREE.Color('#ff9a4a');
  // Avenue lamps.
  for (let z = 50; z > -380; z -= 26) {
    for (const s of [-1, 1]) add(new THREE.Vector3(s * 12.5, 9, z + (s > 0 ? 13 : 0)), lamp, 1.2, 0);
  }
  // String lights across the back streets.
  for (let z = -415; z > -690; z -= 15) {
    const p = routeAtZ(z);
    const tg = route.getTangent(routeTAtZ(z));
    const s = new THREE.Vector3(-tg.z, 0, tg.x).normalize();
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const k = i / n * 2 - 1;
      const sag = (1 - k * k) * 1.6;
      add(p.clone().addScaledVector(s, k * 8.5).add(new THREE.Vector3(0, 8.4 - sag, 0)), bulb, 0.75, 1);
    }
  }
  // Billboard lamps.
  {
    const bb = BILLBOARD;
    const rx = Math.cos(bb.yaw), rz = -Math.sin(bb.yaw), nx = Math.sin(bb.yaw), nz = Math.cos(bb.yaw);
    for (const k of [-0.33, 0, 0.33]) add(new THREE.Vector3(bb.x + rx * bb.w * k + nx * 1.4, bb.y + bb.h / 2 + 0.6, bb.z + rz * bb.w * k + nz * 1.4), bulb, 1.0, 0);
  }
  // Overpass deck lamps.
  for (let z = ELEVATED.z0 - 20; z > ELEVATED.z1 + 10; z -= 30) {
    const t = routeTAtZ(z);
    const p = route.getPoint(t);
    if (p.y < 6) continue;
    const tg = route.getTangent(t);
    const s = new THREE.Vector3(-tg.z, 0, tg.x).normalize();
    for (const k of [-1, 1]) add(p.clone().addScaledVector(s, k * 8).add(new THREE.Vector3(0, 7, 0)), lamp, 1.3, 0);
  }
  // Cranes.
  for (const c of cranes) { add(c.top, beacon, 1.6, 3); add(c.tip, beacon, 1.1, 3); }
  // Tunnel fixtures (same spacing as the shader's light pools).
  for (let v = Math.ceil(-TUNNEL.z0 / 12) * 12; v < -TUNNEL.z1; v += 12) {
    const p = routeAtZ(-v);
    add(p.add(new THREE.Vector3(0, TUNNEL.height - 0.5, 0)), sodium, 1.3, 2);
  }
  // Trench edge lamps leading down into the portal.
  for (let z = TRENCH.z0; z > TRENCH.z1; z -= 22) for (const s of [-1, 1]) add(new THREE.Vector3(s * (TRENCH.half + 1), 1.2, z), sodium, 0.9, 0);
  return L;
}

export function buildCity(shared) {
  const rng = createRng(20261227);
  const mountains = planMountains(rng);
  MOUNTAINS.length = 0; MOUNTAINS.push(...mountains);
  const { lots, streets } = makeLots(rng, mountains);
  // x-direction alleys are not drawn as roads, they stay as dark gaps.
  const windowTex = makeWindowTexture(rng);
  const buildings = makeBuildings(lots, rng, shared, windowTex);
  const props = makeProps(rng, mountains, buildings.cranes);
  const roads = makeRoads(streets, shared);
  const ground = makeGround(shared);
  const tunnel = makeTunnel(shared);
  const clouds = makeClouds(shared);
  const billboard = makeBillboard();
  const lights = staticLightList(rng, buildings.cranes);
  return {
    objects: [ground, roads, buildings.mesh, props, tunnel, clouds, billboard],
    lights,
    streets,
    billboard,
    textures: [windowTex, billboard.material.map],
    buildingCount: buildings.count,
  };
}
