// Detour's 3D city. createWorld(canvas, { mode, reducedMotion }) -> world | null
// See docs/PLAN.md ("js/world/world.js") for the contract.
import * as THREE from 'three';
import './setup.js';
import {
  route, routeAtZ, routeTAtZ, cameraCurve, lookCurve, cameraParam, playerZ, PLAYER_Z,
  makePalette, paletteAt, mixPalette, DAWN, TUNNEL, DISTRICT_IDS, roadHalfWidthAtZ,
} from './layout.js';
import { buildCity } from './city.js';
import { makeStreamGroup, makeStaticLights } from './traffic.js';
import { jamStreams, flowStreams } from './streams.js';
import { makePlayer, RIBBON_SAMPLES, RIBBON_SEGMENTS, ROAD_KIND, SPARKS, PYLONS } from './player.js';
import { createRng } from './rng.js';
import { makeSky, makeOverlay } from './sky.js';

const RED = new THREE.Color('#E5323F');
const RED_CB = new THREE.Color('#F07A1A');
const UP = new THREE.Vector3(0, 1, 0);
const SKYWAY = new THREE.Color('#C9B8FF');
const WARM_WHITE = new THREE.Color(1.0, 0.93, 0.8);

// How each road kind is built and driven (ms). See docs/PLAN.md "Road kinds".
const ROADS = {
  close: { half: 1.05, build: 380, glide: 820 },
  side: { half: 1.25, build: 620, glide: 1150 },
  alley: { half: 0.72, build: 1000, glide: 1500 },
  secret: { half: 1.7, build: 950, glide: 1500 },
};

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

function detectTier() {
  const nav = typeof navigator !== 'undefined' ? navigator : {};
  const cores = nav.hardwareConcurrency || 4;
  const mem = nav.deviceMemory || 4;
  const sw = (typeof screen !== 'undefined' && Math.min(screen.width, screen.height)) || 800;
  const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  const small = sw < 560 || coarse;
  const low = cores <= 4 || mem <= 3 || (small && cores <= 6);
  return { tier: low ? 'low' : 'high', small };
}

export async function createWorld(canvas, { mode = 'home', reducedMotion = false, tier: forcedTier } = {}) {
  if (!canvas) return null;
  const detected = detectTier();
  let tier = forcedTier || detected.tier;
  const dpr = (typeof devicePixelRatio === 'number' && devicePixelRatio) || 1;
  const prCap = detected.small ? 1.5 : 2;
  let pixelRatio = Math.min(dpr, prCap);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: pixelRatio < 1.5 && tier === 'high',
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
    });
  } catch (err) {
    return null;
  }
  if (!renderer.capabilities || !renderer.getContext()) return null;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.setPixelRatio(pixelRatio);

  // ---------- shared uniforms ----------
  const S = {
    uTime: { value: 0 },
    uFogColor: { value: new THREE.Color() },
    uFogNear: { value: 50 },
    uFogFar: { value: 500 },
    uLight: { value: 1 },
    uGlow: { value: new THREE.Color() },
    uGround: { value: new THREE.Color() },
    uFlash: { value: 0 },
    uPointer: { value: new THREE.Vector3(0, -999, 0) },
    uPointerOn: { value: 0 },
    uPointSize: { value: 1.3 },
    uPixelScale: { value: 800 },
    uRed: { value: RED.clone() },
    uWhite: { value: new THREE.Color('#EEF0F6') },
    uDimLights: { value: 1 },
    uFlood: { value: new THREE.Vector3() },
    uFloodOn: { value: 0 },
  };

  // ---------- scene ----------
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x000000, 50, 500);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.8, 4000);

  const city = buildCity(S);
  city.objects.forEach((o) => scene.add(o));
  // The home page shows the rule on an HTML billboard; the 3D face would sit beside it on wide screens.
  if (mode === 'home') city.billboard.visible = false;
  const staticLights = makeStaticLights(city.lights, S);
  scene.add(staticLights);
  const jam = makeStreamGroup(jamStreams(), S, { seed: 11, jam: 1, mirror: true });
  const flow = makeStreamGroup(flowStreams(city.streets), S, { seed: 23 });
  scene.add(jam.points, jam.mirror, flow.points);
  const sky = makeSky(S);
  scene.add(sky.mesh);
  const overlay = makeOverlay();
  scene.add(overlay.mesh);
  const P = makePlayer(S);
  scene.add(P.head, P.beam, P.ribbon, P.sign, P.flood, P.sparks, P.pylons);

  let trafficFraction = tier === 'low' ? 0.65 : 1;
  let fogScale = 1;
  const applyFraction = () => { jam.setFraction(trafficFraction); flow.setFraction(trafficFraction); };
  applyFraction();

  // ---------- state ----------
  const st = {
    mode,
    target: 0,          // scroll target (home)
    camP: 0,            // camera progress along the flight
    playerP: 0,         // player progress along the route
    shownStop: 0,       // reduced motion: which stop is on screen
    pointerNdc: null,
    pointerOn: 0,
    pointerHit: new THREE.Vector3(),
    parallax: new THREE.Vector2(),
    parTarget: new THREE.Vector2(),
    dim: 0, dimTarget: 0,
    escape: 0, rise: 0,
    red: 0, flood: 0,
    brake: 0,
    sideCurve: null, sideT: 0,
    segments: 0, ribbonV: 0,
    paused: false, disposed: false, lost: false,
    flashAt: 3, flashT: -1,
    driving: 0,
    fovKick: 0, baseFov: 50, burst: -1, pylons: 0,
  };
  const tweens = [];
  const pal = makePalette();
  const tmp = new THREE.Vector3();
  const camPos = new THREE.Vector3();
  const camLook = new THREE.Vector3();
  const headPos = new THREE.Vector3();
  const heading = new THREE.Vector3(0, 0, -1);
  const history = [];
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  let lastStats = { calls: 0, triangles: 0, points: 0 };

  // Seed the trail behind the starting point.
  const resetHistory = (z) => {
    history.length = 0;
    for (let d = 0; d <= 16; d += 0.5) history.push(routeAtZ(z + d).add(new THREE.Vector3(0, 0.9, 0)));
  };
  resetHistory(PLAYER_Z[0]);

  let rafId = 0, running = false, lastT = 0, lastRender = 0, clock = 0;
  let renderRequested = true;

  // ---------- tweens ----------
  function tween(duration, fn, ease = easeInOut) {
    return new Promise((resolve) => {
      tweens.push({ t: 0, duration: Math.max(1, duration), fn, ease, resolve });
      poke();
    });
  }
  const wait = (ms) => tween(ms, () => {}, (t) => t);
  function runTweens(dt) {
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i];
      tw.t += dt * 1000;
      const k = clamp01(tw.t / tw.duration);
      tw.fn(tw.ease(k), k);
      if (k >= 1) { tweens.splice(i, 1); tw.resolve(); }
    }
  }
  // Reduced motion: fade out, jump, fade in.
  async function crossfade(jump) {
    const f0 = overlay.uniforms.uFade.value;
    await tween(140, (e) => { overlay.uniforms.uFade.value = f0 + (1 - f0) * e; });
    jump();
    await tween(220, (e) => { overlay.uniforms.uFade.value = 1 - e; });
  }

  // ---------- route helpers ----------
  function routePose(z, outPos, outDir) {
    const t = routeTAtZ(z);
    route.getPoint(t, outPos);
    route.getTangent(t, outDir);
    return outPos;
  }

  // ---------- ribbon ----------
  // Point on the route at z, pushed sideways (right of travel for positive off) by off.
  function besideRoute(z, off) {
    const t = routeTAtZ(z);
    const p = route.getPoint(t);
    const tg = route.getTangent(t).setY(0).normalize();
    return p.add(new THREE.Vector3(-tg.z, 0, tg.x).multiplyScalar(off));
  }
  function buildDetour(pa, pb, sideSign, kind = 'side') {
    const za = playerZ(pa), zb = playerZ(pb);
    const A = routeAtZ(za), B = routeAtZ(zb);
    const midZ = (za + zb) / 2;
    const inTunnel = midZ < TUNNEL.z0 + 20 && midZ > TUNNEL.z1 - 20;
    if (kind === 'close') {
      // Hug the jammed lanes (they run on the right of travel): a straight, fast lane just past the kerb.
      const pts = [A.clone()];
      const ks = [0.025, 0.05, 0.09, 0.16, 0.3, 0.45, 0.6, 0.75, 0.86, 0.91, 0.95, 0.975];
      const ramp = [0.25, 0.65, 1, 1, 1, 1, 1, 1, 1, 1, 0.55, 0.2];
      ks.forEach((k, i) => {
        const z = za + (zb - za) * k;
        const off = inTunnel ? 6.6 : roadHalfWidthAtZ(z) + 1.7;
        pts.push(besideRoute(z, off * ramp[i]));
      });
      pts.push(B.clone());
      return new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    }
    const f = tmp.subVectors(B, A).setY(0).normalize().clone();
    const s = new THREE.Vector3(-f.z, 0, f.x).multiplyScalar(sideSign);
    const len = A.distanceTo(B);
    const elevated = A.y > 5 || B.y > 5;
    const off = inTunnel ? 4.2 : Math.min(elevated ? 12 : 20, len * 0.16);
    const lerp = (k) => new THREE.Vector3().lerpVectors(A, B, k);
    let pts;
    if (kind === 'alley') {
      // Narrow and winding: a few tight bends either side of a line set further out.
      const o = inTunnel ? 4.2 : off * 1.05;
      const w = inTunnel ? 1.6 : o * 0.42;
      pts = [A.clone(), lerp(0.04).addScaledVector(s, o * 0.2), lerp(0.11).addScaledVector(s, o * 0.8)];
      const bends = [0.2, 0.31, 0.42, 0.53, 0.64, 0.75, 0.84];
      bends.forEach((k, i) => pts.push(lerp(k).addScaledVector(s, o + (i % 2 ? -w : w))));
      pts.push(lerp(0.92).addScaledVector(s, o * 0.7), lerp(0.97).addScaledVector(s, o * 0.15), B.clone());
      for (const p of pts) p.y = routeAtZ(p.z).y;
    } else if (kind === 'secret') {
      // The skyway: leaves the street almost at once, holds high over the district, then glides down
      // over the last stretch (so it is still in view from the next camera stop).
      const H = inTunnel ? 5.5 : Math.min(30, Math.max(18, len * 0.11));
      const o = inTunnel ? 3.5 : off * 0.7;
      const sm = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
      const ks = [0, 0.03, 0.08, 0.15, 0.24, 0.34, 0.45, 0.56, 0.66, 0.75, 0.83, 0.9, 0.95, 0.98, 1];
      pts = ks.map((k) => {
        const p = k === 0 ? A.clone() : k === 1 ? B.clone() : lerp(k).addScaledVector(s, o * Math.sin(Math.PI * k));
        p.y = routeAtZ(p.z).y + H * sm(0, 0.2, k) * (1 - sm(0.32, 1, k));
        return p;
      });
    } else {
      pts = [
        A.clone(),
        lerp(0.04).addScaledVector(s, off * 0.15),
        lerp(0.12).addScaledVector(s, off * 0.85),
        lerp(0.5).addScaledVector(s, off),
        lerp(0.88).addScaledVector(s, off * 0.85),
        lerp(0.96).addScaledVector(s, off * 0.15),
        B.clone(),
      ];
      // Follow the ground height of the route.
      for (const p of pts) p.y = routeAtZ(p.z).y;
    }
    return new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  }
  function writeRibbon(curve, segIndex, kind = 'side') {
    const pos = P.rPosAttr.array, uv = P.rUVAttr.array, kinds = P.rKindAttr.array;
    const p = new THREE.Vector3(), tg = new THREE.Vector3(), sd = new THREE.Vector3();
    let v = st.ribbonV;
    let prev = null;
    const half = (ROADS[kind] || ROADS.side).half;
    const kv = ROAD_KIND[kind] ?? 0;
    for (let i = 0; i < RIBBON_SAMPLES; i++) {
      const t = i / (RIBBON_SAMPLES - 1);
      curve.getPointAt(t, p);
      curve.getTangentAt(t, tg);
      sd.set(-tg.z, 0, tg.x).normalize();
      if (prev) v += p.distanceTo(prev);
      prev = p.clone();
      const k = (segIndex * RIBBON_SAMPLES + i) * 2;
      pos.set([p.x - sd.x * half, p.y + 0.32, p.z - sd.z * half], k * 3);
      pos.set([p.x + sd.x * half, p.y + 0.32, p.z + sd.z * half], (k + 1) * 3);
      uv.set([-1, v, 1, v], k * 2);
      kinds[k] = kinds[k + 1] = kv;
    }
    const startV = st.ribbonV;
    st.ribbonV = v;
    P.rPosAttr.needsUpdate = true;
    P.rUVAttr.needsUpdate = true;
    P.rKindAttr.needsUpdate = true;
    return { startV, endV: v };
  }
  // Light columns under a secret road, every few metres where it is well above the street.
  function writePylons(curve, range) {
    const pos = P.yPosAttr.array, info = P.yInfoAttr.array;
    const p = new THREE.Vector3(), tg = new THREE.Vector3();
    const n = 11;
    for (let j = 1; j <= n; j++) {
      const u = j / (n + 1);
      curve.getPointAt(u, p);
      curve.getTangentAt(u, tg);
      const ground = routeAtZ(p.z).y;
      if (p.y - ground < 3) continue;
      const sd = new THREE.Vector3(-tg.z, 0, tg.x).normalize().multiplyScalar(0.55);
      const i = st.pylons % PYLONS;
      st.pylons++;
      const top = p.y + 0.1, bot = ground;
      const v = range.startV + (range.endV - range.startV) * u;
      pos.set([p.x - sd.x, bot, p.z - sd.z, p.x + sd.x, bot, p.z + sd.z, p.x - sd.x, top, p.z - sd.z, p.x + sd.x, top, p.z + sd.z], i * 12);
      info.set([0, v, 0, v, 1, v, 1, v], i * 8);
    }
    P.yPosAttr.needsUpdate = P.yInfoAttr.needsUpdate = true;
    P.yGeo.setDrawRange(0, Math.min(st.pylons, PYLONS) * 6);
    P.pylons.visible = st.pylons > 0;
  }
  // Sparkles for a secret road: a burst at lift-off, a trail along the skyway as it is built, a burst on landing.
  const sparkRng = createRng(4242);
  function writeSparks(curve, buildMs, invEase) {
    const pos = P.sPosAttr.array, vel = P.sVelAttr.array, info = P.sInfoAttr.array;
    const p = new THREE.Vector3();
    const r = sparkRng;
    const dur = buildMs / 1000;
    const nLift = 80, nLand = 40;
    for (let i = 0; i < SPARKS; i++) {
      let u, birth, speed, upBias;
      if (i < nLift) { u = r.range(0, 0.06); birth = r.range(0, 0.1); speed = r.range(5, 15); upBias = 7; }
      else if (i < SPARKS - nLand) { u = r.range(0.04, 0.97); birth = invEase(u) * dur + r.range(-0.03, 0.05); speed = r.range(1.5, 5); upBias = 1.5; }
      else { u = r.range(0.95, 1); birth = dur * r.range(0.95, 1.08); speed = r.range(4, 11); upBias = 5; }
      curve.getPointAt(Math.min(1, Math.max(0, u)), p);
      const th = r.range(0, Math.PI * 2), ph = Math.acos(r.range(-1, 1));
      pos.set([p.x + r.range(-1, 1), p.y + 0.9 + r.range(-0.6, 0.6), p.z + r.range(-1, 1)], i * 3);
      vel.set([Math.sin(ph) * Math.cos(th) * speed, Math.cos(ph) * speed * 0.6 + upBias, Math.sin(ph) * Math.sin(th) * speed], i * 3);
      info.set([Math.max(0, birth), r.range(0.55, 1.15), r.next()], i * 3);
    }
    P.sPosAttr.needsUpdate = P.sVelAttr.needsUpdate = P.sInfoAttr.needsUpdate = true;
  }
  const indicesPerSeg = (RIBBON_SAMPLES - 1) * 6;

  // ---------- resize ----------
  let lastW = 0, lastH = 0;
  function resize(force = false) {
    const w = Math.max(1, canvas.clientWidth || canvas.width);
    const h = Math.max(1, canvas.clientHeight || canvas.height);
    if (!force && w === lastW && lastH > 0 && Math.abs(h - lastH) < 120) return;
    lastW = w; lastH = h;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    st.baseFov = camera.aspect < 0.8 ? 64 : camera.aspect < 1.25 ? 56 : 48;
    camera.fov = st.baseFov + st.fovKick;
    camera.updateProjectionMatrix();
    S.uPixelScale.value = (h * pixelRatio) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
    overlay.uniforms.uAspect.value = camera.aspect;
    poke();
  }
  const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => resize()) : null;
  if (ro) ro.observe(canvas); else addEventListener('resize', () => resize());
  resize(true);

  // ---------- performance sampling ----------
  let sampleFrames = 0, sampleSum = 0, stepLevel = forcedTier ? 2 : 0, sampling = !forcedTier;
  function stepDown() {
    stepLevel++;
    tier = 'low';
    pixelRatio = Math.max(stepLevel >= 2 ? 0.75 : 1, pixelRatio * 0.75);
    trafficFraction = stepLevel >= 2 ? 0.4 : 0.6;
    fogScale = stepLevel >= 2 ? 0.75 : 0.85;
    applyFraction();
    resize(true);
  }

  // ---------- frame ----------

  function poke() {
    renderRequested = true;
    if (!running && !st.paused && !st.disposed && !st.lost && !document.hidden) start();
  }
  function start() {
    if (running) return;
    running = true;
    lastT = performance.now();
    rafId = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
  }

  function update(dt) {
    clock += dt;
    runTweens(dt);
    const ambient = reducedMotion ? 0 : 1;
    const timeScale = ambient * (1 - st.dim * 0.65);
    S.uTime.value += dt * timeScale;

    // Progress: home follows scroll with damping, game is driven by tweens.
    if (st.mode === 'home' && !reducedMotion && !st.sideCurve && st.driving === 0) {
      st.camP = damp(st.camP, st.target, 3.2, dt);
      if (Math.abs(st.camP - st.target) < 1e-5) st.camP = st.target;
      st.playerP = st.camP;
    }

    // Pointer.
    st.pointerOn = damp(st.pointerOn, st.pointerNdc ? 1 : 0, 5, dt);
    st.parTarget.set(st.pointerNdc && !reducedMotion ? st.pointerNdc.x : 0, st.pointerNdc && !reducedMotion ? st.pointerNdc.y : 0);
    st.parallax.x = damp(st.parallax.x, st.parTarget.x, 2.2, dt);
    st.parallax.y = damp(st.parallax.y, st.parTarget.y, 2.2, dt);
    st.dim = damp(st.dim, st.dimTarget, 4, dt);

    // Palette.
    paletteAt(pal, st.camP);
    if (st.escape > 0) mixPalette(pal, pal, DAWN, st.escape);
    S.uFogColor.value.copy(pal.fog);
    S.uFogNear.value = pal.fogNear * fogScale;
    S.uFogFar.value = pal.fogFar * fogScale;
    S.uLight.value = pal.light;
    S.uGlow.value.copy(pal.glow);
    S.uGround.value.copy(pal.ground);
    scene.fog.color.copy(pal.fog);
    scene.fog.near = S.uFogNear.value;
    scene.fog.far = S.uFogFar.value;
    sky.uniforms.uSkyTop.value.copy(pal.skyTop);
    sky.uniforms.uSkyMid.value.copy(pal.skyMid);
    sky.uniforms.uHorizon.value.copy(pal.horizon);
    sky.uniforms.uStars.value = pal.stars;
    sky.uniforms.uSun.value = pal.sun;
    renderer.setClearColor(pal.fog, 1);

    // Storm flashes over the pass (none with reduced motion).
    let flash = 0;
    if (pal.storm > 0.02 && !reducedMotion) {
      if (st.flashT < 0 && clock > st.flashAt) st.flashT = 0;
      if (st.flashT >= 0) {
        st.flashT += dt;
        const t = st.flashT;
        const pulse = (x) => (x < 0 ? 0 : x < 0.06 ? x / 0.06 : Math.exp(-(x - 0.06) * 10));
        flash = (pulse(t) * 0.8 + pulse(t - 0.24) * 0.55) * pal.storm;
        if (t > 1.2) { st.flashT = -1; st.flashAt = clock + 3.5 + ((clock * 7.31) % 1) * 5; }
      }
    }
    S.uFlash.value = flash * 0.75;

    // Camera.
    const cp = cameraParam(st.camP);
    cameraCurve.getPoint(cp, camPos);
    lookCurve.getPoint(cp, camLook);
    camPos.y += st.rise;
    camLook.y += st.rise * 0.55;
    const fwd = tmp.subVectors(camLook, camPos).normalize();
    const right = new THREE.Vector3().crossVectors(fwd, UP).normalize();
    const inTunnel = camPos.z < TUNNEL.z0 + 10 && camPos.z > TUNNEL.z1 && camPos.y < routeAtZ(camPos.z).y + 14;
    const pk = inTunnel ? 0.35 : 1;
    camPos.addScaledVector(right, st.parallax.x * 1.6 * pk).addScaledVector(UP, st.parallax.y * 0.9 * pk);
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    {
      const fov = st.baseFov + st.fovKick;
      if (Math.abs(camera.fov - fov) > 1e-3) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
        S.uPixelScale.value = (lastH * pixelRatio) / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2));
      }
    }
    P.sparkUniforms.uBurst.value = st.burst;
    P.sparks.visible = st.burst >= 0;
    sky.mesh.position.copy(camPos);

    // Player.
    const dir = new THREE.Vector3();
    if (st.sideCurve) {
      st.sideCurve.getPointAt(st.sideT, headPos);
      st.sideCurve.getTangentAt(st.sideT, dir);
    } else {
      routePose(playerZ(st.playerP) - st.escape * 70, headPos, dir);
    }
    heading.lerp(dir, 1 - Math.exp(-12 * dt)).normalize();
    if (heading.lengthSq() < 0.5) heading.copy(dir);
    headPos.y += 0.9;
    headPos.addScaledVector(heading, -st.brake * 1.6);
    const last = history[0];
    if (!last || last.distanceTo(headPos) > 0.3) {
      history.unshift(headPos.clone());
      if (history.length > 90) history.pop();
    }
    writeTrail();
    // Beam on the road ahead.
    {
      const f = heading;
      const s = new THREE.Vector3().crossVectors(f, UP).normalize();
      const u = new THREE.Vector3().crossVectors(s, f).normalize();
      const L = 24, W = 11;
      const m = P.beam.matrix;
      const o = headPos.clone().addScaledVector(u, -0.75).addScaledVector(f, 0.6);
      m.set(
        s.x * W, u.x, -f.x * L, o.x,
        s.y * W, u.y, -f.y * L, o.y,
        s.z * W, u.z, -f.z * L, o.z,
        0, 0, 0, 1,
      );
      P.beam.matrixWorldNeedsUpdate = true;
      P.floodUniforms.uCenter.value.copy(headPos).addScaledVector(u, -0.9);
      P.floodUniforms.uFwd.value.copy(f);
      P.floodUniforms.uSide.value.copy(s);
    }
    S.uFlood.value.copy(headPos);
    S.uFloodOn.value = st.flood;
    P.floodUniforms.uFloodAmt.value = st.flood;
    P.flood.visible = st.flood > 0.001;
    overlay.uniforms.uRedAmt.value = st.red;
    overlay.uniforms.uDimAmt.value = st.dim;
    S.uDimLights.value = 1 - st.dim * 0.3;
    {
      // Keep the dead-end sign a readable size on screen wherever the camera is.
      const dist = headPos.distanceTo(camPos);
      const sz = Math.max(3, dist * 0.075) * (st.signPop || 0);
      P.sign.scale.setScalar(Math.max(0.001, sz));
      P.sign.position.copy(headPos).add(new THREE.Vector3(0, 1.5 + sz * 0.6, 0));
    }

    // Pointer projected onto the road plane around the player.
    if (st.pointerNdc) {
      plane.constant = -(headPos.y - 0.9);
      raycaster.setFromCamera(st.pointerNdc, camera);
      const hit = raycaster.ray.intersectPlane(plane, tmp);
      if (hit && hit.distanceTo(camPos) < 700) {
        if (S.uPointer.value.y < -900) S.uPointer.value.copy(hit);
        S.uPointer.value.lerp(hit, 1 - Math.exp(-10 * dt));
      }
    }
    S.uPointerOn.value = st.pointerOn;
  }

  function writeTrail() {
    const arr = P.posAttr.array;
    arr[0] = headPos.x; arr[1] = headPos.y; arr[2] = headPos.z;
    const spacing = 0.85;
    let seg = 0, acc = 0;
    const p = new THREE.Vector3();
    for (let k = 1; k <= 14; k++) {
      const want = k * spacing;
      while (seg < history.length - 1) {
        const a = seg === 0 ? headPos : history[seg];
        const b = history[seg + 1];
        const d = a.distanceTo(b);
        if (acc + d >= want) { p.lerpVectors(a, b, (want - acc) / (d || 1)); break; }
        acc += d; seg++;
      }
      if (seg >= history.length - 1) p.copy(history[history.length - 1] || headPos);
      arr[k * 3] = p.x; arr[k * 3 + 1] = p.y; arr[k * 3 + 2] = p.z;
    }
    P.posAttr.needsUpdate = true;
  }

  function isActive() {
    if (tweens.length) return true;
    if (st.mode === 'home' && Math.abs(st.camP - st.target) > 1e-5 && !reducedMotion) return true;
    if (Math.abs(st.pointerOn - (st.pointerNdc ? 1 : 0)) > 0.002) return true;
    if (Math.abs(st.parallax.x - st.parTarget.x) > 0.002 || Math.abs(st.parallax.y - st.parTarget.y) > 0.002) return true;
    if (Math.abs(st.dim - st.dimTarget) > 0.002) return true;
    if (st.flashT >= 0) return true;
    return false;
  }

  function render() {
    renderer.render(scene, camera);
    const i = renderer.info.render;
    lastStats = { calls: i.calls, triangles: i.triangles, points: i.points };
  }

  function frame(now) {
    if (!running) return;
    rafId = requestAnimationFrame(frame);
    const dtMs = Math.min(100, now - lastT);
    lastT = now;
    const dt = dtMs / 1000;
    update(dt);
    const active = isActive() || renderRequested || sampling;
    if (active || (!reducedMotion && now - lastRender >= 32)) {
      render();
      lastRender = now;
      renderRequested = false;
      if (sampling) {
        sampleFrames++;
        if (sampleFrames > 8) sampleSum += dtMs;
        if (sampleFrames >= 68) {
          const avg = sampleSum / (sampleFrames - 8);
          sampleFrames = 0; sampleSum = 0;
          if (avg > 20 && stepLevel < 2) stepDown(); else sampling = false;
          if (stepLevel >= 2) sampling = false;
        }
      }
    } else if (reducedMotion && !active) {
      stop(); // nothing moves: sleep until poked
    }
  }

  // ---------- events ----------
  const onVisibility = () => { if (document.hidden) stop(); else poke(); };
  document.addEventListener('visibilitychange', onVisibility);
  const onLost = (e) => { e.preventDefault(); st.lost = true; stop(); };
  const onRestored = () => { st.lost = false; resize(true); poke(); };
  canvas.addEventListener('webglcontextlost', onLost, false);
  canvas.addEventListener('webglcontextrestored', onRestored, false);

  // ---------- API ----------
  const nearestStop = (p) => Math.round(clamp01(p) * 5);

  // A new lap of the city (endless mode): the roads built on the last lap are cleared.
  function newLap() {
    st.pylons = 0;
    P.pylons.visible = false;
    st.segments = 0;
    st.ribbonV = 0;
    st.burst = -1;
    P.rGeo.setDrawRange(0, 0);
    P.ribbonUniforms.uTip.value = 0;
  }

  async function goToDistrict(i, { instant = false } = {}) {
    const p = Math.min(5, Math.max(0, Math.round(i))) / 5;
    if (p < 1 && (st.escape > 0 || st.flood > 0)) {
      Object.assign(st, { escape: 0, rise: 0, red: 0, flood: 0 });
      P.headUniforms.uColor.value.copy(P.amber);
      P.headUniforms.uBoost.value = 1;
      P.ribbonUniforms.uRibbonGlow.value = 1;
    }
    const backwards = p < st.camP - 1e-4;
    if (instant) {
      if (backwards) newLap();
      st.camP = st.playerP = st.target = p;
      st.shownStop = Math.round(p * 5);
      resetHistory(playerZ(p));
      poke();
      return;
    }
    if (reducedMotion && !backwards) {
      await crossfade(() => { st.camP = st.playerP = st.target = p; st.shownStop = Math.round(p * 5); resetHistory(playerZ(p)); });
      return;
    }
    if (backwards && !instant) {
      // Backwards (endless loops from The Pass to Downtown): a quick fade rather than flying back.
      const f0 = overlay.uniforms.uFade.value;
      await tween(reducedMotion ? 140 : 200, (e) => { overlay.uniforms.uFade.value = f0 + (1 - f0) * e; });
      newLap();
      Object.assign(st, { camP: p, playerP: p, target: p, sideCurve: null, rise: 0, fovKick: 0, brake: 0 });
      st.shownStop = Math.round(p * 5);
      resetHistory(playerZ(p));
      heading.set(0, 0, -1);
      await tween(reducedMotion ? 220 : 320, (e) => { overlay.uniforms.uFade.value = 1 - e; }, easeOut);
      return;
    }
    const c0 = st.camP, p0 = st.playerP;
    const dist = Math.abs(p - c0) * 5;
    if (dist < 1e-4 && Math.abs(p - p0) < 1e-4) return;
    st.target = p;
    st.driving++;
    await tween(Math.min(3600, 1100 + dist * 800), (e) => {
      st.camP = c0 + (p - c0) * e;
      st.playerP = p0 + (p - p0) * e;
    });
    st.driving--;
  }

  // Safe answer: the headlight turns off the main road and builds a road of the given kind.
  // kind: 'close' | 'side' | 'alley' | 'secret' (anything else drives like 'side').
  async function takeSideStreet(kind = 'side') {
    if (!ROADS[kind]) kind = 'side';
    const R = ROADS[kind];
    const p0 = st.playerP;
    const p1 = Math.min(1, p0 + 0.1);
    if (p1 - p0 < 1e-4) { deadEnd(); return; }
    // Segments wrap around once all are used (long endless runs): the oldest road is rebuilt.
    const segIndex = st.segments % RIBBON_SEGMENTS;
    const curve = buildDetour(p0, p1, st.segments % 2 === 0 ? 1 : -1, kind);
    const range = writeRibbon(curve, segIndex, kind);
    st.segments++;
    P.rGeo.setDrawRange(0, Math.min(st.segments, RIBBON_SEGMENTS) * indicesPerSeg);
    const setRibbon = (k) => { P.ribbonUniforms.uTip.value = range.startV + (range.endV - range.startV) * k; };
    setRibbon(0);
    const c0 = st.camP;
    if (reducedMotion) {
      setRibbon(1);
      await crossfade(() => { st.camP = st.playerP = st.target = p1; resetHistory(playerZ(p1)); });
      return;
    }
    const ease = (t) => (t < 1 ? 1 - Math.pow(1 - t, 2.2) : 1);
    const invEase = (u) => 1 - Math.pow(1 - Math.min(1, u), 1 / 2.2);
    st.sideCurve = curve;
    st.sideT = 0;
    st.target = p1;
    const hu = P.headUniforms;
    if (kind === 'close') {
      // Near miss: a short lens punch and a hot headlight as it squeezes past the jam.
      tween(R.glide * 0.7, (e, k) => {
        const punch = Math.sin(Math.PI * Math.min(1, k / 0.75));
        st.fovKick = 7 * punch * (k < 0.75 ? 1 : 0);
        hu.uBoost.value = 1 + 0.6 * punch * (k < 0.75 ? 1 : 0);
      }, (t) => t).then(() => { st.fovKick = 0; hu.uBoost.value = 1; });
    } else if (kind === 'alley') {
      tween(R.build + 200, (e, k) => { hu.uBoost.value = 1 - 0.3 * Math.sin(Math.PI * k); }, (t) => t)
        .then(() => { hu.uBoost.value = 1; });
    } else if (kind === 'secret') {
      // Lift-off: violet flash, the headlight turns white-violet, sparkles, the camera rises with it.
      const H = curve.points.reduce((m, q) => Math.max(m, q.y), -1e9) - Math.max(curve.points[0].y, curve.points[curve.points.length - 1].y);
      writeSparks(curve, R.build, invEase);
      writePylons(curve, range);
      st.burst = 0;
      overlay.uniforms.uWhiteColor.value.copy(SKYWAY);
      const total = R.glide + 500;
      tween(total, (e, k) => {
        const ms = k * total;
        st.burst = ms / 1000;
        const flash = ms < 90 ? ms / 90 : Math.exp(-(ms - 90) / 220);
        overlay.uniforms.uWhiteAmt.value = 0.22 * flash;
        st.rise = H * 0.65 * Math.pow(Math.sin(Math.PI * Math.min(1, ms / R.glide)), 0.8);
        const on = ms < R.build ? 1 : Math.max(0, 1 - (ms - R.build) / 400);
        hu.uColor.value.copy(P.amber).lerp(SKYWAY, on * 0.85);
        hu.uBoost.value = 1 + 0.8 * on;
      }, (t) => t).then(() => {
        st.burst = -1; st.rise = 0;
        overlay.uniforms.uWhiteAmt.value = 0;
        overlay.uniforms.uWhiteColor.value.copy(WARM_WHITE);
        hu.uColor.value.copy(P.amber);
        hu.uBoost.value = 1;
      });
    }
    // Camera glides on after the headlight (resolves when the road is built).
    st.driving++;
    tween(R.glide, (e) => { st.camP = c0 + (p1 - c0) * e; }).then(() => { st.driving--; });
    await tween(R.build, (e) => { st.sideT = e; setRibbon(e); }, ease);
    st.playerP = p1;
    st.sideCurve = null;
  }

  function deadEnd() {
    P.sign.visible = true;
    const mat = P.sign.material;
    tween(300, (e, k) => {
      st.brake = Math.sin(Math.PI * k) * (reducedMotion ? 0 : 1);
      P.headUniforms.uBoost.value = 1 - 0.45 * Math.sin(Math.PI * k);
    }, (t) => t);
    return tween(reducedMotion ? 900 : 760, (e, k) => {
      const pop = k < 0.2 ? easeOut(k / 0.2) * 1.12 : k < 0.3 ? 1.12 - 0.12 * (k - 0.2) / 0.1 : 1;
      st.signPop = reducedMotion ? 1 : pop;
      mat.opacity = k < 0.7 ? Math.min(1, k / 0.1) : 1 - (k - 0.7) / 0.3;
    }, (t) => t).then(() => { P.sign.visible = false; st.brake = 0; });
  }

  // Caught: brake lights close in, your gold light turns red, and the camera rises until you're lost in the jam.
  async function gridlock() {
    const d = reducedMotion ? 300 : 900;
    const gold = P.amber.clone();
    const red = S.uRed.value.clone();
    if (!reducedMotion) {
      tween(2600, (e) => { st.rise = 16 * e; }, easeOut);
    }
    await tween(d, (e) => {
      st.flood = e;
      st.red = 0.9 * e;
      P.headUniforms.uColor.value.copy(gold).lerp(red, e);
      P.headUniforms.uBoost.value = 1 - 0.35 * e;
    }, easeOut);
  }

  // Undo gridlock or sunrise smoothly (the tour flows on from them instead of cutting).
  function recover(ms = 700) {
    const r0 = st.red, f0 = st.flood, rise0 = st.rise, e0 = st.escape;
    const c0 = P.headUniforms.uColor.value.clone();
    return tween(reducedMotion ? 1 : ms, (e) => {
      st.red = r0 * (1 - e); st.flood = f0 * (1 - e); st.rise = rise0 * (1 - e); st.escape = e0 * (1 - e);
      P.headUniforms.uColor.value.copy(c0).lerp(P.amber, e);
      P.headUniforms.uBoost.value = 1;
    }, easeOut);
  }

  // An answer nobody gave: a short swerve into the barrier, a jolt and a white knock. Back on the road in under a second.
  function crash() {
    P.sign.visible = false;
    if (reducedMotion) {
      return tween(240, (e, k) => { P.headUniforms.uBoost.value = 1 - 0.5 * Math.sin(Math.PI * k); }, (t) => t)
        .then(() => { P.headUniforms.uBoost.value = 1; });
    }
    return tween(700, (e, k) => {
      const hit = k < 0.18 ? k / 0.18 : Math.exp(-(k - 0.18) * 6);
      st.brake = 2.2 * hit;
      st.fovKick = -5 * hit + 2.5 * Math.sin(k * 40) * Math.exp(-k * 6);
      overlay.uniforms.uWhiteAmt.value = k < 0.22 ? 0.16 * Math.sin(Math.PI * k / 0.22) : 0;
      P.headUniforms.uBoost.value = 1 - 0.6 * hit + (k > 0.3 && k < 0.42 ? -0.3 : 0);
    }, (t) => t).then(() => {
      st.brake = 0; st.fovKick = 0;
      overlay.uniforms.uWhiteAmt.value = 0;
      P.headUniforms.uBoost.value = 1;
    });
  }

  async function escape() {
    if (st.camP < 0.999 || st.playerP < 0.999) await goToDistrict(5);
    if (reducedMotion) {
      await tween(600, (e) => { st.escape = e; P.headUniforms.uBoost.value = 1 + 0.6 * e; });
      return;
    }
    await tween(2600, (e, k) => {
      st.escape = e;
      st.rise = 24 * e;
      P.headUniforms.uBoost.value = 1 + 0.7 * e;
      P.ribbonUniforms.uRibbonGlow.value = 1 + 0.5 * e;
      overlay.uniforms.uWhiteAmt.value = 0.28 * Math.sin(Math.PI * clamp01(k / 0.55)) * (k < 0.55 ? 1 : 0);
    });
    overlay.uniforms.uWhiteAmt.value = 0;
  }

  function reset() {
    tweens.length = 0;
    Object.assign(st, { driving: 0, escape: 0, rise: 0, red: 0, flood: 0, brake: 0, sideCurve: null, segments: 0, ribbonV: 0, camP: 0, playerP: 0, target: 0, fovKick: 0, burst: -1 });
    P.rGeo.setDrawRange(0, 0);
    P.ribbonUniforms.uTip.value = 0;
    st.pylons = 0;
    P.pylons.visible = false;
    P.headUniforms.uColor.value.copy(P.amber);
    overlay.uniforms.uWhiteColor.value.copy(WARM_WHITE);
    P.headUniforms.uBoost.value = 1;
    P.ribbonUniforms.uRibbonGlow.value = 1;
    overlay.uniforms.uFade.value = 0;
    overlay.uniforms.uWhiteAmt.value = 0;
    P.sign.visible = false;
    resetHistory(PLAYER_Z[0]);
    poke();
  }

  const world = {
    get tier() { return tier; },
    get mode() { return st.mode; },
    districts: DISTRICT_IDS.slice(),
    setScroll(p) {
      const v = clamp01(Number(p) || 0);
      if (reducedMotion) {
        st.target = v;
        const stop = nearestStop(v);
        if (stop !== st.shownStop) {
          st.shownStop = stop;
          crossfade(() => { st.camP = st.playerP = stop / 5; resetHistory(playerZ(stop / 5)); });
        }
        return;
      }
      st.target = v;
      poke();
    },
    setPointer(nx, ny) {
      if (nx === null || nx === undefined || ny === null || ny === undefined) st.pointerNdc = null;
      else st.pointerNdc = new THREE.Vector2(Math.max(-1, Math.min(1, nx)), Math.max(-1, Math.min(1, ny)));
      poke();
    },
    goToDistrict,
    takeSideStreet,
    deadEnd,
    crash,
    recover,
    gridlock,
    escape,
    reset,
    setDim(on) { st.dimTarget = on ? 1 : 0; poke(); },
    /** Your car's light colour (a CSS hex). */
    setHeadColor(hex) {
      try { P.amber.set(hex); P.headUniforms.uColor.value.copy(P.amber); poke(); } catch { /* keep gold */ }
    },
    setPaused(on) {
      st.paused = !!on;
      if (st.paused) stop(); else poke();
    },
    setColorblind(on) {
      const c = on ? RED_CB : RED;
      S.uRed.value.copy(c);
      overlay.uniforms.uRedColor.value.copy(c);
      poke();
    },
    stats() {
      return { ...lastStats, tier, pixelRatio, trafficFraction, buildings: city.buildingCount, trafficPoints: jam.count + flow.count };
    },
    dispose() {
      st.disposed = true;
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      if (ro) ro.disconnect();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          const m = o.material;
          for (const k of Object.keys(m.uniforms || {})) { const v = m.uniforms[k].value; if (v && v.isTexture) v.dispose(); }
          if (m.map) m.map.dispose();
          m.dispose();
        }
      });
      [...city.textures, ...jam.textures, ...flow.textures, ...P.textures].forEach((t) => t.dispose());
      renderer.dispose();
    },
  };

  if (mode === 'game') world.goToDistrict(0, { instant: true });
  start();
  return world;
}
