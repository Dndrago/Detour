// Traffic: tail lights and headlights as THREE.Points. Each stream group bakes its
// CatmullRom curves into one float texture; the vertex shader moves every light along
// its curve from a time uniform, and pushes lights sideways around the pointer.
import * as THREE from 'three';
import './setup.js';
import { FOG_PARS_V, FOG_V, FOG_PARS_F, HASH } from './glsl.js';
import { createRng } from './rng.js';

const SAMPLES = 256;

const POINT_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c) * 2.0;
    if (d > 1.0) discard;
    float core = 1.0 - smoothstep(0.12, 0.3, d);
    float halo = exp(-d * d * 5.0) * 0.55;
    vec3 col = vColor * (core + halo) + vec3(1.0) * core * 0.35;
    gl_FragColor = vec4(col * vAlpha, 1.0);
  }`;

function curveTexture(curves) {
  const data = new Float32Array(SAMPLES * curves.length * 4);
  const p = new THREE.Vector3();
  curves.forEach((c, row) => {
    for (let i = 0; i < SAMPLES; i++) {
      c.getPointAt(i / (SAMPLES - 1), p);
      const k = (row * SAMPLES + i) * 4;
      data[k] = p.x; data[k + 1] = p.y; data[k + 2] = p.z; data[k + 3] = 1;
    }
  });
  const tex = new THREE.DataTexture(data, SAMPLES, curves.length, THREE.RGBAFormat, THREE.FloatType);
  tex.magFilter = tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * streams: [{ curve, lanes: [{ offset, speed (units/s, negative = against the curve), kind, cars, pair, jitter }] }]
 * kind: 0 tail light (red), 1 headlight (white), 2 train (pale cyan)
 */
export function makeStreamGroup(streams, shared, { seed = 7, jam = 0, mirror = false } = {}) {
  const rng = createRng(seed);
  const curves = streams.map((s) => s.curve);
  const tex = curveTexture(curves);
  const cars = [];
  streams.forEach((s, row) => {
    const len = s.curve.getLength();
    for (const lane of s.lanes) {
      const n = lane.cars;
      for (let i = 0; i < n; i++) {
        const t0 = ((i + (lane.jitter ?? 0.35) * (rng.next() - 0.5)) / n) * (lane.span ?? 1);
        cars.push({ row, t0, speed: lane.speed / len, offset: lane.offset, kind: lane.kind, pair: lane.pair ?? 0.7, seed: rng.next(), size: lane.size ?? 1, train: lane.train ? 1 : 0 });
      }
    }
  });
  // Shuffle so any prefix (drawRange) is an even sample of the whole group.
  for (let i = cars.length - 1; i > 0; i--) {
    const j = Math.floor(rng.next() * (i + 1));
    [cars[i], cars[j]] = [cars[j], cars[i]];
  }
  const pts = [];
  for (const c of cars) {
    if (c.pair > 0) { pts.push({ ...c, lat: -c.pair / 2 }); pts.push({ ...c, lat: c.pair / 2 }); } else pts.push({ ...c, lat: 0 });
  }
  const n = pts.length;
  const pos = new Float32Array(n * 3); // unused by the shader, needed by three
  const a1 = new Float32Array(n * 4); // row, t0, speed, offset+lat
  const a2 = new Float32Array(n * 4); // kind, seed, size, train
  pts.forEach((p, i) => {
    a1.set([p.row, p.t0, p.speed, p.offset + p.lat], i * 4);
    a2.set([p.kind, p.seed, p.size, p.train], i * 4);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aA', new THREE.BufferAttribute(a1, 4));
  g.setAttribute('aB', new THREE.BufferAttribute(a2, 4));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);

  const make = (isMirror) => new THREE.ShaderMaterial({
    uniforms: { ...shared, uCurves: { value: tex }, uJam: { value: jam }, uMirror: { value: isMirror ? 1 : 0 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec4 aA;
      attribute vec4 aB;
      uniform sampler2D uCurves;
      uniform float uTime;
      uniform float uJam;
      uniform float uMirror;
      uniform vec3 uPointer;
      uniform float uPointerOn;
      uniform float uPointSize;
      uniform float uPixelScale;
      uniform vec3 uRed;
      uniform vec3 uWhite;
      uniform float uDimLights;
      uniform vec3 uFlood;   // xyz = player position
      uniform float uFloodOn;
      varying vec3 vColor;
      varying float vAlpha;
      ${FOG_PARS_V}
      vec3 curveAt(float row, float t) {
        float x = clamp(t, 0.0, 1.0) * ${(SAMPLES - 1).toFixed(1)};
        float i0 = floor(x);
        float f = x - i0;
        vec3 a = texelFetch(uCurves, ivec2(int(i0), int(row)), 0).xyz;
        vec3 b = texelFetch(uCurves, ivec2(int(min(i0 + 1.0, ${(SAMPLES - 1).toFixed(1)})), int(row)), 0).xyz;
        return mix(a, b, f);
      }
      void main() {
        float row = aA.x;
        float sp = aA.z;
        float seed = aB.y;
        // Stop-and-go waves when jammed.
        float tm = uTime + uJam * (1.6 * sin(uTime * 0.45 + seed * 0.8 + aA.y * 30.0));
        float t = fract(aA.y + tm * sp);
        vec3 p = curveAt(row, t);
        vec3 q = curveAt(row, t + 0.004);
        vec3 tg = normalize(q - p + vec3(0.0, 0.0, 1e-5));
        vec3 side = normalize(vec3(-tg.z, 0.0, tg.x));
        vec3 pos = p + side * aA.w + vec3(0.0, 0.85 + aB.w * 0.9, 0.0);
        // Swerve around the pointer.
        vec2 d = pos.xz - uPointer.xz;
        float dist = length(d);
        float R = 13.0;
        float k = uPointerOn * (1.0 - smoothstep(0.0, R, dist)) * (1.0 - smoothstep(6.0, 20.0, abs(pos.y - uPointer.y)));
        k = k * k * (3.0 - 2.0 * k);
        float sgn = dot(d, side.xz) >= 0.0 ? 1.0 : -1.0;
        pos += side * sgn * k * 6.5;
        // Flood towards the player when gridlocked.
        vec3 toP = uFlood - pos;
        float fd = length(toP.xz);
        float pull = uFloodOn * (1.0 - smoothstep(10.0, 90.0, fd));
        pos.xz += toP.xz * pull * 0.45;
        if (uMirror > 0.5) {
          // Wet road: the reflection sits on the asphalt where the mirrored ray meets it.
          float H = max(cameraPosition.y, 0.5);
          float k2 = H / (H + pos.y);
          pos.xz = cameraPosition.xz + (pos.xz - cameraPosition.xz) * k2;
          pos.y = 0.2;
        }
        vec4 mvPosition = viewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float size = uPointSize * aB.z * (aB.x > 1.5 ? 0.8 : 1.0) * (uMirror > 0.5 ? 1.9 : 1.0);
        float px = size * uPixelScale / max(1.0, -mvPosition.z);
        gl_PointSize = clamp(px, 1.6, 48.0);
        vColor = aB.x < 0.5 ? uRed : (aB.x < 1.5 ? uWhite : vec3(0.55, 0.85, 1.0));
        ${FOG_V}
        float fog = smoothstep(uFogNear, uFogFar * 1.1, vFogDepth);
        float ends = smoothstep(0.0, 0.03, t) * (1.0 - smoothstep(0.97, 1.0, t));
        vAlpha = (1.0 - fog) * ends * min(1.0, px / 1.6) * uDimLights * (uMirror > 0.5 ? 0.28 : 1.0);
        vAlpha *= aB.x < 0.5 ? 1.0 + uFloodOn * 0.6 : 1.0 - uFloodOn * 0.5;
      }`,
    fragmentShader: POINT_FRAG,
  });
  const points = new THREE.Points(g, make(false));
  points.frustumCulled = false;
  points.renderOrder = 5;
  const out = { points, mirror: null, count: n, textures: [tex] };
  if (mirror) {
    out.mirror = new THREE.Points(g, make(true));
    out.mirror.frustumCulled = false;
    out.mirror.renderOrder = 4;
  }
  out.setFraction = (f) => {
    const c = Math.max(2, Math.floor(n * f / 2) * 2);
    g.setDrawRange(0, c);
  };
  return out;
}

// Static lights: lamps, string lights, crane beacons, tunnel fixtures.
export function makeStaticLights(list, shared) {
  const n = list.length;
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const info = new Float32Array(n * 3);
  list.forEach((l, i) => {
    pos.set([l.p.x, l.p.y, l.p.z], i * 3);
    col.set([l.color.r, l.color.g, l.color.b], i * 3);
    info.set([l.size, l.mode, l.seed], i * 3);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aInfo', new THREE.BufferAttribute(info, 3));
  g.computeBoundingSphere();
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...shared },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute vec3 aInfo;
      uniform float uTime;
      uniform float uPointSize;
      uniform float uPixelScale;
      uniform float uDimLights;
      varying vec3 vColor;
      varying float vAlpha;
      ${FOG_PARS_V}
      ${HASH}
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float px = uPointSize * aInfo.x * uPixelScale / max(1.0, -mvPosition.z);
        gl_PointSize = clamp(px, 1.4, 40.0);
        float m = aInfo.y;
        float s = aInfo.z;
        float k = 1.0;
        if (m > 0.5 && m < 1.5) k = 0.75 + 0.25 * sin(uTime * (1.2 + s * 1.5) + s * 40.0);
        if (m > 1.5 && m < 2.5) {
          float r = hash11(floor(-position.z / 12.0 + 0.5) + 3.7);
          if (r >= 0.8) {
            float tt = uTime * (7.0 + r * 9.0) + floor(-position.z / 12.0 + 0.5) * 13.0;
            k = mix(0.25, 1.0, step(0.35, fract(sin(floor(tt)) * 9182.31)));
          }
        }
        if (m > 2.5) k = 0.15 + 0.85 * step(0.82, fract(uTime * 0.5 + s));
        vColor = aColor;
        ${FOG_V}
        float fog = smoothstep(uFogNear, uFogFar * 1.1, vFogDepth);
        vAlpha = k * (1.0 - fog) * min(1.0, px / 1.4) * uDimLights;
      }`,
    fragmentShader: POINT_FRAG,
  });
  const points = new THREE.Points(g, mat);
  points.frustumCulled = false;
  points.renderOrder = 5;
  return points;
}
