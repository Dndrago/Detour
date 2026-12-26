// The shape of the world: one long route through six districts, the camera flight
// that follows it, and each district's palette. Everything here is plain data.
import * as THREE from 'three';
import './setup.js';

const v = (x, y, z) => new THREE.Vector3(x, y, z);

export const DISTRICT_IDS = ['downtown', 'backstreets', 'overpass', 'tunnels', 'pass', 'openroad'];

// Z ranges (the route runs toward -z).
export const ZONES = {
  downtown: [80, -380],
  backstreets: [-380, -700],
  overpass: [-700, -1140],
  tunnels: [-1140, -1650],
  pass: [-1650, -2110],
  openroad: [-2110, -3400],
};

// The one road everybody drives. Monotonic in z so it can be looked up by z.
export const ROUTE_POINTS = [
  v(0, 0, 120), v(0, 0, -100), v(0, 0, -250), v(0, 0, -360),
  v(8, 0, -430), v(28, 0, -500), v(40, 0, -580), v(42, 0, -650),
  v(38, 12, -720), v(28, 34, -790), v(16, 45, -860), v(6, 45, -950), v(0, 45, -1030),
  v(0, 30, -1090), v(0, 7, -1140), v(0, -7, -1195), v(0, -14, -1250),
  v(0, -14, -1330), v(4, -12, -1420), v(2, 10, -1505), v(0, 40, -1585), v(-2, 56, -1645),
  v(-20, 66, -1720), v(-30, 78, -1800), v(-12, 86, -1880), v(12, 80, -1960), v(14, 60, -2030),
  v(6, 30, -2090), v(0, 8, -2160), v(0, 0, -2240), v(0, 0, -2500), v(0, 0, -2800), v(0, 0, -3300),
];

const spline = new THREE.CatmullRomCurve3(ROUTE_POINTS, false, 'centripetal');
// Keep the road on or above the ground outside the trench, tunnel and pass.
class RouteCurve extends THREE.Curve {
  getPoint(t, out = new THREE.Vector3()) {
    spline.getPoint(t, out);
    if (out.z > -1135 || out.z < -1660) out.y = Math.max(out.y, 0);
    return out;
  }
}
export const route = new RouteCurve();
route.arcLengthDivisions = 2000;

// z -> route parameter lookup table.
const LUT_N = 3000;
const lutZ = new Float32Array(LUT_N + 1);
for (let i = 0; i <= LUT_N; i++) lutZ[i] = route.getPoint(i / LUT_N).z;

export function routeTAtZ(z) {
  if (z >= lutZ[0]) return 0;
  if (z <= lutZ[LUT_N]) return 1;
  let lo = 0, hi = LUT_N;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (lutZ[mid] > z) lo = mid; else hi = mid;
  }
  const f = (z - lutZ[lo]) / (lutZ[hi] - lutZ[lo] || 1);
  return (lo + f) / LUT_N;
}
export const routeAtZ = (z, target = new THREE.Vector3()) => route.getPoint(routeTAtZ(z), target);

// Road widths by z (main avenue is wide and jammed).
export function roadHalfWidthAtZ(z) {
  if (z > -380) return 11;
  if (z > -420) return 11 - (-380 - z) / 40 * 4;
  return 7;
}

// Tunnel extent along z.
export const TUNNEL = { z0: -1250, z1: -1645, height: 11, half: 8 };
export const TRENCH = { z0: -1135, z1: -1250, half: 9 };
export const ELEVATED = { z0: -705, z1: -1135 }; // route is above ground here

// Camera flight. Stops sit on control points so progress 0, .2, .4, .6, .8, 1 lands exactly on them.
const up = (z, h, dz = 0) => routeAtZ(z).add(v(0, h, dz));
export const CAMERA_POINTS = [
  // 0 Downtown rooftops over the jammed avenue
  [v(16, 54, 60), v(0, 4, -170)],
  [v(10, 34, -150), v(8, 5, -330)],
  [v(8, 20, -330), v(30, 9, -480)],
  // 3 Back Streets, facing the billboard
  [v(10, 14, -448), v(60, 17, -556)],
  [v(26, 30, -610), v(28, 34, -800)],
  [v(56, 72, -760), v(10, 40, -960)],
  // 6 The Overpass, high above the city
  [v(52, 98, -872), v(0, 26, -1070)],
  // the dive
  [v(22, 62, -1046), v(0, 0, -1175)],
  [v(4, 16, -1150), v(0, -12, -1232)],
  [v(0, -6, -1222), v(0, -11, -1300)],
  // 10 The Tunnels
  [up(-1300, 6), up(-1385, 4)],
  [up(-1410, 6), up(-1500, 5)],
  [up(-1530, 6), up(-1610, 5)],
  [up(-1650, 7), up(-1740, 8)],
  // 14 The Pass, above the clouds
  [v(44, 114, -1762), v(-12, 78, -1905)],
  [v(22, 74, -2000), v(0, 20, -2160)],
  [v(4, 22, -2140), v(0, 8, -2320)],
  // 17 Open Road at sunrise
  [v(0, 8, -2212), v(0, 7, -2500)],
];
export const STOP_INDEX = [0, 3, 6, 10, 14, 17];

export const cameraCurve = new THREE.CatmullRomCurve3(CAMERA_POINTS.map((p) => p[0]), false, 'centripetal');
export const lookCurve = new THREE.CatmullRomCurve3(CAMERA_POINTS.map((p) => p[1]), false, 'centripetal');

// Where the player's headlight sits at each stop (route z).
export const PLAYER_Z = [-40, -505, -935, -1335, -1835, -2300];

// Progress 0..1 -> eased position between stops. Lingers a little at each stop.
export function easeSegment(u) {
  return u - Math.sin(2 * Math.PI * u) / (2 * Math.PI) * 0.55;
}
export function segmentOf(p) {
  const x = Math.min(Math.max(p, 0), 1) * 5;
  const k = Math.min(4, Math.floor(x));
  return { k, u: x - k };
}
export function cameraParam(p) {
  const { k, u } = segmentOf(p);
  const a = STOP_INDEX[k], b = STOP_INDEX[k + 1];
  return (a + (b - a) * easeSegment(u)) / (CAMERA_POINTS.length - 1);
}
// The headlight sits a set distance ahead of the camera, so it stays in view between stops too.
const STOP_LEAD = PLAYER_Z.map((z, i) => CAMERA_POINTS[STOP_INDEX[i]][0].z - z);
const _cz = new THREE.Vector3();
export function playerZ(p) {
  const { k, u } = segmentOf(p);
  const e = easeSegment(u);
  const lead = STOP_LEAD[k] + (STOP_LEAD[k + 1] - STOP_LEAD[k]) * e + Math.sin(Math.PI * e) * 70;
  return cameraCurve.getPoint(cameraParam(p), _cz).z - lead;
}

// Palettes. Raw sRGB (colour management is off in the world).
const c = (h) => new THREE.Color(h);
export const PALETTES = [
  { // downtown
    skyTop: c('#090d26'), skyMid: c('#1a1f48'), horizon: c('#2b3164'), fog: c('#1d2250'),
    fogNear: 40, fogFar: 560, ground: c('#0f111d'), light: 1.0, stars: 0.5, sun: 0, storm: 0, glow: c('#3a2a55'),
  },
  { // back streets
    skyTop: c('#0e0a22'), skyMid: c('#221a40'), horizon: c('#46305a'), fog: c('#2b2145'),
    fogNear: 20, fogFar: 380, ground: c('#13111f'), light: 1.05, stars: 0.6, sun: 0, storm: 0, glow: c('#5a3550'),
  },
  { // overpass
    skyTop: c('#071029'), skyMid: c('#142350'), horizon: c('#2c4170'), fog: c('#22305c'),
    fogNear: 90, fogFar: 980, ground: c('#0d1020'), light: 0.95, stars: 0.8, sun: 0, storm: 0, glow: c('#2a3b6a'),
  },
  { // tunnels
    skyTop: c('#080605'), skyMid: c('#140c07'), horizon: c('#241409'), fog: c('#1d1109'),
    fogNear: 6, fogFar: 175, ground: c('#0c0a08'), light: 0.8, stars: 0, sun: 0, storm: 0, glow: c('#3a1e0c'),
  },
  { // pass
    skyTop: c('#060a15'), skyMid: c('#141c2e'), horizon: c('#2d374d'), fog: c('#28324a'),
    fogNear: 110, fogFar: 860, ground: c('#0c0f17'), light: 0.9, stars: 0.15, sun: 0, storm: 1, glow: c('#36415a'),
  },
  { // open road, sunrise
    skyTop: c('#26346e'), skyMid: c('#7a5a8c'), horizon: c('#f2a46e'), fog: c('#c98a78'),
    fogNear: 160, fogFar: 1700, ground: c('#2e2232'), light: 0.6, stars: 0, sun: 1, storm: 0, glow: c('#ffc690'),
  },
];
// Escape celebration pushes the sunrise further.
export const DAWN = {
  skyTop: c('#3e62ad'), skyMid: c('#c58aa0'), horizon: c('#ffd29a'), fog: c('#eab394'),
  fogNear: 200, fogFar: 2200, ground: c('#4a3440'), light: 0.4, stars: 0, sun: 1.6, storm: 0, glow: c('#ffe0b0'),
};

const KEYS = ['skyTop', 'skyMid', 'horizon', 'fog', 'ground', 'glow'];
const NUMS = ['fogNear', 'fogFar', 'light', 'stars', 'sun', 'storm'];
export function makePalette() {
  const p = {};
  KEYS.forEach((k) => { p[k] = new THREE.Color(); });
  NUMS.forEach((k) => { p[k] = 0; });
  return p;
}
export function mixPalette(out, a, b, t) {
  KEYS.forEach((k) => out[k].copy(a[k]).lerp(b[k], t));
  NUMS.forEach((k) => { out[k] = a[k] + (b[k] - a[k]) * t; });
  return out;
}
// Palette for a (raw, unsmoothed) progress value: pure at stops, blends between.
export function paletteAt(out, p) {
  const { k, u } = segmentOf(p);
  const t = THREE.MathUtils.smoothstep(u, 0.3, 0.72);
  return mixPalette(out, PALETTES[k], PALETTES[Math.min(5, k + 1)], t);
}
