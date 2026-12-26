// Where the traffic drives. Two stream groups: the jammed main avenue (with wet-street
// reflections) and everything else that flows.
import * as THREE from 'three';
import './setup.js';
import { route, routeTAtZ, TUNNEL } from './layout.js';

function routeSlice(z0, z1, step = 8) {
  const pts = [];
  for (let z = z0; z >= z1; z -= step) pts.push(route.getPoint(routeTAtZ(z)));
  return new THREE.CatmullRomCurve3(pts, false, 'centripetal');
}
const line = (a, b) => new THREE.LineCurve3(a, b);

export function jamStreams() {
  const avenue = routeSlice(120, -392, 8);
  const lanes = [];
  // Our direction (away from the camera): crawling red tail lights, three lanes, bumper to bumper.
  for (const off of [1.8, 5.4, 9.0]) lanes.push({ offset: off, speed: 1.4 + off * 0.05, kind: 0, cars: 84, pair: 0.72, jitter: 0.25 });
  // Oncoming: white headlights moving freely.
  for (const off of [-1.8, -5.4, -9.0]) lanes.push({ offset: off, speed: -(7 + Math.abs(off) * 0.4), kind: 1, cars: 26, pair: 0.72, jitter: 0.6 });
  return [{ curve: avenue, lanes }];
}

export function flowStreams(streets) {
  const s = [];
  const cross = streets.z.filter((st) => st.zone === 'downtown');
  cross.forEach((st, i) => {
    const y = 0.06;
    s.push({
      curve: line(new THREE.Vector3(st.x0, y, st.z), new THREE.Vector3(st.x1, y, st.z)),
      lanes: [
        { offset: 1.6, speed: 7 + (i % 3), kind: 0, cars: 10, pair: 0, size: 0.9 },
        { offset: -1.6, speed: -(8 + (i % 2)), kind: 1, cars: 8, pair: 0, size: 0.9 },
      ],
    });
  });
  streets.z.filter((st) => st.zone === 'backstreets').forEach((st, i) => {
    if (i % 2) return;
    s.push({
      curve: line(new THREE.Vector3(st.x0, 0.06, st.z), new THREE.Vector3(st.x1, 0.06, st.z)),
      lanes: [{ offset: 1.2, speed: 5, kind: 0, cars: 4, pair: 0, size: 0.8 }, { offset: -1.2, speed: -5, kind: 1, cars: 3, pair: 0, size: 0.8 }],
    });
  });
  // The route beyond downtown: lighter traffic.
  s.push({
    curve: routeSlice(-392, -1138, 8),
    lanes: [
      { offset: 1.8, speed: 11, kind: 0, cars: 20, pair: 0.72 },
      { offset: 5.2, speed: 13, kind: 0, cars: 12, pair: 0.72 },
      { offset: -1.8, speed: -12, kind: 1, cars: 12, pair: 0.72 },
      { offset: -5.2, speed: -14, kind: 1, cars: 8, pair: 0.72 },
    ],
  });
  // The city below the overpass.
  streets.z.filter((st) => st.zone === 'overpass').forEach((st, i) => {
    s.push({
      curve: line(new THREE.Vector3(st.x0, 0.06, st.z), new THREE.Vector3(st.x1, 0.06, st.z)),
      lanes: [{ offset: 1.6, speed: 9 + (i % 3), kind: 0, cars: 8, pair: 0 }, { offset: -1.6, speed: -10, kind: 1, cars: 6, pair: 0 }],
    });
  });
  // The train, far below.
  s.push({
    curve: line(new THREE.Vector3(-760, 0.2, -985), new THREE.Vector3(760, 0.2, -985)),
    lanes: [{ offset: 0, speed: 34, kind: 2, cars: 46, pair: 0, jitter: 0, span: 0.05, size: 0.8, train: true }],
  });
  // Tunnel traffic.
  s.push({
    curve: routeSlice(TUNNEL.z0 + 10, TUNNEL.z1 - 10, 6),
    lanes: [
      { offset: 1.8, speed: 14, kind: 0, cars: 16, pair: 0.72 },
      { offset: 5.2, speed: 16, kind: 0, cars: 10, pair: 0.72 },
      { offset: -1.8, speed: -16, kind: 1, cars: 10, pair: 0.72 },
      { offset: -5.2, speed: -18, kind: 1, cars: 7, pair: 0.72 },
    ],
  });
  // The pass: almost nobody makes it this far.
  s.push({
    curve: routeSlice(-1650, -2110, 8),
    lanes: [{ offset: 1.8, speed: 12, kind: 0, cars: 4, pair: 0.72 }, { offset: -1.8, speed: -14, kind: 1, cars: 3, pair: 0.72 }],
  });
  return s;
}
