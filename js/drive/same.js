// Same Road: two cars side by side, one gap in the traffic. Say the same word and you slip through it nose to tail.
// Say different ones and you both go for it at once.
import { makeFace } from './signs.js';
import { signMaterial, solid } from './shade.js';
import { gantryFrame, Kit } from './models.js';
import { makeMate } from './mate.js';

const SIDE = 1.95, HANG = 24, BLUE = '#45c4ff', YELLOW = '#f5b83d';

export function createSame(S, { sound }) {
  const { THREE, car, cam, U } = S; const mate = makeMate(S, { color: BLUE });
  let words = [], mode = 'idle', who = 0, hang = HANG, hits = 0, turnover = 1; const V = new THREE.Vector3();
  const put = (geo, mat, order = 3) => { const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = order; return m; };
  const sheet = (w, h, px) => { const face = makeFace(w, h, px); const mat = signMaterial(U, face.tex); mat.uniforms.uLitUp.value = 1; return { m: put(new THREE.PlaneGeometry(w, h, 4, 1), mat, 6), face, mat, w, h }; };

  /* ---------- six words over the road ---------- */
  const px = S.small ? 60 : 78; const board = new THREE.Group(); board.add(put(gantryFrame(9.9, 15.9), S.solidMat)); board.visible = false; S.scene.add(board);
  const ask = sheet(17.6, 2.7, px); ask.m.position.set(0, 14.1, 0.1); board.add(ask.m);
  const signs = [0, 1, 2, 3, 4, 5].map((i) => { const s = sheet(8.7, 2.35, px); s.m.position.set(i % 2 ? 4.55 : -4.55, 11.4 - Math.floor(i / 2) * 2.55, 0.1); board.add(s.m); return s; });
  const note = S.gantry(15.6, 4.4, 7.4); // the matrix board that tells you what to do with the phone

  /* ---------- a billboard on each roof ---------- */
  const roofs = [S.shell, mate.shell].map((shell) => {
    const g = new THREE.Group(); const s = sheet(6.6, 2.4, S.small ? 65 : 85); s.m.scale.setScalar(0.5); s.m.position.set(0, 2.32, 0.92); g.add(s.m);
    const k = new Kit(); const steel = { color: new THREE.Color('#1a1d2a'), gloss: 0.4 }; k.box(3.42, 1.32, 0.09, 0, 2.32, 0.85, steel); for (const x of [-0.5, 0.5]) k.box(0.07, 0.4, 0.07, x, 1.6, 0.8, steel); k.box(3.42, 0.04, 0.04, 0, 1.65, 0.93, { color: new THREE.Color('#ffc65a'), light: 4 });
    g.add(put(k.build(), S.solidMat, 4)); g.position.z = shell === mate.shell ? -0.35 : 0; shell.add(g); return { g, ...s };
  });
  const names = ['Player one', 'Player two'];
  const tag = (i, text, face = 'plain', more = {}) => roofs[i].face.sign(text, { face, lines: 2, ...more });
  const red = () => (S.cb ? 'badcb' : 'bad');

  /* ---------- where you're looking from ---------- */
  const view = { x: 0, back: 12, up: 3.3, aimX: 0, aimY: 2.6, ahead: 12 }; const hold = { eye: new THREE.Vector3(), aim: new THREE.Vector3(), update() { hold.eye.set(view.x, view.up, car.z + view.back); hold.aim.set(view.aimX, view.aimY, car.z - view.ahead); } };
  const behind = (i) => { const wide = S.wide > 1; const s = i ? 1 : -1; return { x: s * SIDE * (wide ? 1 : 0.92), back: wide ? 9 : 8, up: 3.4, aimX: s * SIDE * 0.22, aimY: wide ? 6 : 4.4, ahead: 14 }; };
  const both = () => ({ x: 0, back: S.wide > 1 ? 11 : 12.6, up: 3.5, aimX: 0, aimY: S.wide > 1 ? 2 : 1.9, ahead: 12 });
  const look = (to, ms) => (S.reduced || !ms ? (Object.assign(view, to), Promise.resolve()) : S.move(view, to, ms));

  /* ---------- the state of the two of you ---------- */
  /** Each crash leaves its mark on both cars. */
  function dents() {
    mate.limp = car.wobble = hits * 0.35; mate.bumper.rotation.z = hits ? 0.09 : 0; S.parts.bumper.rotation.z = hits ? -0.1 : 0;
    mate.bumper.visible = S.parts.bumper.visible = hits < 2; S.parts.pipe.rotation.x = hits > 1 ? 0.3 : 0;
  }
  function smoulder(dt) { if (hits < 2 || mode === 'wreck' || S.reduced) return; if (Math.random() < dt * 7) S.smoke(1, car.x, 0.95, car.z - 1.6, { up: 1.5, size: 1.1, life: 1.2, vz: -car.speed * 0.6, alpha: 0.24 }); if (Math.random() < dt * 7) S.smoke(1, mate.x, 0.95, mate.z - 1.6, { up: 1.5, size: 1.1, life: 1.2, vz: -car.speed * 0.6, alpha: 0.24 }); }
  function each(dt) { mate.step(dt); smoulder(dt); if (board.visible) board.position.z = car.z - hang; if (note.hold !== null) note.place(car.z - note.hold); }
  function line() { // side by side again
    mode = 'drive'; S.clearJam(); S.verdict.hide(); note.hide(); board.visible = false; car.free = true; mate.whole(); mate.show(true); roofs.forEach((r) => { r.g.visible = true; });
    Object.assign(car, { x: -SIDE, aim: -SIDE, vx: 0, y: 0, turn: 0, tilt: 0, nose: 0, brake: 0, hazard: false, flicker: 0, headlights: 1, grip: 3.2, speed: 25, want: 25 }); Object.assign(mate, { x: SIDE, aim: SIDE }); S.shell.position.x = 0; dents(); cam.hold = hold; cam.zoom = 1;
  }
  function start() { S.reset(); S.setPaint(YELLOW); S.each.add(each); line(); mate.step(0); }
  const hud = (text, color = '#ffb52e', lines = 2) => { note.face.matrix(text, { color, lines }); };

  function bang(x, z, big = 1) { S.jolt(1.5 * big); S.flash(0.35 * big); S.sparks(Math.round(60 * big), x, 0.9, z, { vz: -car.speed * 0.4, vy: 4, spread: 8, life: 1, size: 0.25 }); for (let i = 0; i < 26 * big; i++) S.toss({ x, y: S.R(0.5, 1.3), z: z + S.R(-1, 1), vx: S.R(-7, 7), vy: S.R(2, 8), vz: S.R(-14, 2), sx: S.R(0.05, 0.3), sy: S.R(0.03, 0.1), sz: S.R(0.05, 0.3), color: [YELLOW, BLUE, '#cfe6ff', '#1b1e29'][i % 4], life: 4.5 }); }
  const fume = (dt) => { for (const c of [car, mate]) if (Math.random() < dt * 8) S.smoke(1, c.x, 1, c.z - 1.7, { up: 2.2, size: 1.8, life: 2.4, alpha: 0.34 }); };

  /* ---------- how it ends up ---------- */
  /** Nose to tail through the gap. */
  async function merge(at, say) {
    turnover = -turnover; const first = turnover > 0; car.grip = mate.grip = 4.6; car.aim = mate.aim = 0; car.want = 35; mate.want = first ? 5.6 : -5.6;
    look({ ...both(), x: 0, back: 11 + (first ? 5.6 : 0), up: 4.6, aimY: 1.6 }, 700);
    hud(say, '#7dffb0'); note.place(at - 78);
    const rub = (dt) => { for (const c of [car, mate]) if (c.z < at && c.z > at - 60 && Math.random() < dt * 34) for (const s of [-1, 1]) S.sparks(2, c.x + s, 1, c.z, { vz: -20, spread: 2, size: 0.15, life: 0.4 }); }; S.each.add(rub);
    await S.until(() => car.z <= at - 62); S.each.delete(rub); car.aim = -SIDE; mate.aim = SIDE; mate.want = 0; car.want = 27; look(both(), 900);
    for (const x of [-7.5, 7.5]) S.sparks(40, x, 2, car.z - 12, { vy: 9, spread: 5, life: 1.3, size: 0.3, colors: [new THREE.Color('#8dffc0'), new THREE.Color('#ffffff'), new THREE.Color('#ffd257')] });
    await S.until(() => car.z <= at - 84); await S.wait(250);
  }
  /** Both of you go for it. */
  async function clash(at, over) {
    car.grip = mate.grip = 6; car.aim = -0.25; mate.aim = 0.25; await S.until(() => mate.x - car.x < 1.92 || car.z < at + 7);
    mode = 'wreck'; sound.crash(); bang(0, car.z - 0.5, 0.8); roofs.forEach((r) => { r.m.rotation.z = 0; }); S.slowMo(0.2, 750); look({ ...both(), back: 9.5, up: 2.6, aimY: 1.4 }, 500);
    // Bounced apart, sideways, into the two queues.
    car.free = mate.free = false; const z0 = car.z, x0 = car.x, x1 = mate.x, m0 = mate.z; const stop = at + 2.35;
    await S.tween(430, (k) => { car.x = x0 + (-2.2 - x0) * k; mate.x = x1 + (2.2 - x1) * k; car.z = z0 + (stop - z0) * k; mate.z = m0 + (stop + 0.5 - m0) * k; car.turn = 0.62 * k; mate.turn = -0.62 * k; car.tilt = 0.16 * Math.sin(Math.PI * k); mate.tilt = -0.16 * Math.sin(Math.PI * k); }, S.ease.line);
    sound.gridlock(); bang(-2, stop - 2, 1.5); bang(2, stop - 2, 1.5); car.speed = car.want = 0; car.hazard = mate.hazard = true; car.brake = mate.brake = 1; car.flicker = 1; S.slowMo(0.3, 700); S.each.add(fume);
    const row = S.jamCars.filter((c) => c.row === 0 && (c.lane === 1 || c.lane === 2)).map((c) => ({ c, z: c.z, s: c.lane === 1 ? 1 : -1 }));
    S.tween(600, (k) => { row.forEach(({ c, z, s }) => { c.z = z - 1.4 * k; c.turn = 0.2 * s * k; }); S.writeJam(); car.nose = mate.nose = -0.15 * Math.sin(Math.PI * k); }, S.ease.out);
    if (over) { // the last one: car two goes right over
      const x = mate.x, z = mate.z; await S.tween(900, (k) => { mate.x = x + (0.35 - x) * k; mate.z = z + 4.4 * k; mate.y = Math.sin(Math.PI * Math.min(1, k * 1.02)) * 3.4 + 1.5 * k; mate.tilt = Math.PI * k; mate.turn = -0.62 - 0.7 * k; if (k > 0.4) roofs[1].g.visible = false; }, S.ease.both);
      sound.thud(true); S.jolt(1.8); bang(mate.x, mate.z, 0.8); mate.lights = 0;
    }
    hud(over ? 'You lose' : 'No match', S.cb ? '#ff9a3a' : '#ff3a44'); note.place(at - 26);
    await look({ x: 0, back: over ? 17 : 14, up: over ? 9.5 : 6.4, aimX: 0, aimY: over ? 2.4 : 3.2, ahead: 10 }, 1100); await S.wait(over ? 1500 : 900); S.each.delete(fume);
  }
  /** The same word, and it's a top-three one: into the gap together, and there's a lorry in it. */
  async function wrong(at, over) {
    car.grip = mate.grip = 4.6; car.aim = mate.aim = 0; car.want = 33; mate.want = 5.4; look({ ...both(), back: 16, up: 4.4, aimY: 1.8 }, 600);
    const wall = S.jamCars.find((c) => c.lane === 9); const stop = wall.z + 3.2 + 2.2; await S.until(() => car.z <= stop + 20); car.brake = mate.brake = 1; sound.gridlock(); car.want = 14; await S.until(() => car.z <= stop);
    mode = 'wreck'; car.free = mate.free = false; car.speed = car.want = 0; car.hazard = mate.hazard = true; sound.crash(); bang(0, stop - 2, 1.5); S.slowMo(0.25, 600); const m0 = mate.z, z0 = car.z;
    await S.tween(260, (k) => { mate.z = m0 + (z0 + 4.1 - m0) * k; }, S.ease.line); sound.crash(); bang(0, z0 + 2.2, 1.3); S.each.add(fume);
    S.tween(520, (k) => { car.z = z0 - 0.8 * k; car.nose = -0.2 * Math.sin(Math.PI * k); car.turn = 0.12 * k; mate.turn = -0.3 * k; mate.nose = -0.14 * Math.sin(Math.PI * k); }, S.ease.out);
    hud(over ? 'You lose' : 'Top 3 answer', S.cb ? '#ff9a3a' : '#ff3a44'); note.place(wall.z - 14); await look({ x: 3.2, back: 19, up: 8.6, aimX: 0, aimY: 3, ahead: 8 }, 1300); await S.wait(1300); S.each.delete(fume);
  }

  const paintSigns = (on) => signs.forEach((s, i) => { if (on) s.face.sign(words[i], { lines: 2 }); else s.face.matrix('?', { lines: 1 }); });
  return {
    get mode() { return mode; },
    /** The start screen: the same answer is a match, two different ones aren't. */
    idle() {
      hits = 0; start(); const show = (a, b, face) => { tag(0, a, face); tag(1, b, face); };
      S.cycle([[1.6, () => show(...names)], [2.4, () => show('Olives', 'Olives', 'safe')], [1.6, () => show(...names)], [2.4, () => show('Olives', 'Ham', red())]]);
      Object.assign(view, { x: 6.2, back: 8.5, up: 2.4, aimX: -0.4, aimY: 1.5, ahead: 1 });
    },
    begin(n, pot, run) { hits = run?.game?.crashes || 0; start(); tag(0, names[0]); tag(1, names[1]); Object.assign(view, both()); },
    /** A message on the board ahead, while the phone changes hands. `next` is whose turn it will be, or -1 for both. */
    async tell(text, next) {
      if (mode === 'wreck') await S.cut(line); mode = 'tell'; board.visible = false; hud(text); note.hold = S.wide > 1 ? 34 : 25;
      if (next === 0) { tag(0, names[0], 'pick'); tag(1, names[1]); } else if (next === 1) { tag(0, 'Picked'); tag(1, names[1], 'pick'); } else { tag(0, '?', 'pick'); tag(1, '?', 'pick'); }
      await look(next < 0 ? both() : { ...behind(next), aimY: 3.4 }, 900);
    },
    /** Six words for one of you. */
    async pick(i, prompt, list) {
      words = list; who = i; mode = 'come'; note.hide(); ask.face.sign(prompt, { lines: 2 }); paintSigns(true); board.visible = true; tag(1 - i, i ? 'Picked' : 'No peeking'); tag(i, names[i], 'pick'); look(behind(i), 500);
      const to = S.wide > 1 ? 34 : HANG; if (S.reduced) hang = to; else await S.tween(850, (k) => { hang = 150 + (to - 150) * k; }, S.ease.out); mode = 'pick';
    },
    /** It's in. The words go dark straight away, so the other one can't see. */
    async picked(k) { mode = 'drive'; signs[k].face.sign(words[k], { face: 'pick', lines: 2 }); sound.press(); await S.wait(S.reduced ? 120 : 260); paintSigns(false); await S.wait(S.reduced ? 0 : 160); },
    /** Both words up, and then what they do to you. */
    async reveal({ a, b, res, say, over }, onFate) {
      note.hide(); board.visible = false; const match = res.result === 'safe', same = a === b; const word = (i, w, face) => tag(i, w, face, { lines: res.bad.includes(w) && face !== 'pick' ? 1 : 2, note: res.bad.includes(w) && face !== 'pick' ? 'Top 3' : '' });
      if (S.reduced) { word(0, a, match ? 'safe' : red()); word(1, b, match ? 'safe' : red()); hud(over && !match ? 'You lose' : say, match ? '#7dffb0' : '#ff3a44'); note.hold = 26; if (!match) { hits += 1; dents(); } onFate(); await S.wait(1900); return; }
      look(both(), 500); car.want = 31; const at = car.z - 104; S.setJam(at, { lanes: [-5.75, -2.3, 2.3, 5.75], rows: 11 });
      if (same && !match) { S.jamCars.push({ x: 0, z: at - 15, kind: 'lorry', color: '#d8dbe2', lane: 9, row: 0 }); S.writeJam(); }
      await S.wait(750); word(0, a, 'pick'); sound.thud(); S.jolt(0.25); await S.wait(1000); word(1, b, 'pick'); sound.thud(true); S.jolt(0.4); await S.wait(520);
      const face = match || same ? 'safe' : red(); word(0, a, face); word(1, b, face); if (same && !match) tag(0, a, 'safe'), tag(1, b, 'safe');
      if (match) { onFate(); await merge(at, say); return; }
      hits += 1; if (!same) { await clash(at, over); onFate(); return; }
      S.wait(700).then(() => { word(0, a, red()); word(1, b, red()); }); await wrong(at, over); onFate();
    },
    /** Thirty in a row, somehow. */
    async home() { line(); Object.assign(view, both()); S.setNight(5); await S.tween(S.reduced ? 300 : 3000, (k) => S.setSun(k), S.ease.both); },
    spots() {
      if (mode !== 'pick') return [];
      return signs.map((s) => { const at = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => S.project(V.set(s.m.position.x + x * s.w / 2, s.m.position.y + y * s.h / 2, board.position.z))); const x = at.map((p) => p.x), y = at.map((p) => p.y); return [Math.min(...x), Math.min(...y), Math.max(...x) - Math.min(...x), Math.max(...y) - Math.min(...y)]; });
    },
    who: () => who, question() {}, crash() {}, cough() {}, answer: () => Promise.resolve(), empty: () => Promise.resolve(),
  };
}
