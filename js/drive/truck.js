// The truck. It carries a lit board over its cab, and it's never on your side.
import * as THREE from 'three';
import { solid, signMaterial } from './shade.js';
import { chaser } from './models.js';
import { makeFace } from './signs.js';

export function makeTruck(S) {
  const mat = solid(S.U); mat.uniforms.uLit.value.set(1, 1, 0, 1); mat.uniforms.uFill.value = 0.5;
  const put = (geo, m, order) => { const o = new THREE.Mesh(geo, m); o.frustumCulled = false; o.renderOrder = order; group.add(o); return o; };
  const group = new THREE.Group(); put(chaser(), mat, 3);
  const board = makeFace(12, 3.6, 56), sign = put(new THREE.PlaneGeometry(3.2, 0.96).rotateY(Math.PI), signMaterial(S.U, board.tex), 6); sign.position.set(0, 4.12, 2.12); sign.material.uniforms.uLitUp.value = 1.25;
  const lamps = S.points(9); S.scene.add(group, lamps.m); const RED = new THREE.Color('#ff4a20'), WHITE = new THREE.Color('#fff4dc'); group.visible = false;
  return {
    group, mat, sign, lamps,
    say(text, color = '#ff3a2a') { board.matrix(text, { color, lines: 2 }); },
    /** Call every frame once it's in place. `on`: how bright its lights are. */
    light(on, big = 1) {
      if (!group.visible) on = 0; mat.uniforms.uLit.value.set(on, on * 1.5, 0, on); sign.material.uniforms.uShow.value = on > 0.5 ? 1 : 0;
      const { x, y, z } = group.position, a = group.rotation.y, c = Math.cos(a), s = Math.sin(a); let i = 0; const lamp = (lx, ly, lz, col, size, k) => lamps.set(i++, x + lx * c + lz * s, y + ly, z - lx * s + lz * c, col, size, k);
      for (const d of [-1, 1]) { lamp(d * 1.02, 1.32, -0.4, WHITE, 6.5 * big, on); lamp(d * 1.05, 0.95, -0.4, RED, 1.6, on * 0.8); } for (const q of [-0.92, -0.46, 0, 0.46, 0.92]) lamp(q, 4.78, 2.1, RED, 1.1, on * 0.8); lamps.done();
    },
  };
}
