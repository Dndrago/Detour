// A second car like yours, driven beside you: same shape, its own paint, plate and lights.
import * as THREE from 'three';
import { solid, signMaterial } from './shade.js';
import { makeFace } from './signs.js';

/** A soft patch on the road, drawn from a canvas: a shadow, or a pool of light. */
function patch(S, w, d, draw) {
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 256; draw(cv.getContext('2d'));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d, 1, 8).rotateX(-Math.PI / 2), signMaterial(S.U, new THREE.CanvasTexture(cv))); m.material.depthWrite = false; m.frustumCulled = false; m.renderOrder = 3; return m;
}

export function makeMate(S, { color = '#45c4ff', plate = 'PLAYER 2' } = {}) {
  const root = new THREE.Group(), shell = new THREE.Group(); root.add(shell);
  const mat = solid(S.U); mat.uniforms.uTint.value.set(color); mat.uniforms.uFill.value = 0.34;
  const add = (geo, to = shell) => { const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = 4; to.add(m); return m; };
  add(S.parts.body.geometry); const bumper = add(S.parts.bumper.geometry), pipe = add(S.parts.pipe.geometry); pipe.position.set(...S.fit.pipe);
  const face = makeFace(0.62, 0.145, 620); face.plate(plate); const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.145), signMaterial(S.U, face.tex)); tag.position.set(...S.fit.plate); tag.rotation.x = -0.06; tag.renderOrder = 5; tag.frustumCulled = false; shell.add(tag);
  const wheels = S.wheels.map((w) => { const hub = new THREE.Group(), roll = new THREE.Group(); hub.position.set(w.x, w.y, w.z); roll.scale.copy(w.roll.scale); add(w.tyre.geometry, roll); add(w.rim.geometry, roll); hub.add(roll); root.add(hub); return { hub, roll }; });
  const shade = patch(S, 2.9, 5.4, (c) => { c.filter = 'blur(12px)'; c.fillStyle = 'rgba(4,5,12,0.85)'; c.fillRect(30, 34, 68, 188); });
  const beam = patch(S, 7, 22, (c) => { const g = c.createLinearGradient(0, 256, 0, 0); g.addColorStop(0, 'rgba(255,236,200,0.34)'); g.addColorStop(1, 'rgba(255,236,200,0)'); c.filter = 'blur(9px)'; c.fillStyle = g; c.beginPath(); c.moveTo(48, 250); c.lineTo(80, 250); c.lineTo(112, 0); c.lineTo(16, 0); c.fill(); });
  const { tail, head, blink: side } = S.fit; const glow = S.points(6); S.scene.add(root, shade, beam, glow.m);
  const amber = new THREE.Color('#ff9a1f'); let clock = 0;
  const mate = {
    root, shell, bumper, pipe, wheels, x: 1.8, y: 0, z: 0, vx: 0, aim: 1.8, gap: 0, want: 0, grip: 3.2, free: true, turn: 0, tilt: 0, nose: 0, brake: 0, hazard: false, limp: 0, lights: 1,
    /** `gap`: how far behind you it drives (metres). It eases towards `want`. */
    step(dt) {
      const { car } = S; clock += dt;
      if (mate.free) { mate.vx += ((mate.aim - mate.x) * mate.grip * 2.2 - mate.vx * mate.grip) * dt * mate.grip * 0.9; mate.x += mate.vx * dt; mate.gap += (mate.want - mate.gap) * (1 - Math.exp(-dt * 2.6)); mate.z = car.z + mate.gap; }
      const v = mate.free ? car.speed : 0; const heading = mate.free ? Math.atan2(mate.vx, Math.max(6, v)) : 0; const shake = S.reduced ? 0 : Math.min(1, v / 14);
      root.position.set(mate.x, mate.y, mate.z); root.rotation.order = 'YXZ'; root.rotation.set(0, -heading * 1.15 + mate.turn, 0);
      shell.position.y = shake * (Math.sin(clock * 29) * 0.004 + Math.abs(Math.sin(clock * 12)) * mate.limp * 0.03); shell.rotation.set(mate.nose, 0, mate.tilt - mate.vx * 0.011 * (mate.free ? 1 : 0) + Math.sin(clock * 9.1) * mate.limp * shake * 0.02);
      wheels.forEach((w, i) => { w.roll.rotation.x -= v * dt / 0.34; w.hub.rotation.y = i > 1 ? Math.max(-0.5, Math.min(0.5, -heading * 2.2)) : 0; });
      const yaw = root.rotation.y, cs = Math.cos(yaw), sn = Math.sin(yaw); let i = 0; const up = Math.cos(mate.tilt);
      const put = (lx, ly, lz, c, size, a) => glow.set(i++, mate.x + lx * cs + lz * sn, mate.y + ly * up, mate.z - lx * sn + lz * cs, c, size, a);
      const blink = mate.hazard && (clock * 1.6) % 1 < 0.5 ? 1 : 0;
      for (const s of [-1, 1]) { put(s * tail[0], tail[1], tail[2], S.U.uRed.value, 1.2 + mate.brake * 1.3, 0.3 + mate.brake * 0.6); put(s * head[0], head[1], head[2], S.HEADC, 1.6, 0.5 * mate.lights); put(s * side[0], side[1], side[2], amber, 0.9, blink * 0.8); } glow.done();
      mat.uniforms.uLit.value.set(0.5 + mate.brake * 0.6, mate.lights, blink, 1);
      shade.position.set(mate.x, 0.02, mate.z); shade.rotation.y = yaw; beam.position.set(mate.x - sn * 13, 0.035, mate.z - cs * 13); beam.rotation.y = yaw; beam.visible = mate.lights > 0.5 && mate.free;
    },
    whole() { Object.assign(mate, { y: 0, vx: 0, free: true, turn: 0, tilt: 0, nose: 0, brake: 0, hazard: false, limp: 0, lights: 1, grip: 3.2, gap: 0, want: 0 }); bumper.rotation.set(0, 0, 0); bumper.position.set(0, 0, 0); bumper.visible = pipe.visible = true; },
    show(on) { for (const o of [root, shade, beam, glow.m]) o.visible = on; },
  };
  return mate;
}
