// Roads that leave the bridge: ribbons of tarmac with walls, laid along a path. Take the Exit is built out of these.
import * as THREE from 'three';
import { roadMaterial, solid } from './shade.js';
import { Kit } from './models.js';

export const smooth = (t) => { const k = Math.min(1, Math.max(0, t)); return k * k * (3 - 2 * k); };
const STONE = new THREE.Color('#3b4056'), DARK = new THREE.Color('#262a3c'), RAIL = new THREE.Color('#ffb347');

/**
 * One road. `path(s)` gives { x, y, half } s metres along (z is -s). `left(s)` and `right(s)` give how far out that side's
 * wall stands, or null for no wall there. Build it once at z = 0 and slide the group to where it's needed.
 */
export function makeRoad(S, { path, length, step = 3, left = () => null, right = () => null, lanes = -1, half = 3.4, pillars = [], rail = RAIL }) {
  const group = new THREE.Group(); const n = Math.ceil(length / step); const across = 4;
  const pos = [], ax = [], idx = [];
  for (let i = 0; i <= n; i++) { const s = (i / n) * length, p = path(s); for (let c = 0; c <= across; c++) { const k = (c / across) * 2 - 1; pos.push(p.x + k * p.half, p.y, -s); ax.push(k * half); } }
  for (let i = 0; i < n; i++) for (let c = 0; c < across; c++) { const a = i * (across + 1) + c, b = a + across + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aX', new THREE.Float32BufferAttribute(ax, 1)); g.setIndex(idx);
  const deck = new THREE.Mesh(g, roadMaterial(S.U, { uLanes: { value: lanes }, uHalf: { value: half } })); deck.frustumCulled = false; deck.renderOrder = 2; group.add(deck);

  // Walls: a short profile pulled along the edge. Inside face, top, outside face, and a line of light.
  const p2 = [], nn = [], cc = [], mm = [], ii = [];
  const quad = (a, b, c, d, normal, color, light, gloss) => { const o = p2.length / 3; for (const q of [a, b, c, d]) { p2.push(...q); nn.push(...normal); cc.push(color.r, color.g, color.b); mm.push(light, gloss, 0); } ii.push(o, o + 1, o + 2, o, o + 2, o + 3); };
  for (const [side, at] of [[-1, left], [1, right]]) for (let i = 0; i < n; i++) {
    const s0 = (i / n) * length, s1 = ((i + 1) / n) * length; const w0 = at(s0), w1 = at(s1); if (w0 === null || w1 === null) continue;
    const y0 = path(s0).y, y1 = path(s1).y; const e = (w, y, s, out, up) => [w + side * out, y + up, -s];
    quad(e(w0, y0, s0, 0, 0), e(w1, y1, s1, 0, 0), e(w1, y1, s1, 0, 0.82), e(w0, y0, s0, 0, 0.82), [-side, 0, 0], STONE, 0, 0.08);
    quad(e(w0, y0, s0, 0, 0.82), e(w1, y1, s1, 0, 0.82), e(w1, y1, s1, 0.34, 0.82), e(w0, y0, s0, 0.34, 0.82), [0, 1, 0], STONE, 0, 0.1);
    quad(e(w0, y0, s0, 0.34, 0.82), e(w1, y1, s1, 0.34, 0.82), e(w1, y1, s1, 0.34, -1.3), e(w0, y0, s0, 0.34, -1.3), [side, 0, 0], DARK, 0, 0);
    quad(e(w0, y0, s0, -0.02, 0.56), e(w1, y1, s1, -0.02, 0.56), e(w1, y1, s1, -0.02, 0.61), e(w0, y0, s0, -0.02, 0.61), [-side, 0, 0], rail, 4, 0);
  }
  if (p2.length) {
    const w = new THREE.BufferGeometry();
    w.setAttribute('position', new THREE.Float32BufferAttribute(p2, 3)); w.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); w.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); w.setAttribute('aMat', new THREE.Float32BufferAttribute(mm, 3)); w.setIndex(ii);
    const m = new THREE.Mesh(w, solid(S.U)); m.material.side = THREE.DoubleSide; m.frustumCulled = false; m.renderOrder = 3; group.add(m);
  }
  if (pillars.length) {
    const k = new Kit(); for (const s of pillars) { const p = path(s); k.box(p.half * 1.5, 16, 1.4, p.x, p.y - 8.9, -s, { color: DARK, gloss: 0 }); k.box(p.half * 2, 0.8, 1.8, p.x, p.y - 0.9, -s, { color: STONE, gloss: 0 }); }
    const m = new THREE.Mesh(k.build(), solid(S.U)); m.frustumCulled = false; m.renderOrder = 3; group.add(m);
  }
  group.visible = false; S.scene.add(group);
  return { group, path, length };
}

/** Which way the road points at s: how far it turns (radians, left is positive) and how steeply it climbs. */
export function lean(path, s) { const a = path(s - 1), b = path(s + 1); return { yaw: -Math.atan2(b.x - a.x, 2), climb: Math.atan2(b.y - a.y, 2) }; }

/* ---------- the four roads ---------- */
const OUT = [-22.8, -7.6, 7.6, 22.8], FROM = [-5.4, -1.8, 1.8, 5.4];
export const FORK = 190, CREST = 100;
const hill = (s) => (s < 25 || s > 175 ? 0 : 9 * Math.sin((Math.PI * (s - 25)) / 150) ** 2);
export const branch = (i) => (s) => ({ x: FROM[i] + (OUT[i] - FROM[i]) * smooth(s / 92), y: hill(s), half: 1.8 + 1.6 * smooth(s / 55) });
/** Where the gap between road i and the next one opens: that's where the divider stands. */
export const noseAt = (i) => { const a = branch(i), b = branch(i + 1); for (let s = 0; s < 90; s++) if (b(s).x - b(s).half - (a(s).x + a(s).half) > 1.1) return s; return 90; };

export function makeFork(S) {
  const group = new THREE.Group(); const roads = [0, 1, 2, 3].map((i) => {
    const path = branch(i); const inL = i > 0 ? noseAt(i - 1) : -1, inR = i < 3 ? noseAt(i) : -1;
    return makeRoad(S, {
      path, length: FORK + 160, pillars: [60, 100, 140, 180, 220, 260, 300],
      left: (s) => (s < inL ? null : i === 0 ? Math.min(path(s).x - path(s).half, -8.38 + (path(s).x - path(s).half + 8.38) * smooth(s / 40)) : path(s).x - path(s).half),
      right: (s) => (s < inR ? null : i === 3 ? Math.max(path(s).x + path(s).half, 8.38 + (path(s).x + path(s).half - 8.38) * smooth(s / 40)) : path(s).x + path(s).half),
    });
  });
  roads.forEach((r) => { r.group.visible = true; group.add(r.group); });
  // The shoulder either side while the outer roads are still close in, and the cushions at the points of the dividers.
  const k = new Kit(); const yellow = new THREE.Color('#ffc21f'), black = new THREE.Color('#14151b');
  for (const i of [0, 1, 2]) {
    const s = noseAt(i) + 0.5; const x = (branch(i)(s).x + branch(i + 1)(s).x) / 2;
    k.box(1.25, 1.25, 1.6, x, branch(i)(s).y + 0.62, -s - 0.3, { color: yellow, gloss: 0.3 });
    for (const [y, t] of [[0.32, 0.6], [0.72, 0.6]]) for (const m of [-1, 1]) k.box(0.62, 0.17, 0.04, x + m * 0.26, branch(i)(s).y + y, -s + 0.52, { color: black }, [0, 0, m * -t]);
    k.box(1.1, 0.16, 0.12, x, branch(i)(s).y + 1.36, -s + 0.4, { color: new THREE.Color('#ffb52e'), light: 4 });
  }
  const noses = new THREE.Mesh(k.build(), S.solidMat); noses.frustumCulled = false; noses.renderOrder = 3; group.add(noses);
  const lamps = S.points(4 * 9); const warm = new THREE.Color('#ffd296'); const post = new Kit(); const steel = { color: new THREE.Color('#4b5168'), gloss: 0.4 };
  let n = 0; for (let i = 0; i < 4; i++) for (let j = 0; j < 9; j++) { const s = 34 + j * 34, p = branch(i)(s), side = i < 2 ? -1 : 1, x = p.x + side * (p.half + 0.2); post.box(0.13, 7.4, 0.13, x, p.y + 3.7, -s, steel); post.box(1.5, 0.08, 0.1, x - side * 0.7, p.y + 7.4, -s, steel); lamps.set(n++, x - side * 1.4, p.y + 7.3, -s, warm, 3, 0.8); }
  lamps.done(); const posts = new THREE.Mesh(post.build(), S.solidMat); posts.frustumCulled = false; posts.renderOrder = 3; group.add(posts, lamps.m);
  group.visible = false; S.scene.add(group);
  return { group, roads };
}

/* ---------- the way out ---------- */
/** A slip road off the left-hand side. */
export function makeSlip(S) {
  const path = (s) => ({ x: -6.5 - 34 * smooth((s - 4) / 120), y: 0.02 + 7 * smooth((s - 30) / 110), half: 1.75 + 0.9 * smooth(s / 40) });
  let away = 0; while (path(away).x + path(away).half > -8.9) away += 1;
  const r = makeRoad(S, { path, length: 230, lanes: 0, half: 2.65, pillars: [70, 110, 150, 190], left: (s) => Math.min(-8.38, path(s).x - path(s).half), right: (s) => (s < away ? null : path(s).x + path(s).half) });
  // A cushion where it parts from the main road.
  const k = new Kit(); k.box(1.1, 1.1, 1.4, -8.5, 0.55, -away + 0.2, { color: new THREE.Color('#ffc21f'), gloss: 0.3 }); const m = new THREE.Mesh(k.build(), S.solidMat); m.frustumCulled = false; m.renderOrder = 3; r.group.add(m);
  return { ...r, away };
}
