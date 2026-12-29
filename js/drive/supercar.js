// The Premium car: low, wide and wedge-shaped, with the engine behind the seats. Same parts and axes as heroCar in models.js,
// so every mode can still knock the bumper off it.
import * as THREE from 'three';
import { Kit, loft, cyl, TAIL, HEAD, BLINK, LIT } from './models.js';

const C = (hex) => new THREE.Color(hex);
const PAINT = { color: C('#ffffff'), gloss: 0.95, paint: true }, CARBON = { color: C('#0e1016'), gloss: 0.55 }, VOID = { color: C('#030408'), gloss: 0 }, GLASS = { color: C('#070a14'), gloss: 1 }, METAL = { color: C('#7d8494'), gloss: 1 };
const NEON = { color: C('#ffffff'), light: LIT, paint: 2 };
const RED = C('#ff2230'), WHITE = C('#f2f6ff'), ORANGE = C('#ff9a1f');

/** Where everything that isn't the body goes: wheels, lamps, plate and exhausts. */
export const SUPER_FIT = Object.freeze({
  wheels: [[-0.97, 0.375, 1.36, 1.07], [0.97, 0.375, 1.36, 1.07], [-0.925, 0.35, -1.4, 1], [0.925, 0.35, -1.4, 1]],
  tail: [0.7, 0.79, 2.24], head: [0.72, 0.58, -2.2], blink: [0.9, 0.79, 2.24], plate: [0, 0.6, 2.215], pipe: [0, 0.44, 2.16],
});

// One side of the body, nose to tail. Each row is a slice: z, then points from the sill up and in to the middle.
// Neighbouring points make a panel with a hard edge between it and the next, which is what gives it its creases.
const SLICES = [
  [-2.34, [0.70, 0.17], [0.74, 0.27], [0.76, 0.40], [0.62, 0.465], [0.34, 0.45], [0, 0.44]],
  [-2.18, [0.86, 0.15], [0.90, 0.28], [0.92, 0.50], [0.76, 0.565], [0.40, 0.50], [0, 0.49]],
  [-1.85, [0.93, 0.15], [0.98, 0.30], [0.99, 0.64], [0.84, 0.74], [0.46, 0.59], [0, 0.565]],
  [-1.40, [0.94, 0.15], [0.995, 0.30], [1.0, 0.70], [0.85, 0.835], [0.52, 0.68], [0, 0.655]],
  [-0.92, [0.93, 0.15], [0.975, 0.30], [0.985, 0.67], [0.84, 0.79], [0.58, 0.745], [0, 0.745]],
  [-0.20, [0.90, 0.15], [0.89, 0.30], [0.95, 0.65], [0.86, 0.775], [0.66, 0.80], [0, 0.82]],
  [0.45, [0.91, 0.15], [0.89, 0.30], [0.97, 0.68], [0.90, 0.83], [0.68, 0.84], [0, 0.86]],
  [0.92, [0.96, 0.15], [0.99, 0.30], [1.02, 0.73], [0.93, 0.92], [0.66, 0.885], [0, 0.88]],
  [1.36, [0.98, 0.16], [1.03, 0.30], [1.045, 0.76], [0.94, 0.965], [0.64, 0.91], [0, 0.90]],
  [1.85, [0.97, 0.24], [1.02, 0.36], [1.03, 0.77], [0.94, 0.965], [0.64, 0.93], [0, 0.92]],
  [2.2, [0.92, 0.36], [0.97, 0.42], [0.99, 0.80], [0.92, 0.955], [0.62, 0.95], [0, 0.945]],
];

/** The skin: smooth from nose to tail, creased across. */
function skin(kit) {
  const cat = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
  const rows = []; const at = (i) => SLICES[Math.min(SLICES.length - 1, Math.max(0, i))];
  for (let i = 0; i < SLICES.length - 1; i++) for (let k = 0; k < 6; k++) rows.push([0, 1, 2, 3, 4, 5, 6].map((j) => (j ? [0, 1].map((n) => cat(at(i - 1)[j][n], at(i)[j][n], at(i + 1)[j][n], at(i + 2)[j][n], k / 6)) : at(i)[0] + (at(i + 1)[0] - at(i)[0]) * (k / 6))));
  rows.push(SLICES.at(-1));
  for (const s of [-1, 1]) for (let j = 1; j < 6; j++) {
    const pos = [], idx = [];
    for (const r of rows) for (const t of [0, 0.5, 1]) { // a slight swell between the creases, so light rolls over each panel
      const [ax, ay] = r[j], [bx, by] = r[j + 1]; const len = Math.hypot(bx - ax, by - ay) || 1; const out = t === 0.5 ? Math.min(0.018, len * 0.05) : 0;
      pos.push(s * (ax + (bx - ax) * t + ((by - ay) / len) * out), ay + (by - ay) * t - ((bx - ax) / len) * out, r[0]);
    }
    for (let i = 0; i < rows.length - 1; i++) for (const q of [0, 1]) { const a = i * 3 + q, b = a + 1, c = a + 3, d = a + 4; if (s > 0) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); kit.add(g, j === 1 ? CARBON : PAINT);
  }
}

/** A flat plate between corners, seen from either side. */
function plate(kit, pts, mat) {
  const g = new THREE.BufferGeometry(); const idx = []; const n = pts.length;
  g.setAttribute('position', new THREE.Float32BufferAttribute([...pts, ...pts].flat(), 3));
  for (let i = 1; i < n - 1; i++) idx.push(0, i, i + 1, n, n + i + 1, n + i);
  g.setIndex(idx); kit.add(g.toNonIndexed(), mat);
}
function bar(kit, a, b, w, h, mat) {
  const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b);
  kit.add(new THREE.BoxGeometry(w, h, p.distanceTo(q)), mat, new THREE.Matrix4().lookAt(p, q, new THREE.Vector3(0, 1, 0)).setPosition(p.clone().lerp(q, 0.5)));
}

/** Big thin-spoked wheels on low tyres. */
export function superWheel() {
  const tyre = new Kit(), rim = new Kit();
  tyre.add(new THREE.TorusGeometry(0.295, 0.058, 12, 40).rotateY(Math.PI / 2).scale(2.1, 1, 1), { color: C('#0b0c10'), gloss: 0.12 });
  rim.add(cyl(0.262, 0.2, 36), { color: C('#0a0b10'), gloss: 0.5 });
  rim.add(new THREE.TorusGeometry(0.268, 0.013, 8, 44).rotateY(Math.PI / 2).scale(1.4, 1, 1), METAL, new THREE.Matrix4().makeTranslation(0.105, 0, 0)); rim.add(new THREE.TorusGeometry(0.268, 0.013, 8, 44).rotateY(Math.PI / 2).scale(1.4, 1, 1), METAL, new THREE.Matrix4().makeTranslation(-0.105, 0, 0));
  for (let i = 0; i < 10; i++) for (const s of [-1, 1]) rim.add(new THREE.BoxGeometry(0.02, 0.25, 0.026).translate(0, 0.135, 0), METAL, new THREE.Matrix4().makeRotationX((Math.floor(i / 2) / 5) * Math.PI * 2 + (i % 2 ? 0.13 : -0.13)).setPosition(s * 0.112, 0, 0));
  rim.add(cyl(0.045, 0.25, 14), METAL);
  return { tyre: tyre.build(), rim: rim.build() };
}

export function superCar() {
  const k = new Kit();
  skin(k);
  // the cabin: one dark bubble well forward, falling away over the engine
  k.add(loft([
    { z: -1.12, w: 0.6, top: 0.5, y0: 0.68, y1: 0.735, r: 0.5 },
    { z: -0.6, w: 0.71, top: 0.53, y0: 0.7, y1: 0.99, r: 0.4 },
    { z: -0.1, w: 0.75, top: 0.5, y0: 0.7, y1: 1.155, r: 0.35 },
    { z: 0.4, w: 0.74, top: 0.48, y0: 0.72, y1: 1.165, r: 0.35 },
    { z: 0.95, w: 0.64, top: 0.42, y0: 0.74, y1: 1.06, r: 0.4 },
    { z: 1.75, w: 0.5, top: 0.36, y0: 0.8, y1: 0.95, r: 0.5 },
  ], { around: 36, along: 6 }), GLASS);
  k.add(loft([
    { z: -0.22, w: 0.44, top: 0.4, y0: 1.1, y1: 1.145, r: 0.6 },
    { z: 0.05, w: 0.5, top: 0.45, y0: 1.12, y1: 1.18, r: 0.5 },
    { z: 0.45, w: 0.49, top: 0.44, y0: 1.12, y1: 1.185, r: 0.5 },
    { z: 0.74, w: 0.45, top: 0.41, y0: 1.08, y1: 1.13, r: 0.6 },
  ], { around: 24, along: 4 }), PAINT);
  for (const s of [-1, 1]) {
    bar(k, [s * 0.62, 0.76, -0.98], [s * 0.47, 1.14, -0.16], 0.05, 0.05, PAINT); // windscreen pillar
    plate(k, [[s * 0.47, 1.14, 0.55], [s * 0.6, 1.06, 0.6], [s * 0.88, 0.945, 1.75], [s * 0.74, 0.935, 1.8], [s * 0.45, 1.1, 0.78]], PAINT); // the fin from the roof to the back wing
    // the big hole behind the door that feeds the engine
    plate(k, [[s * 1.005, 0.40, 0.98], [s * 1.02, 0.70, 0.93], [s * 0.985, 0.70, 0.42], [s * 0.93, 0.46, 0.60]], VOID);
    bar(k, [s * 0.975, 0.71, 0.36], [s * 1.03, 0.73, 0.95], 0.03, 0.03, CARBON); bar(k, [s * 0.925, 0.44, 0.58], [s * 1.02, 0.38, 1.0], 0.03, 0.03, CARBON);
    k.box(0.09, 0.07, 1.9, s * 0.94, 0.17, -0.02, CARBON); k.box(0.012, 0.022, 1.84, s * 0.99, 0.185, -0.02, NEON);
    // mirrors on thin arms
    bar(k, [s * 0.72, 0.84, -0.6], [s * 1.02, 0.94, -0.52], 0.03, 0.025, CARBON); k.add(new THREE.SphereGeometry(0.11, 12, 8).scale(1.1, 0.55, 0.7), PAINT, new THREE.Matrix4().makeTranslation(s * 1.04, 0.95, -0.52));
    // front: a blade of light, and a hole under it
    bar(k, [s * 0.84, 0.66, -1.98], [s * 0.6, 0.515, -2.27], 0.05, 0.028, { color: WHITE, light: HEAD, gloss: 1 }); bar(k, [s * 0.6, 0.515, -2.27], [s * 0.72, 0.41, -2.3], 0.03, 0.03, { color: WHITE, light: HEAD, gloss: 1 });
    plate(k, [[s * 0.3, 0.2, -2.35], [s * 0.7, 0.2, -2.352], [s * 0.69, 0.36, -2.352], [s * 0.36, 0.33, -2.35]], VOID);
  }
  for (const [x, , z, big] of SUPER_FIT.wheels) k.add(cyl(0.4 * big, 0.12, 34), VOID, new THREE.Matrix4().makeTranslation(Math.sign(x) * (z > 0 ? 1.012 : 0.97), 0.36, z));
  k.box(1.9, 0.035, 0.34, 0, 0.13, -2.27, CARBON); k.box(1.5, 0.018, 0.012, 0, 0.155, -2.44, NEON); // splitter
  plate(k, [[-0.62, 0.465, -2.335], [-0.34, 0.45, -2.335], [0.34, 0.45, -2.335], [0.62, 0.465, -2.335], [0.76, 0.40, -2.335], [0.74, 0.27, -2.335], [0.7, 0.15, -2.335], [-0.7, 0.15, -2.335], [-0.74, 0.27, -2.335], [-0.76, 0.4, -2.335]], VOID);
  for (const y of [0.215, 0.27, 0.325, 0.38]) k.box(1.36, 0.012, 0.02, 0, y, -2.35, CARBON); // grille
  for (const s of [-1, 1]) plate(k, [[s * 0.5, 0.15, -2.38], [s * 0.72, 0.15, -2.36], [s * 0.77, 0.4, -2.35], [s * 0.64, 0.46, -2.35]], PAINT);
  for (const s of [-1, 1]) bar(k, [s * 0.1, 0.17, -2.37], [s * 0.36, 0.44, -2.34], 0.1, 0.03, PAINT);
  bar(k, [-0.6, 0.45, -2.35], [0.6, 0.45, -2.35], 0.05, 0.04, PAINT);
  // engine cover: slats with the dark between them
  plate(k, [[-0.42, 1.09, 0.8], [0.42, 1.09, 0.8], [0.5, 0.962, 1.86], [-0.5, 0.962, 1.86]], VOID);
  for (let i = 0; i < 6; i++) k.box(0.86 + i * 0.02, 0.02, 0.13, 0, 1.095 - i * 0.022, 0.9 + i * 0.17, CARBON, [0.12, 0, 0]);
  // the back: a dark panel right across, one thin line of light, and hooks at each end
  plate(k, [[-0.99, 0.80, 2.2], [-0.92, 0.95, 2.2], [0.92, 0.95, 2.2], [0.99, 0.80, 2.2], [0.97, 0.42, 2.2], [0.9, 0.36, 2.2], [-0.9, 0.36, 2.2], [-0.97, 0.42, 2.2]], CARBON);
  plate(k, [[-0.93, 0.745, 2.206], [0.93, 0.745, 2.206], [0.88, 0.5, 2.206], [-0.88, 0.5, 2.206]], VOID);
  const lit = { color: RED, light: TAIL, gloss: 0.8 };
  k.box(1.8, 0.03, 0.03, 0, 0.815, 2.215, lit);
  for (const s of [-1, 1]) { bar(k, [s * 0.9, 0.815, 2.215], [s * 0.74, 0.7, 2.22], 0.03, 0.035, lit); bar(k, [s * 0.74, 0.7, 2.22], [s * 0.5, 0.7, 2.22], 0.03, 0.03, lit); k.box(0.1, 0.03, 0.02, s * 0.88, 0.86, 2.21, { color: ORANGE, light: BLINK, gloss: 0.6 }); }
  // the wing
  k.add(loft([{ z: 1.86, w: 0.94, top: 0.94, y0: 1.27, y1: 1.285, r: 0.2 }, { z: 1.98, w: 0.96, top: 0.96, y0: 1.265, y1: 1.31, r: 0.2 }, { z: 2.24, w: 0.96, top: 0.96, y0: 1.315, y1: 1.335, r: 0.2 }], { around: 16, along: 4 }), CARBON);
  for (const s of [-1, 1]) { plate(k, [[s * 0.965, 1.17, 1.84], [s * 0.965, 1.33, 1.88], [s * 0.965, 1.39, 2.27], [s * 0.965, 1.24, 2.25]], PAINT); bar(k, [s * 0.52, 0.93, 1.82], [s * 0.52, 1.28, 2.04], 0.035, 0.12, CARBON); }
  k.box(1.7, 0.12, 4.1, 0, 0.2, -0.1, VOID);

  const bumper = new Kit(); // the diffuser: comes off like the other car's bumper
  bumper.add(loft([{ z: 1.9, w: 0.9, top: 0.92, y0: 0.2, y1: 0.42, r: 0.15 }, { z: 2.16, w: 0.9, top: 0.92, y0: 0.27, y1: 0.42, r: 0.15 }, { z: 2.3, w: 0.84, top: 0.86, y0: 0.33, y1: 0.4, r: 0.2 }], { around: 20, along: 3 }), CARBON);
  for (const x of [-0.6, -0.36, -0.12, 0.12, 0.36, 0.6]) bumper.box(0.022, 0.17, 0.44, x, 0.23, 2.09, CARBON, [-0.25, 0, 0]);
  const pipe = new Kit(); // two big exhausts, high in the middle
  for (const s of [-1, 1]) { pipe.add(new THREE.CylinderGeometry(0.085, 0.085, 0.2, 24, 1, true).rotateX(Math.PI / 2), METAL, new THREE.Matrix4().makeTranslation(s * 0.11, 0, 0.05)); pipe.add(new THREE.TorusGeometry(0.085, 0.012, 8, 28), METAL, new THREE.Matrix4().makeTranslation(s * 0.11, 0, 0.15)); pipe.add(new THREE.CircleGeometry(0.083, 24), VOID, new THREE.Matrix4().makeTranslation(s * 0.11, 0, 0.12)); }
  return { body: k.build(), bumper: bumper.build(), pipe: pipe.build() };
}
