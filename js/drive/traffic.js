// What an answer does to the road, for every mode where you type one. The way out matches the kind of road it earned:
//   side    a lane is open, and you pull across into it
//   close   you squeeze between two rows, mirrors sparking
//   alley   the hard shoulder, scraping along the wall
//   secret  the road lifts, and carries you over the lot of them (a ramp, in the opening)
//   banned  every lane is shut, and you find that out late
import { LANES } from './stage.js';
import { makeMoments } from './moments.js';

const LEAD = 1650; // ms between answering and reaching the traffic: long enough to dread
const VIOLET = '#c9b8ff', GOLD = '#ffd257';

/** The ramp a secret road leaves from. Built the first time it's needed. */
function makeRamp(S) {
  const { THREE } = S; const g = new THREE.Group();
  const wedge = new THREE.BufferGeometry(); const w = 1.75, h = 1.9, d = 9;
  wedge.setAttribute('position', new THREE.Float32BufferAttribute([-w, 0.03, d, w, 0.03, d, -w, h, 0, w, h, 0, -w, 0, 0, w, 0, 0], 3));
  wedge.setIndex([0, 1, 2, 1, 3, 2, 0, 2, 4, 1, 5, 3, 2, 3, 4, 3, 5, 4]);
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 512; const c = cv.getContext('2d');
  c.fillStyle = '#241d4a'; c.fillRect(0, 0, 128, 512); c.strokeStyle = VIOLET; c.lineWidth = 20; c.lineJoin = 'round';
  for (let y = 40; y < 540; y += 96) { c.beginPath(); c.moveTo(18, y + 40); c.lineTo(64, y); c.lineTo(110, y + 40); c.stroke(); }
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, 7, 512); c.fillRect(121, 0, 7, 512);
  const tex = new THREE.CanvasTexture(cv); wedge.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 1, 0], 2));
  const m = new THREE.Mesh(wedge, new THREE.ShaderMaterial({
    uniforms: { uCam: S.U.uCam, uBend: S.U.uBend, uMap: { value: tex } }, side: THREE.DoubleSide,
    vertexShader: 'uniform vec3 uCam; uniform vec2 uBend; varying vec2 vUv; void main() { vUv = uv; vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float d = max(0.0, uCam.z - p.z - 14.0); p.xy += uBend * d * d; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }',
    fragmentShader: 'uniform sampler2D uMap; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(uMap, vUv).rgb * 1.15, 1.0); }',
  }));
  m.frustumCulled = false; m.renderOrder = 3; g.add(m); g.visible = false; S.scene.add(g);
  return { g, length: d, height: h };
}

export function makeTraffic(S, { sound, scares = () => false } = {}) {
  const { car, cam, ask, verdict } = S; let ramp = null; let side = 1; const moments = makeMoments(S, { sound });
  const home = { back: 8.6, up: 2.7, ahead: 14, aimY: 2.3, swing: 0, zoom: 1, roll: 0, follow: 0.72 };

  /** The question comes up on an overhead sign and stays ahead of you until you answer. */
  function askOnSign(text, { from = 95, ms = 800, to = S.signAt } = {}) {
    ask.face.sign(text); ask.mat.uniforms.uShow.value = 1; ask.hold = from;
    return S.tween(S.reduced ? 1 : ms, (k) => { ask.hold = from + (to - from) * k; }, S.ease.out);
  }

  /** Runs past a row of cars: a red flick on the camera for each. */
  function whoosh(until) { let last = null; const fn = () => { const n = Math.floor(car.z / 6.2); if (last !== null && n !== last) { S.jolt(0.1); } last = n; }; S.each.add(fn); until.then(() => S.each.delete(fn)); }

  /**
   * res: { result: 'safe'|'banned', answer, rank, road, odds, reveal: { rank, top } }. reveal.rank is its place, if it's in the top 10. Resolves once you're through, or once the wreck has settled.
   * onFate runs the instant it's clear which way it went.
   */
  async function meet(res, { cruise = 26, onFate = () => {}, onRoute = () => {} } = {}) {
    const banned = res.result === 'banned'; const kind = banned ? 'banned' : res.road || 'side';
    if (S.reduced) return still(res, kind, onFate);
    const place = kind !== 'secret' && res.reveal?.rank <= 10 ? res.reveal.rank : 0, cut = res.reveal?.top.length || 3;
    const odds = kind === 'secret' ? Number(String(res.odds || '').replace(/^1 in |\D/g, '')) : 0;
    // floor it, under the sign
    if (!place && !odds) ask.hold = null; car.want = Math.max(cruise, 30); car.speed = Math.max(car.speed, car.want * 0.8);
    sound.thud(); S.move(cam, { back: 7.4, zoom: 1.1, ahead: 18 }, 900, S.ease.out);
    if (odds) return rise(res, odds, { cruise, onFate, onRoute });
    if (place) await moments.climb(res.answer || '', place, cut);
    const tense = place && place <= cut + 1; // it's stopped just short of the top answers, and could still go either way
    const at = car.z - car.want * (LEAD / 1000) - 8; // where the traffic starts
    side = -side;
    const lanes = kind === 'side' ? (side > 0 ? [LANES[1], LANES[2], LANES[3]] : [LANES[0], LANES[1], LANES[3]])
      : kind === 'close' ? [-5.75, -2.4, 2.4, 5.75]
        : kind === 'alley' ? [-4.75, -1.5, 1.9, 5.4] : LANES;
    const rows = tense ? 11 : kind === 'banned' ? 14 : 9;
    S.setJam(at, { lanes: tense ? LANES : lanes, rows, lorryAt: kind === 'secret' ? null : [lanes.length - 1, 2] });
    if (kind === 'secret') {
      ramp ||= makeRamp(S); ramp.g.position.set(LANES[1], 0, at + 1.5); ramp.g.visible = true;
      for (let i = S.jamCars.length - 1; i >= 0; i--) if (S.jamCars[i].lane === 1 && S.jamCars[i].row === 0) S.jamCars.splice(i, 1);
      S.writeJam();
    }
    if (!place) { verdict.face.matrix('?', { color: '#ffb52e', lines: 1 }); verdict.place(at - 12); }
    setTimeout(() => sound.thud(), 520); setTimeout(() => sound.thud(true), 1080);
    onRoute({ kind, at, x: { side: side > 0 ? LANES[0] : LANES[2], close: 0, alley: -7.25 }[kind] ?? LANES[1] });
    // hold your nerve until the last moment
    const turnAt = at + (kind === 'secret' ? 15 : kind === 'banned' ? 17 : 21);
    await S.until(() => car.z <= turnAt);
    onFate(); verdict.hold = null;
    const word = res.answer || '';
    if (banned && place) { moments.showPlace(word, cut, cut); sound.climbTick(8, 3.2); S.wait(170).then(() => verdict.face.sign(word, { face: S.cb ? 'badcb' : 'bad', note: `#${res.rank} answer`, lines: 1 })); return smash(at); }
    if (banned) { verdict.face.sign(word, { face: S.cb ? 'badcb' : 'bad', note: `#${res.rank} answer`, lines: 1 }); return smash(at); }
    verdict.face.sign(word, { face: 'safe', note: { close: `Just outside top ${cut}`, secret: 'Secret road' }[kind] || (place ? `#${place}, est.` : 'Safe'), lines: 1, star: kind === 'close' || kind === 'secret' });
    // The queue was solid until now. The two middle lanes shuffle over and leave you a gap.
    if (tense) { const was = S.jamCars.map((c) => c.x); S.tween(340, (k) => { S.jamCars.forEach((c, i) => { c.x = was[i] + (lanes[c.lane] - LANES[c.lane]) * k; }); S.writeJam(); }, S.ease.out); }
    const end = at - rows * 6.1 - 4;
    const through = S.until(() => car.z <= end); whoosh(through);
    if (kind === 'secret') await leap(at, end); else {
      const x = kind === 'side' ? (side > 0 ? LANES[0] : LANES[2]) : kind === 'close' ? 0 : -7.25;
      car.grip = 5.2; car.aim = x; car.want = 36;
      S.move(cam, { zoom: 1.2, back: 6.6, up: 2.2, follow: 0.95 }, 420, S.ease.out);
      if (kind !== 'side') {
        const grind = (dt) => {
          if (Math.abs(car.x - x) > 0.45 || car.z > at) return;
          const n = Math.random() < dt * 60 ? 3 : 0;
          if (kind === 'close') for (const s of [-1, 1]) S.sparks(n, car.x + s, 1.02, car.z - 0.5, { vz: -car.speed * 0.55, spread: 2.2, colors: undefined, size: 0.16, life: 0.4 });
          else { S.sparks(n * 2, car.x - 0.95, 0.7, car.z + 0.5, { vz: -car.speed * 0.5, spread: 2.6, size: 0.18 }); if (n) S.jolt(0.14); }
        };
        S.each.add(grind); through.then(() => S.each.delete(grind));
      }
      await through;
      car.aim = LANES[1]; car.grip = 3.2;
    }
    car.want = cruise;
    S.move(cam, home, 1000, S.ease.both);
    await S.wait(420);
    moments.clear(); ask.hide(); S.clearJam(); if (ramp) ramp.g.visible = false;
    return undefined;
  }

  /** A secret road: the odds run up as it climbs, and it puts you down past the traffic. */
  async function rise(res, odds, { cruise, onFate, onRoute }) {
    onRoute({ kind: 'secret', at: car.z - 60, x: LANES[1] });
    await moments.oddsClimb(odds, { label: (n) => `1 in ${n.toLocaleString('en-GB')}`, onTop: () => { onFate(); verdict.face.sign(res.answer || '', { face: 'safe', note: `Secret road, ${res.odds}${res.oddsReal ? '' : ' (est.)'}`, lines: 1, star: true }); } });
    car.want = cruise; S.move(cam, home, 1000, S.ease.both); await S.wait(520);
    moments.clear(); ask.hide(); S.clearJam();
  }

  /** Up the ramp and over. */
  async function leap(at, end) {
    const top = ramp.g.position.z; car.want = car.speed = 34; car.aim = LANES[1];
    S.move(cam, { back: 9.5, zoom: 1.15, up: 2.4 }, 500, S.ease.out);
    await S.until(() => { const k = 1 - (car.z - top) / ramp.length; if (k > 0) { car.y = Math.min(1, k) * ramp.height * 0.9; car.nose = 0.2 * Math.min(1, k * 2); } return car.z <= top; });
    const z0 = car.z, y0 = car.y, land = end - 2; S.jolt(0.5); S.flash(0.12);
    S.sparks(26, car.x, 1.6, car.z + 2, { vz: -20, spread: 5, colors: [new S.THREE.Color(VIOLET), new S.THREE.Color('#ffffff')], life: 1 });
    S.move(cam, { up: 1.5, back: 10.5, swing: 0.32 }, 700, S.ease.out).then(() => S.move(cam, { up: 2.7, swing: 0 }, 700));
    S.slowMo(0.55, 650);
    await S.until(() => {
      const k = Math.min(1, (z0 - car.z) / (z0 - land)); car.y = y0 * (1 - k) + Math.sin(Math.PI * k) * 5.4; car.nose = 0.2 - 0.42 * k; car.tilt = Math.sin(k * Math.PI) * 0.1;
      if (Math.random() < 0.7) S.sparks(1, car.x, car.y + 0.4, car.z + 2.2, { vz: -14, vy: 0, spread: 1.4, colors: [new S.THREE.Color(VIOLET), new S.THREE.Color(GOLD)], size: 0.3, life: 0.8 });
      return k >= 1;
    });
    car.y = 0; car.nose = 0; car.tilt = 0; S.jolt(1); sound.thud(true);
    for (const x of [-0.8, 0.8]) S.sparks(22, car.x + x, 0.1, car.z + 1, { vz: -18, spread: 5 });
    S.tween(420, (k) => { car.heave = -0.16 * Math.sin(Math.PI * k) * (1 - k); }).then(() => { car.heave = 0; });
  }

  /** Too late. */
  async function smash(at) {
    car.brake = 1; car.want = 9; car.grip = 1.4; sound.gridlock();
    S.move(cam, { back: 6.4, up: 1.9, zoom: 1.02 }, 260, S.ease.out);
    const skid = (dt) => { car.turn += dt * 0.55; if (Math.random() < dt * 30) for (const x of [-0.8, 0.8]) S.smoke(1, car.x + x, 0.2, car.z + 1.4, { vz: 0, size: 1.5, alpha: 0.35 }); };
    S.each.add(skid);
    await S.until(() => car.z <= at + 2.35);
    S.each.delete(skid);
    const hit = S.jamCars.find((c) => c.lane === 1 && c.row === 0);
    car.free = false; car.speed = 0; car.want = 0; car.brake = 1; car.hazard = true; car.wobble = 0;
    S.jolt(2.6); S.flash(0.9); sound.crash();
    const z = car.z - 2.1;
    S.sparks(90, car.x, 0.8, z, { vy: 4, vz: 3, spread: 9, life: 1.1, size: 0.26 }); S.smoke(14, car.x, 0.9, z, { up: 1.8, size: 2.6, life: 2.6, alpha: 0.4 });
    for (let i = 0; i < 46; i++) S.toss({ x: car.x + S.R(-0.8, 0.8), y: S.R(0.5, 1.3), z, vx: S.R(-6, 6), vy: S.R(2, 8), vz: S.R(-2, 8), sx: S.R(0.05, 0.3), sy: S.R(0.03, 0.1), sz: S.R(0.05, 0.3), color: ['#1b1e29', '#9aa0ad', '#ff2230', '#cfe6ff'][i % 4], life: 5 });
    S.slowMo(0.22, 900);
    const hz = hit?.z || 0, x0 = car.x, t0 = car.turn, z0 = car.z;
    S.tween(620, (k) => { if (hit) { hit.z = hz - 1.5 * k; hit.turn = -0.16 * k; hit.tip = -0.12 * Math.sin(Math.PI * k); S.writeJam(); } car.z = z0 - 1.1 * k; car.x = x0 + 0.35 * k; car.turn = t0 + 0.5 * k; car.nose = -0.16 * Math.sin(Math.PI * k) * (1 - k * 0.4); car.tilt = 0.06 * k; }, S.ease.out);
    car.flicker = 1;
    // pull up and back, until you're one more pair of red lights in the queue
    await S.move(cam, { back: 8.4, up: 3.4, swing: 0.5, ahead: 6, aimY: 1.4 }, 900, S.ease.out);
    const fume = (dt) => { if (Math.random() < dt * 9) S.smoke(1, car.x, 1, car.z - 1.9, { up: 2.2, size: 1.8, life: 2.4, alpha: 0.35 }); if (Math.random() < dt * 2.2) S.sparks(9, car.x + S.R(-0.6, 0.6), 0.9, car.z - 2, { spread: 3 }); };
    S.each.add(fume);
    S.move(cam, { back: 17, up: 11, swing: -0.18, ahead: 26, aimY: 0, zoom: 1.35 }, 3600, S.ease.both);
    await S.wait(2300);
  }

  /** Reduced motion: no driving, just what happened, plainly. */
  async function still(res, kind, onFate) {
    ask.hide(); onFate(); const bad = kind === 'banned';
    S.setJam(car.z - (bad ? 6 : 30), { lanes: bad ? LANES : [LANES[0], LANES[2], LANES[3]] }); car.want = car.speed = 0; car.hazard = bad;
    verdict.hold = 30; verdict.face.sign(res.answer || '', { face: bad ? (S.cb ? 'badcb' : 'bad') : 'safe', note: bad ? `#${res.rank} answer` : kind === 'secret' && res.odds ? `Secret road, ${res.odds}${res.oddsReal ? '' : ' (est.)'}` : res.reveal?.rank > res.reveal?.top.length ? `#${res.reveal.rank}, est.` : 'Safe', lines: 1 });
    await S.wait(1500); if (bad) return; verdict.hide(); S.clearJam();
  }

  /** An answer nobody gave: into the barrier and back. */
  async function clip() {
    sound.crash(); if (S.reduced) return;
    const s = car.x > 0 ? 1 : -1; const aim = car.aim; car.aim = s * 7.3; car.grip = 7;
    await S.wait(260);
    S.jolt(0.9); S.sparks(40, s * 8.3, 0.7, car.z - 1, { vx: -s * 5, vz: -car.speed * 0.6, spread: 4 });
    for (let i = 0; i < 6; i++) S.toss({ x: s * 8, y: 0.8, z: car.z - 1, vx: -s * S.R(1, 5), vy: S.R(2, 5), vz: -car.speed * S.R(0.4, 0.8), sx: 0.2, sy: 0.05, sz: 0.14, color: '#3b4056', life: 2.5 });
    car.speed *= 0.72; car.tilt = -s * 0.07; car.vx = -s * 7; car.aim = aim;
    await S.tween(520, (k) => { car.tilt = -s * 0.07 * (1 - k); }); car.grip = 3.2;
  }

  /** Nothing left in the tank: the lights go and you roll to a stop. */
  async function rollOut() {
    ask.hide(); car.want = 0; car.flicker = 1; car.hazard = true;
    S.move(cam, { back: 7, up: 1.8, swing: 0.55 }, 1800);
    await S.tween(1500, (k) => { car.headlights = 1 - 0.85 * k; });
  }
  return { askOnSign, meet, clip, rollOut, home };
}
