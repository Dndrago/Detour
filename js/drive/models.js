// Everything solid on the close-up road, built in code: your car, the traffic, the truck, lamps, gantries.
// Units are metres. Cars point down -z and stand on y = 0.
import * as THREE from 'three';
import '../world/setup.js';

export const NONE = 0, TAIL = 1, HEAD = 2, BLINK = 3, LIT = 4;
const C = (hex) => new THREE.Color(hex);
const WHITE = C('#ffffff'), BLACK = C('#08090d'), RUBBER = C('#101116'), CHROME = C('#9aa0ad'), GLASS = C('#0c1020'), TRIM = C('#15171f');
const RED = C('#ff2230'), WARM = C('#fff0d2'), ORANGE = C('#ff9a1f');

/** Collects shapes into one mesh, so a whole car is a single draw. */
export class Kit {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = []; this.i = []; }
  /** Add a three.js geometry. `mat`: { color, light, gloss, paint: true for the car's colour, 2 for its underglow }. */
  add(geo, { color = WHITE, light = NONE, gloss = 0.2, paint = false } = {}, place = null) {
    if (place) geo.applyMatrix4(place);
    if (!geo.attributes.normal) geo.computeVertexNormals();
    const base = this.p.length / 3;
    const { position, normal } = geo.attributes;
    for (let k = 0; k < position.count; k++) {
      this.p.push(position.getX(k), position.getY(k), position.getZ(k));
      this.n.push(normal.getX(k), normal.getY(k), normal.getZ(k));
      this.c.push(color.r, color.g, color.b);
      this.m.push(light, gloss, Number(paint));
    }
    if (geo.index) for (const v of geo.index.array) this.i.push(v + base);
    else for (let k = 0; k < position.count; k++) this.i.push(base + k);
    geo.dispose();
    return this;
  }
  box(w, h, d, x, y, z, mat, turn = [0, 0, 0]) {
    return this.add(new THREE.BoxGeometry(w, h, d), mat, new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), new THREE.Vector3(1, 1, 1)));
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aMat', new THREE.Float32BufferAttribute(this.m, 3));
    g.setIndex(this.i);
    return g;
  }
}

/**
 * A smooth shell through cross-sections. Each section: { z, w, y0, y1, top, r } where w is the half width at the bottom,
 * `top` the half width at the top, and r how round the corners are (0 square, 1 soft).
 */
export function loft(sections, { around = 28, along = 5, caps = true } = {}) {
  const lerpSection = (a, b, t) => Object.fromEntries(Object.keys(a).map((k) => [k, a[k] + (b[k] - a[k]) * t]));
  const cat = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
  const rows = [];
  for (let i = 0; i < sections.length - 1; i++) {
    const s = [sections[Math.max(0, i - 1)], sections[i], sections[i + 1], sections[Math.min(sections.length - 1, i + 2)]];
    for (let k = 0; k < along; k++) {
      const t = k / along;
      rows.push(Object.fromEntries(Object.keys(s[1]).map((key) => [key, cat(s[0][key], s[1][key], s[2][key], s[3][key], t)])));
    }
  }
  rows.push(lerpSection(sections.at(-1), sections.at(-1), 0));
  const pos = [], idx = [];
  const ring = (s) => {
    const out = [];
    for (let j = 0; j < around; j++) {
      const a = (j / around) * Math.PI * 2 + Math.PI / around;
      const e = 2 / (2 + (1 - s.r) * 7); // superellipse: squarer as r falls
      const cx = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** e, cy = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** e;
      const k = (cy + 1) / 2;
      out.push([cx * (s.w + (s.top - s.w) * k), s.y0 + (s.y1 - s.y0) * k, s.z]);
    }
    return out;
  };
  const rings = rows.map(ring);
  rings.forEach((r) => r.forEach((q) => pos.push(...q)));
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < around; j++) {
    const a = i * around + j, b = i * around + ((j + 1) % around), c = a + around, d = b + around;
    idx.push(a, b, c, b, d, c);
  }
  if (caps) for (const [r, front] of [[0, true], [rings.length - 1, false]]) {
    const base = pos.length / 3; const s = rows[r];
    pos.push(0, (s.y0 + s.y1) / 2, s.z); rings[r].forEach((q) => pos.push(...q));
    for (let j = 0; j < around; j++) { const a = base + 1 + j, b = base + 1 + ((j + 1) % around); if (front) idx.push(base, b, a); else idx.push(base, a, b); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

export const cyl = (r, w, seg = 26) => new THREE.CylinderGeometry(r, r, w, seg).rotateZ(Math.PI / 2);

/** Tyre and rim apart, so a burst tyre can go and leave the rim. */
export function wheelParts() {
  const tyre = new Kit();
  tyre.add(new THREE.TorusGeometry(0.255, 0.092, 12, 30).rotateY(Math.PI / 2).scale(1.35, 1, 1), { color: RUBBER, gloss: 0.12 });
  const rim = new Kit();
  rim.add(cyl(0.215, 0.2), { color: C('#3a3e4a'), gloss: 0.8 });
  for (let i = 0; i < 5; i++) rim.add(new THREE.BoxGeometry(0.225, 0.36, 0.06), { color: CHROME, gloss: 1 }, new THREE.Matrix4().makeRotationX((i / 5) * Math.PI));
  rim.add(cyl(0.05, 0.25, 10), { color: CHROME, gloss: 1 });
  return { tyre: tyre.build(), rim: rim.build() };
}
export const WHEELS = [[-0.8, 0.34, 1.32], [0.8, 0.34, 1.32], [-0.8, 0.34, -1.34], [0.8, 0.34, -1.34]]; // rear left, rear right, front left, front right

/** Where everything that isn't the body goes on heroCar: wheels, lamps, plate and exhaust. */
export const HERO_FIT = Object.freeze({ wheels: WHEELS, tail: [0.62, 0.86, 2.1], head: [0.52, 0.62, -2.2], blink: [0.56, 0.72, 2.12], plate: [0, 0.63, 2.05], pipe: [0.48, 0.3, 1.8] });

/** Your car: a small rounded hatchback. The boot lid and bumpers are separate so they can come off. */
export function heroCar() {
  const paint = { color: WHITE, gloss: 0.62, paint: true };
  const body = new Kit();
  body.add(loft([
    { z: -2.08, w: 0.62, top: 0.56, y0: 0.36, y1: 0.62, r: 0.7 },
    { z: -1.98, w: 0.8, top: 0.72, y0: 0.27, y1: 0.76, r: 0.5 },
    { z: -1.45, w: 0.88, top: 0.8, y0: 0.24, y1: 0.89, r: 0.35 },
    { z: -0.7, w: 0.9, top: 0.84, y0: 0.24, y1: 0.98, r: 0.3 },
    { z: 0.5, w: 0.9, top: 0.84, y0: 0.24, y1: 1.02, r: 0.3 },
    { z: 1.4, w: 0.89, top: 0.82, y0: 0.26, y1: 1.05, r: 0.32 },
    { z: 1.9, w: 0.84, top: 0.77, y0: 0.32, y1: 1.02, r: 0.45 },
    { z: 2.02, w: 0.74, top: 0.68, y0: 0.42, y1: 0.95, r: 0.6 },
  ], { around: 40, along: 6 }), paint);
  // cabin: dark glass, with a painted roof and pillars laid over it
  const cabin = [
    { z: -0.98, w: 0.72, top: 0.62, y0: 0.9, y1: 0.98, r: 0.4 },
    { z: -0.35, w: 0.79, top: 0.6, y0: 0.94, y1: 1.37, r: 0.35 },
    { z: 0.2, w: 0.8, top: 0.61, y0: 0.96, y1: 1.46, r: 0.32 },
    { z: 0.95, w: 0.79, top: 0.6, y0: 0.97, y1: 1.45, r: 0.32 },
    { z: 1.45, w: 0.76, top: 0.57, y0: 0.98, y1: 1.33, r: 0.38 },
    { z: 1.86, w: 0.7, top: 0.6, y0: 0.96, y1: 1.02, r: 0.45 },
  ];
  body.add(loft(cabin, { around: 32, along: 5 }), { color: GLASS, gloss: 1 });
  body.add(loft([
    { z: -0.3, w: 0.5, top: 0.46, y0: 1.36, y1: 1.4, r: 0.6 },
    { z: 0.0, w: 0.63, top: 0.57, y0: 1.39, y1: 1.475, r: 0.5 },
    { z: 0.5, w: 0.65, top: 0.58, y0: 1.4, y1: 1.5, r: 0.5 },
    { z: 1.05, w: 0.64, top: 0.57, y0: 1.4, y1: 1.485, r: 0.5 },
    { z: 1.42, w: 0.6, top: 0.55, y0: 1.36, y1: 1.41, r: 0.6 },
  ], { around: 24, along: 4 }), paint);
  const bar = (a, b, t = 0.075) => { // a pillar between two points, both sides
    for (const s of [-1, 1]) {
      const p = new THREE.Vector3(a[0] * s, a[1], a[2]), q = new THREE.Vector3(b[0] * s, b[1], b[2]);
      const m = new THREE.Matrix4().lookAt(p, q, new THREE.Vector3(0, 1, 0)).setPosition(p.clone().lerp(q, 0.5));
      body.add(new THREE.BoxGeometry(t, t * 0.8, p.distanceTo(q)), paint, m);
    }
  };
  bar([0.69, 0.95, -0.95], [0.6, 1.42, -0.12]);
  bar([0.74, 1.0, 1.82], [0.6, 1.4, 1.28], 0.12);
  bar([0.795, 1.0, 0.42], [0.62, 1.44, 0.42], 0.06);
  // arches, sills, mirrors, aerial
  for (const [x, , z] of WHEELS) body.add(cyl(0.415, 0.12, 30), { color: BLACK, gloss: 0 }, new THREE.Matrix4().makeTranslation(Math.sign(x) * 0.845, 0.36, z));
  for (const s of [-1, 1]) {
    body.box(0.05, 0.1, 1.75, s * 0.88, 0.27, 0, { color: TRIM, gloss: 0.1 });
    body.add(new THREE.SphereGeometry(0.12, 12, 8).scale(0.9, 0.72, 0.6), paint, new THREE.Matrix4().makeTranslation(s * 0.98, 1.04, -0.55));
    body.box(0.14, 0.03, 0.05, s * 0.88, 1.0, -0.55, { color: TRIM });
  }
  body.box(0.012, 0.3, 0.012, 0.3, 1.6, 1.1, { color: BLACK }, [0.5, 0, 0]);
  // rear: a strip of light across, two lamps, the screen, a spoiler lip
  for (const s of [-1, 1]) {
    body.add(loft([{ z: 1.86, w: 0.17, top: 0.14, y0: 0.74, y1: 0.96, r: 0.5 }, { z: 2.0, w: 0.17, top: 0.14, y0: 0.75, y1: 0.95, r: 0.5 }, { z: 2.035, w: 0.14, top: 0.11, y0: 0.78, y1: 0.92, r: 0.6 }], { around: 16, along: 2 }), { color: RED, light: TAIL, gloss: 0.8 }, new THREE.Matrix4().makeTranslation(s * 0.61, 0, 0));
    body.box(0.08, 0.05, 0.03, s * 0.56, 0.71, 2.0, { color: ORANGE, light: BLINK, gloss: 0.6 });
    // headlights
    body.add(new THREE.SphereGeometry(0.15, 16, 10).scale(1, 0.8, 0.5), { color: WARM, light: HEAD, gloss: 1 }, new THREE.Matrix4().makeTranslation(s * 0.52, 0.62, -2.02));
  }
  body.box(0.62, 0.1, 0.06, 0, 0.56, -2.08, { color: TRIM, gloss: 0.4 });
  body.box(1.1, 0.12, 0.08, 0, 0.36, -2.04, { color: TRIM, gloss: 0.2 });
  body.box(0.46, 0.1, 0.02, 0, 0.43, -2.13, { color: C('#e9ecf2') });
  for (const s of [-1, 1]) body.box(0.16, 0.025, 0.025, s * 0.885, 0.84, 0.3, { color: CHROME, gloss: 1 });
  body.box(0.9, 0.04, 0.05, 0, 0.86, 2.02, { color: RED, light: TAIL, gloss: 0.8 });
  body.box(1.16, 0.035, 0.2, 0, 1.425, 1.5, { ...paint }, [-0.12, 0, 0]);
  body.box(0.3, 0.022, 0.02, 0, 1.402, 1.6, { color: RED, light: TAIL });
  // underneath, so nothing shows through when it sits up
  body.box(1.5, 0.12, 3.6, 0, 0.28, 0, { color: BLACK, gloss: 0 });

  const bumper = new Kit();
  bumper.add(loft([
    { z: 1.84, w: 0.86, top: 0.86, y0: 0.27, y1: 0.55, r: 0.4 },
    { z: 2.02, w: 0.84, top: 0.84, y0: 0.27, y1: 0.55, r: 0.45 },
    { z: 2.12, w: 0.74, top: 0.74, y0: 0.31, y1: 0.52, r: 0.6 },
  ], { around: 24, along: 3 }), { color: C('#1b1e29'), gloss: 0.35 });
  for (const s of [-1, 1]) bumper.box(0.16, 0.04, 0.03, s * 0.62, 0.42, 2.09, { color: RED, light: TAIL });
  const pipe = new Kit();
  pipe.add(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 12).rotateX(Math.PI / 2), { color: CHROME, gloss: 1 });
  return { body: body.build(), bumper: bumper.build(), pipe: pipe.build() };
}

/** Traffic: one shape for the lot, tinted per car. Kept light because there can be a hundred of them. */
export function jamCar() {
  const k = new Kit(); const paint = { color: WHITE, gloss: 0.5, paint: true };
  k.add(loft([
    { z: -2.15, w: 0.74, top: 0.66, y0: 0.32, y1: 0.68, r: 0.5 },
    { z: -1.4, w: 0.9, top: 0.82, y0: 0.26, y1: 0.86, r: 0.32 },
    { z: 1.5, w: 0.9, top: 0.84, y0: 0.26, y1: 0.98, r: 0.32 },
    { z: 2.15, w: 0.8, top: 0.74, y0: 0.34, y1: 0.92, r: 0.45 },
  ], { around: 18, along: 2 }), paint);
  k.add(loft([
    { z: -0.95, w: 0.74, top: 0.68, y0: 0.82, y1: 0.9, r: 0.4 },
    { z: -0.2, w: 0.78, top: 0.6, y0: 0.88, y1: 1.4, r: 0.35 },
    { z: 0.9, w: 0.78, top: 0.6, y0: 0.9, y1: 1.4, r: 0.35 },
    { z: 1.7, w: 0.7, top: 0.62, y0: 0.9, y1: 0.98, r: 0.4 },
  ], { around: 16, along: 2 }), { color: GLASS, gloss: 0.9 });
  k.box(1.16, 0.07, 1.3, 0, 1.43, 0.35, paint);
  for (const s of [-1, 1]) {
    k.box(0.36, 0.17, 0.08, s * 0.6, 0.77, 2.1, { color: RED, light: TAIL, gloss: 0.6 });
    k.box(0.34, 0.14, 0.08, s * 0.56, 0.62, -2.12, { color: WARM, light: HEAD });
    for (const z of [-1.36, 1.36]) k.add(cyl(0.33, 0.22, 12), { color: RUBBER, gloss: 0.1 }, new THREE.Matrix4().makeTranslation(s * 0.82, 0.33, z));
  }
  k.box(0.6, 0.04, 0.03, 0, 1.32, 1.27, { color: RED, light: TAIL });
  k.box(0.52, 0.12, 0.02, 0, 0.55, 2.17, { color: C('#c9a93a'), gloss: 0.2 });
  k.box(1.6, 0.16, 0.12, 0, 0.36, 2.12, { color: TRIM });
  k.box(1.5, 0.1, 3.7, 0, 0.26, 0, { color: BLACK, gloss: 0 });
  return k.build();
}

/** A lorry seen from behind: it breaks up the rows of roofs, and its flatbed is the ramp for a secret road. */
export function lorry() {
  const k = new Kit(); const box = { color: C('#8b93a8'), gloss: 0.15 };
  k.box(2.4, 2.5, 6.2, 0, 2.05, 0, box);
  for (const y of [1.0, 1.7, 2.4, 3.1]) k.box(2.44, 0.03, 6.24, 0, y, 0, { color: C('#5d6478') });
  k.box(0.05, 2.3, 0.05, 0, 2.05, 3.12, { color: BLACK });
  k.box(2.3, 0.2, 0.12, 0, 0.66, 3.1, { color: TRIM });
  k.box(2.2, 2.0, 1.8, 0, 1.6, -4.3, { color: WHITE, gloss: 0.4, paint: true });
  for (const s of [-1, 1]) {
    k.box(0.4, 0.2, 0.08, s * 0.9, 0.68, 3.18, { color: RED, light: TAIL });
    k.box(0.12, 0.08, 0.06, s * 1.08, 3.2, 3.12, { color: RED, light: LIT });
    for (const z of [-4.2, 1.6, 2.5]) k.add(cyl(0.46, 0.3, 14), { color: RUBBER }, new THREE.Matrix4().makeTranslation(s * 1.02, 0.46, z));
  }
  return k.build();
}

/** The truck that's after you, seen from the front. It points down -z like everything else, nose at z = 0. */
export function chaser() {
  const k = new Kit(); const body = { color: C('#6e1420'), gloss: 0.6 }, dark = { color: C('#07080c'), gloss: 0.3 }, steel = { color: C('#8d93a3'), gloss: 1 };
  // a long nose with a wall of chrome on it
  k.add(loft([{ z: 0.0, w: 0.98, top: 0.86, y0: 0.7, y1: 2.05, r: 0.25 }, { z: 0.5, w: 1.04, top: 0.93, y0: 0.62, y1: 2.16, r: 0.2 }, { z: 2.3, w: 1.12, top: 1.0, y0: 0.6, y1: 2.32, r: 0.2 }], { around: 24, along: 3 }), body);
  k.box(1.5, 1.2, 0.08, 0, 1.36, -0.03, dark); for (let i = 0; i < 9; i++) k.box(0.055, 1.12, 0.07, -0.64 + i * 0.16, 1.36, -0.09, steel); k.box(1.66, 0.1, 0.12, 0, 2.0, -0.05, steel); for (const s of [-1, 1]) k.box(0.09, 1.3, 0.12, s * 0.8, 1.38, -0.05, steel);
  // bumper like a snow plough
  k.box(2.6, 0.5, 0.3, 0, 0.58, -0.3, steel); k.box(2.66, 0.1, 0.34, 0, 0.84, -0.3, dark); for (const x of [-0.85, -0.28, 0.28, 0.85]) k.box(0.1, 0.62, 0.12, x, 0.6, -0.48, dark);
  // cab, split screen, visor, stacks
  k.box(2.42, 2.1, 2.2, 0, 2.55, 3.3, body); k.box(2.1, 0.86, 0.06, 0, 2.92, 2.18, { color: C('#0a0d16'), gloss: 1 }); k.box(0.07, 0.9, 0.1, 0, 2.92, 2.15, body); k.box(2.5, 0.1, 0.55, 0, 3.42, 1.98, dark, [0.25, 0, 0]);
  for (const s of [-1, 1]) {
    k.add(new THREE.CylinderGeometry(0.1, 0.1, 3.0, 12), steel, new THREE.Matrix4().makeTranslation(s * 1.36, 3.0, 3.2)); k.add(new THREE.CylinderGeometry(0.13, 0.1, 0.4, 12), dark, new THREE.Matrix4().makeTranslation(s * 1.36, 4.5, 3.2));
    k.box(0.5, 0.95, 1.5, s * 1.12, 0.85, 1.0, body); k.add(cyl(0.52, 0.34, 18), { color: RUBBER }, new THREE.Matrix4().makeTranslation(s * 1.05, 0.52, 1.1)); k.box(0.1, 0.5, 0.18, s * 1.62, 2.8, 2.2, dark); k.box(0.36, 0.05, 0.05, s * 1.42, 2.95, 2.25, dark);
    // round lamps in chrome bowls, with a smaller one under each
    k.add(new THREE.CylinderGeometry(0.29, 0.24, 0.2, 22).rotateX(Math.PI / 2), steel, new THREE.Matrix4().makeTranslation(s * 1.02, 1.32, -0.1)); k.add(new THREE.SphereGeometry(0.24, 18, 12).scale(1, 1, 0.45), { color: WARM, light: HEAD, gloss: 1 }, new THREE.Matrix4().makeTranslation(s * 1.02, 1.32, -0.2));
    k.add(new THREE.SphereGeometry(0.12, 12, 8).scale(1, 1, 0.4), { color: C('#ff3a20'), light: TAIL, gloss: 1 }, new THREE.Matrix4().makeTranslation(s * 1.05, 0.95, -0.22));
  }
  for (const x of [-0.92, -0.46, 0, 0.46, 0.92]) k.box(0.16, 0.09, 0.1, x, 4.78, 2.25, { color: ORANGE, light: TAIL });
  k.box(3.34, 1.08, 0.2, 0, 4.12, 2.24, dark); k.box(2.6, 3.7, 10, 0, 2.6, 9.6, { color: C('#14161f'), gloss: 0.2 }); k.box(2.4, 0.5, 14, 0, 0.7, 7, dark);
  return k.build();
}

/** A stretch of the bridge's edge, repeated: parapet, handrail and a thin line of light. */
export function parapet(len) {
  const k = new Kit(); const stone = { color: C('#3b4056'), gloss: 0.08 };
  for (const s of [-1, 1]) {
    k.box(0.34, 0.86, len, s * 8.55, 0.35, 0, stone);
    k.box(0.1, 0.06, len, s * 8.55, 1.12, 0, { color: C('#6a7189'), gloss: 0.5 });
    k.box(0.02, 0.045, len, s * 8.37, 0.6, 0, { color: C('#ffb347'), light: LIT });
    for (let z = -len / 2 + 1.5; z < len / 2; z += 3) k.box(0.07, 0.34, 0.07, s * 8.55, 0.95, z, stone);
    k.box(0.5, 1.4, len, s * 8.75, -0.75, 0, { color: C('#262a3c'), gloss: 0 });
  }
  return k.build();
}

/** A pair of street lamps. */
export function lampPair() {
  const k = new Kit(); const steel = { color: C('#4b5168'), gloss: 0.4 };
  for (const s of [-1, 1]) {
    k.box(0.14, 8.1, 0.14, s * 8.8, 4.1, 0, steel);
    k.box(1.7, 0.09, 0.1, s * 8.0, 8.25, 0, steel, [0, 0, s * -0.1]);
    k.box(0.75, 0.08, 0.26, s * 7.2, 8.24, 0, { color: C('#fff0cf'), light: LIT });
  }
  return k.build();
}

/** The frame an overhead sign hangs from. */
export function gantryFrame(half = 9.1, top = 9.4) {
  const k = new Kit(); const steel = { color: C('#646c86'), gloss: 0.4 };
  for (const s of [-1, 1]) {
    k.box(0.34, top, 0.34, s * half, top / 2, 0, steel);
    k.box(0.7, 0.5, 0.7, s * half, 0.2, 0, { color: C('#3b4056') });
  }
  for (const [y, z] of [[top, -0.35], [top, 0.35], [top - 1.1, -0.35], [top - 1.1, 0.35]]) k.box(half * 2, 0.13, 0.13, 0, y, z - 0.6, steel);
  const n = 14;
  for (let i = 0; i < n; i++) k.box(0.08, 1.45, 0.08, -half + ((i + 0.5) * half * 2) / n, top - 0.55, -0.6, steel, [0, 0, i % 2 ? 0.7 : -0.7]);
  return k.build();
}

/** Orange and white cone. */
export function cone() {
  const k = new Kit();
  k.add(new THREE.CylinderGeometry(0.035, 0.17, 0.62, 14), { color: C('#ff5a1f'), gloss: 0.2 }, new THREE.Matrix4().makeTranslation(0, 0.34, 0));
  k.add(new THREE.CylinderGeometry(0.088, 0.122, 0.16, 14), { color: C('#f4f4f4') }, new THREE.Matrix4().makeTranslation(0, 0.38, 0));
  k.box(0.42, 0.05, 0.42, 0, 0.03, 0, { color: C('#c43f12') });
  return k.build();
}

export const cube = () => new Kit().box(1, 1, 1, 0, 0, 0, { color: WHITE, gloss: 0.3, paint: true }).build();
export const litCube = () => new Kit().box(1, 1, 1, 0, 0, 0, { color: WHITE, light: LIT, gloss: 0.3, paint: true }).build();
