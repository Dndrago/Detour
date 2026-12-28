// Lying Sat Nav, from the driver's seat. The thing on your dashboard has eyes, a line on the road, and one lie in it.
import { LANES } from './stage.js';
import { makeTraffic } from './traffic.js';
import { HUD } from './mirror.js';
import { makeCockpit } from './cockpit.js';
import { Kit } from './models.js';
import { signMaterial } from './shade.js';

const FONT = '"Overpass", "Arial Narrow", system-ui, sans-serif';
const W = 640, H = 420;

export function createSatnav(S, { sound, scares }) {
  const { THREE, car, U } = S; const road = makeTraffic(S, { sound, scares }); const seat = makeCockpit(S);

  /* ---------- the device ---------- */
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'); const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4;
  const dev = new THREE.Group(); dev.position.set(0.02, 1.005, -0.62); dev.rotation.x = -0.12; seat.inside.add(dev);
  const k = new Kit(); const black = { color: new THREE.Color('#12141d'), gloss: 0.6 }; k.box(0.355, 0.24, 0.022, 0, 0, -0.012, black); k.box(0.05, 0.1, 0.03, 0, -0.15, -0.03, black); k.add(new THREE.CylinderGeometry(0.06, 0.075, 0.02, 20), black, new THREE.Matrix4().makeTranslation(0, -0.165, -0.035));
  const casing = new THREE.Mesh(k.build(), seat.mat); const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.332, 0.218), signMaterial(U, tex)); glass.material.uniforms.uLitUp.value = 1; glass.position.z = 0.002; glass.renderOrder = 7; casing.renderOrder = 6; for (const m of [casing, glass]) { m.frustumCulled = false; dev.add(m); }
  const face = { mood: 'calm', text: '', small: '', button: false, look: 0, lid: 0, dead: 0, t: 0, next: 0 };
  const TONES = { calm: ['#0c2b4f', '#8fd8ff'], smug: ['#0b3d34', '#8dffcf'], sulk: ['#2a2d3a', '#aab0c6'], lie: ['#6b0711', '#ffffff'], off: ['#05060a', '#05060a'] };
  function lines(text, room, tall, max = 3) { // biggest size that fits
    const words = text.split(' '); let best = { size: 0, out: [text] };
    for (let n = 1; n <= Math.min(max, words.length); n++) { c.font = `800 100px ${FONT}`; const total = c.measureText(text).width; const out = []; let l = ''; for (const w of words) { const t = l ? `${l} ${w}` : w; if (l && out.length < n - 1 && c.measureText(t).width > (total / n) * 1.1) { out.push(l); l = w; } else l = t; } out.push(l); const size = Math.min((room / Math.max(...out.map((q) => c.measureText(q).width))) * 100, tall / (out.length * 1.05), 104); if (size > best.size) best = { size, out }; }
    return best;
  }
  function paint() {
    const [back, ink] = TONES[face.mood] || TONES.calm; c.fillStyle = back; c.fillRect(0, 0, W, H); if (face.mood === 'off') { tex.needsUpdate = true; return; }
    const lie = face.mood === 'lie';
    // eyes
    const ey = lie ? 100 : 72, r = lie ? 62 : 34, gap = lie ? 170 : 92, cx = W / 2 + face.look * 26;
    const open = Math.max(0.06, (1 - face.lid) * (face.mood === 'smug' ? 0.55 : face.mood === 'sulk' ? 0.42 : 1));
    c.fillStyle = ink;
    for (const s of [-1, 1]) {
      c.save(); c.translate(cx + (s * gap) / 2 + (lie ? s * 10 : 0), ey); c.beginPath();
      if (lie) { c.rotate(s * 0.42); c.ellipse(0, 0, r, r * 0.62 * (1 - face.lid), 0, 0, Math.PI); } else { c.roundRect(-r * 0.62, -r * open, r * 1.24, r * 2 * open, r * 0.5 * open + 3); if (face.mood === 'sulk') c.rotate(-s * 0.1); }
      c.fill(); c.restore();
    }
    if (lie) { c.strokeStyle = ink; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx - 96, 168); c.quadraticCurveTo(cx, 236, cx + 96, 168); c.stroke(); }
    // words
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    const top = lie ? 240 : 122, bottom = face.button ? 316 : 396; const { size, out } = lines(face.text, W - 56, bottom - top, face.button ? 2 : 3); c.font = `800 ${size}px ${FONT}`; c.fillStyle = '#ffffff'; const y0 = top + (bottom - top - out.length * size * 1.05) / 2;
    out.forEach((l, i) => c.fillText(l, W / 2, y0 + size * 0.86 + i * size * 1.05));
    if (face.button) { c.fillStyle = '#f5b83d'; c.beginPath(); c.roundRect(W / 2 - 150, 328, 300, 74, 20); c.fill(); c.fillStyle = '#1d1607'; c.font = `800 44px ${FONT}`; c.fillText('Say it', W / 2, 381); }
    if (face.dead > 0) { for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(0,0,0,${0.7 * face.dead})`; c.fillRect(0, Math.random() * H, W, Math.random() * 40); } }
    tex.needsUpdate = true;
  }
  const say = (text, mood = 'calm', more = {}) => { Object.assign(face, { text, mood, button: false, dead: 0, ...more }); paint(); };
  let since = 0, asking = false, word = '';
  /** Keeps the whole device above the answer box while it's asking: a little smaller, and as high as it needs to be. */
  const foot = new THREE.Vector3(), head = new THREE.Vector3(); let small = 1;
  let waiting = false; // on the start screen
  function perch(dt) {
    const k = Math.min(1, dt * 7), tight = asking && S.wide > 0.7; small += ((tight ? 0.8 : 1) - small) * k; dev.scale.setScalar(small * (1 + bump));
    let lift = 0; if ((asking || waiting) && seat.on) { const y0 = S.project(glass.localToWorld(foot.set(0, -0.125, 0))).y, y1 = S.project(glass.localToWorld(head.set(0, 0.125, 0))).y; const px = Math.max(20, y0 - y1); lift = ((y0 - S.floor + 6) / px) * 0.25 * small; }
    const want = asking || waiting ? Math.min(waiting ? 1.6 : 1.24, Math.max(1.005, dev.position.y + lift)) : 1.005; dev.position.y += (want - dev.position.y) * k;
  }
  let bump = 0;
  function live(dt) { perch(dt); // blinks, and glances at the road
    face.t += dt; since += dt; if (S.reduced) return;
    if (face.t > face.next) { face.next = face.t + S.R(1.6, 4.2); face.blink = face.t; if (Math.random() < 0.5) face.look = S.R(-1, 1); }
    const b = face.t - (face.blink ?? -9); face.lid = b < 0.18 ? Math.sin((b / 0.18) * Math.PI) : 0; if (since > 0.066) { since = 0; paint(); }
  }

  /* ---------- the line on the road ---------- */
  const LONG = 170, N = 90; const pos = new Float32Array((N + 1) * 6), uv = new Float32Array((N + 1) * 4), idx = []; for (let i = 0; i < N; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  const lineGeo = new THREE.BufferGeometry(); lineGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); lineGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2).setUsage(THREE.DynamicDrawUsage)); lineGeo.setIndex(idx);
  const lineMat = new THREE.ShaderMaterial({
    uniforms: { ...U, uTone: { value: new THREE.Color('#2f9dff') }, uOn: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'uniform vec3 uCam; uniform vec2 uBend; varying vec2 vUv; varying float vD; void main() { vUv = uv; vec3 p = position; float d = max(0.0, uCam.z - p.z - 14.0); p.xy += uBend * d * d; vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v; }',
    fragmentShader: 'uniform vec3 uTone; uniform float uTime, uOn; varying vec2 vUv; varying float vD; void main() { float x = abs(vUv.x); float body = smoothstep(1.0, 0.8, x); float edge = smoothstep(0.72, 0.8, x) * body; float a = fract(vUv.y / 5.0 + x * 0.16 - uTime * 1.6); float arrow = smoothstep(0.0, 0.06, a) * smoothstep(0.42, 0.34, a) * smoothstep(0.7, 0.62, x); float fade = smoothstep(4.0, 9.0, vD) * smoothstep(165.0, 90.0, vD); gl_FragColor = vec4(uTone * (body * 0.42 + edge * 0.7 + arrow * 0.85) * uOn * fade, 1.0); }',
  });
  const line = new THREE.Mesh(lineGeo, lineMat); line.frustumCulled = false; line.renderOrder = 3; S.scene.add(line);
  let route = null; // { x, from, to }: where the line changes lane
  const BLUE = '#2f9dff', GREY = '#3a4258', RED = '#ff1c2c';
  function draw() {
    const z0 = car.z - 2; for (let i = 0; i <= N; i++) { const d = LONG * (i / N) ** 1.5, z = z0 - d; let x = LANES[1]; if (route) { const t = Math.min(1, Math.max(0, (route.from - z) / (route.from - route.to))); x += (route.x - x) * t * t * (3 - 2 * t); } else x = LANES[1]; const e = 0.62; pos.set([x - e, 0.05, z, x + e, 0.05, z], i * 6); uv.set([-1, -z, 1, -z], i * 4); }
    lineGeo.attributes.position.needsUpdate = lineGeo.attributes.uv.needsUpdate = true;
  }

  /* ---------- the windscreen, afterwards ---------- */
  let cracks = null;
  function crack(on) {
    if (!cracks) {
      const p = [], at = [0.16, 1.27], rays = 15; const spoke = Array.from({ length: rays }, (_, i) => { let a = (i / rays) * Math.PI * 2 + S.R(-0.15, 0.15); const out = [[...at]]; for (let j = 1; j < 7; j++) { a += S.R(-0.1, 0.1); const r = 0.045 * j ** 1.45; out.push([at[0] + Math.cos(a) * r, at[1] + Math.sin(a) * r]); } return out; });
      const seg = (a, b) => p.push(a[0], a[1], -0.58, b[0], b[1], -0.58);
      spoke.forEach((r, i) => { const next = spoke[(i + 1) % rays]; for (let j = 0; j < 6; j++) { seg(r[j], r[j + 1]); if (j && Math.random() < 0.72 - j * 0.09) seg(r[j], next[j]); } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); cracks = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#dfe9ff', transparent: true, opacity: 0.6, depthTest: false })); cracks.renderOrder = 5; cracks.frustumCulled = false; seat.inside.add(cracks);
    }
    cracks.visible = on;
  }

  const lookHome = { lookX: 1.1, lookY: 1.05, x: 0, y: 1.22, z: 0.14 };
  const start = () => { S.reset(); S.each.add(live); S.each.add(draw); route = null; lineMat.uniforms.uTone.value.set(BLUE); lineMat.uniforms.uOn.value = 1; line.visible = true; if (cracks) cracks.visible = false; };
  return {
    road,
    /** The start screen: three answers, and the third one is the lie. */
    idle() { start(); waiting = true; seat.enter(); Object.assign(seat.seat, lookHome); car.speed = car.want = 24; S.cycle([[2, () => say('Say olives.')], [2, () => say('Say ham.')], [2, () => say('Say pepperoni.')], [2.2, () => say('I lied.', 'lie')]]); },
    begin() { start(); waiting = false; seat.enter(); S.word.shape({ ...HUD, hint: '' }); Object.assign(seat.seat, lookHome); car.speed = car.want = 25; },
    question(prompt, line1, says) {
      if (!seat.on) seat.enter(); Object.assign(seat.seat, lookHome); asking = true; word = says; route = null; lineMat.uniforms.uTone.value.set(BLUE); lineMat.uniforms.uOn.value = 1; say(line1, 'calm', { button: true }); face.look = 0; face.blink = face.t; road.askOnSign(prompt);
      if (!S.reduced) S.tween(260, (q) => { bump = 0.06 * Math.sin(Math.PI * q); });
    },
    crash: () => { say('Not on the list.', 'sulk'); setTimeout(() => { if (asking) say(`Say ${word}.`, 'calm', { button: true }); }, 900); return road.clip(); },
    cough() {},
    /** followed: you said what it told you to. lines: what it says about how that went. */
    async answer(res, { followed, lines: { good, bad }, onFate }) {
      asking = false; const banned = res.result === 'banned'; say(followed ? 'Checking.' : 'You ignored me.', followed ? 'smug' : 'sulk'); if (!followed) lineMat.uniforms.uTone.value.set(GREY);
      if (S.reduced) { await road.meet(res, { onFate }); say(banned ? bad : good, banned && followed ? 'lie' : 'smug'); await S.wait(900); return; }
      const done = road.meet(res, { cruise: 25, onRoute: ({ kind, x, at }) => { if (followed) route = { x: banned ? LANES[1] : x, from: at + (kind === 'secret' ? 40 : 34), to: at + 6 }; }, onFate: () => { onFate(); if (!banned) { say(good, followed ? 'smug' : 'sulk'); if (!followed) lineMat.uniforms.uOn.value = 0.4; } } });
      if (!banned) { await done; return; }
      await S.until(() => !car.free); say('', 'off'); line.visible = false; crack(true);
      if (!followed) { await S.wait(700); say(bad, 'sulk'); await S.wait(900); crack(false); seat.leave(); await done; return; }
      // A black screen, a flicker, and then it looks at you.
      await S.wait(560); say('', 'lie', { dead: 1, lid: 1 }); S.each.delete(live); face.lid = 1; paint(); sound.thud(true);
      S.tween(900, (q) => { Object.assign(seat.seat, { x: 0.02 * q, y: 1.22 - 0.16 * q, z: 0.14 - 0.24 * q, lookX: 0.02, lookY: 1.05 - 0.07 * q, lookZ: -20 + 19.3 * q }); }, S.ease.both);
      await S.tween(620, (q) => { face.lid = 1 - q; face.dead = 1 - q; paint(); }); face.text = bad; face.dead = 0; paint(); sound.thud(true); S.jolt(0.5);
      await S.wait(1900); crack(false); seat.leave(); await S.wait(1500);
    },
    empty() { asking = false; say('Too slow.', 'sulk'); line.visible = false; return road.rollOut(); },
    async home() { S.ask.hide(); say('You win.', 'sulk'); route = null; car.want = 22; S.setNight(5); await S.tween(S.reduced ? 300 : 3000, (q) => S.setSun(q), S.ease.both); },
    /** The device is a button while it's offering you a word. */
    spots() {
      if (!asking || !seat.on) return []; const at = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => S.project(glass.localToWorld(new THREE.Vector3(x * 0.166, y * 0.109, 0)))); const x = at.map((q) => q.x), y = at.map((q) => q.y); return [[Math.min(...x), Math.min(...y), Math.max(...x) - Math.min(...x), Math.max(...y) - Math.min(...y)]];
    },
  };

}
