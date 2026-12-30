// The inside of your car: dashboard, wheel, pillars and bonnet, with your eyes just behind the windscreen.
// Used by the modes that happen in the driver's seat.
import * as THREE from 'three';
import { solid } from './shade.js';
import { Kit } from './models.js';

const C = (h) => new THREE.Color(h);

export function makeCockpit(S) {
  const { car, cam, shell } = S; const mat = solid(S.U); mat.uniforms.uFill.value = 0.16;
  const add = (geo, m = mat, order = 5) => { const o = new THREE.Mesh(geo, m); o.frustumCulled = false; o.renderOrder = order; inside.add(o); return o; };
  const inside = new THREE.Group(); inside.visible = false; shell.add(inside);
  const soft = { color: C('#1c2030'), gloss: 0.12 }, dark = { color: C('#0d0f18'), gloss: 0.05 }, trim = { color: C('#2b3047'), gloss: 0.35 }, amber = { color: C('#3a2203'), light: 4 };
  const k = new Kit();
  // Dashboard: a long rounded shelf, a hood over the dials, vents, and a line of light.
  k.add(new THREE.CylinderGeometry(0.2, 0.2, 1.9, 24, 1).rotateZ(Math.PI / 2).scale(1, 0.62, 1.5), soft, new THREE.Matrix4().makeTranslation(0, 0.77, -0.82));
  k.box(1.9, 0.5, 0.3, 0, 0.5, -0.62, dark); k.box(1.9, 0.012, 0.012, 0, 0.8, -0.515, amber);
  k.add(new THREE.CylinderGeometry(0.17, 0.17, 0.26, 20, 1, false, 0, Math.PI).rotateX(-Math.PI / 2).rotateZ(Math.PI / 2 * 0), soft, new THREE.Matrix4().makeTranslation(0.4, 0.84, -0.66));
  for (const x of [-0.62, -0.02]) for (let i = 0; i < 3; i++) k.box(0.2, 0.012, 0.02, x, 0.71 + i * 0.028, -0.465, trim);
  // Pillars, roof edge.
  for (const s of [-1, 1]) k.box(0.085, 0.95, 0.07, s * 0.735, 1.22, -0.62, dark, [0.72, 0, s * 0.13]);
  k.box(1.5, 0.12, 0.3, 0, 1.56, -0.22, dark);
  const shellMesh = add(k.build());
  // The bonnet, in your colour.
  const b = new Kit(); const paint = { color: C('#ffffff'), gloss: 0.7, paint: true }; b.box(1.5, 0.05, 1.05, 0, 0.86, -1.5, paint, [-0.07, 0, 0]); for (const s of [-1, 1]) b.box(0.24, 0.07, 1.0, s * 0.66, 0.875, -1.5, paint, [-0.07, 0, 0]);
  const bonnet = add(b.build(), S.parts.body.material, 4);
  // Steering wheel, on the right.
  const w = new Kit(); w.add(new THREE.TorusGeometry(0.17, 0.017, 10, 36), { color: C('#10121b'), gloss: 0.4 }); w.box(0.32, 0.035, 0.02, 0, 0, 0, trim); w.box(0.035, 0.17, 0.02, 0, -0.08, 0, trim); w.add(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 18).rotateX(Math.PI / 2), { color: C('#c98a1c'), gloss: 0.5 });
  const wheel = add(w.build(), mat, 6); wheel.position.set(0.4, 0.82, -0.45); wheel.rotation.order = 'XYZ'; wheel.rotation.x = -0.38;

  const outside = shell.children.filter((c) => c !== inside); const eye = new THREE.Vector3(), aim = new THREE.Vector3();
  const seat = { x: 0, y: 1.22, z: 0.14, lookX: 0, lookY: 1.05, lookZ: -20 }; // where your head is, and where it's turned
  const hold = { eye, aim, update() { S.root.updateMatrixWorld(true); shell.localToWorld(eye.set(seat.x, seat.y, seat.z)); shell.localToWorld(aim.set(seat.lookX, seat.lookY, seat.lookZ)); wheel.rotation.z = Math.max(-1.6, Math.min(1.6, -car.vx * 0.16)); } };
  return {
    inside, seat, wheel, add, mat, meshes: [shellMesh, bonnet],
    get on() { return inside.visible; },
    /** Get in, or get out and watch from behind. */
    enter() { inside.visible = true; for (const o of outside) o.visible = false; for (const x of S.wheels) x.hub.visible = false; cam.hold = hold; Object.assign(seat, { x: 0, y: 1.22, z: 0.14, lookX: 0, lookY: 1.05, lookZ: -20 }); S.camera.near = 0.08; },
    leave() { inside.visible = false; for (const o of outside) o.visible = true; for (const x of S.wheels) x.hub.visible = true; cam.hold = null; S.camera.near = 0.3; },
  };
}
