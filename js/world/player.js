// The player: one amber headlight with a short trail, its beam on the road,
// the amber detour ribbon it builds, the dead-end sign and the gridlock flood.
import * as THREE from 'three';
import './setup.js';
import { FOG_PARS_V, FOG_V, FOG_PARS_F } from './glsl.js';
import { createRng } from './rng.js';

const AMBER = new THREE.Color('#F5B83D');
const SKYWAY = new THREE.Color('#C9B8FF');
// Road kinds, as stored in the ribbon's aKind attribute.
export const ROAD_KIND = { side: 0, close: 1, alley: 2, secret: 3 };
export const SPARKS = 240;
export const PYLONS = 48;
const TRAIL = 14;
export const RIBBON_SEGMENTS = 12;
export const RIBBON_SAMPLES = 48;

export function makePlayer(shared) {
  // ----- headlight + trail -----
  const n = TRAIL + 1;
  const pos = new Float32Array(n * 3);
  const info = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const k = i / TRAIL;
    info[i * 2] = i === 0 ? 3.4 : 1.25 * (1 - k * 0.75);
    info[i * 2 + 1] = i === 0 ? 1 : 0.55 * Math.pow(1 - k, 1.4);
  }
  const g = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(pos, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('position', posAttr);
  g.setAttribute('aInfo', new THREE.BufferAttribute(info, 2));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  const headUniforms = { uColor: { value: AMBER.clone() }, uBoost: { value: 1 } };
  const headMat = new THREE.ShaderMaterial({
    uniforms: { ...shared, ...headUniforms },
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec2 aInfo;
      uniform float uPixelScale;
      uniform float uBoost;
      varying float vAlpha;
      varying float vHead;
      ${FOG_PARS_V}
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float px = aInfo.x * (aInfo.y > 0.99 ? uBoost : 1.0) * uPixelScale / max(1.0, -mvPosition.z);
        gl_PointSize = clamp(px, aInfo.y > 0.99 ? 7.0 : 2.0, 96.0);
        vHead = aInfo.y > 0.99 ? 1.0 : 0.0;
        vAlpha = aInfo.y;
        ${FOG_V}
        vAlpha *= 1.0 - 0.7 * smoothstep(uFogNear, uFogFar * 1.4, vFogDepth);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uBoost;
      varying float vAlpha;
      varying float vHead;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        float core = 1.0 - smoothstep(0.1, 0.28, d);
        float halo = exp(-d * d * 4.5) * (0.5 + 0.3 * vHead);
        vec3 col = uColor * (core * 1.1 + halo) + vec3(1.0, 0.95, 0.85) * core * 0.55 * vHead;
        gl_FragColor = vec4(col * vAlpha, 1.0);
      }`,
  });
  const head = new THREE.Points(g, headMat);
  head.frustumCulled = false;
  head.renderOrder = 8;

  // ----- beam on the road -----
  const beamGeo = new THREE.PlaneGeometry(1, 1, 1, 1);
  beamGeo.rotateX(-Math.PI / 2);   // lies flat, +z forward after translate
  beamGeo.translate(0, 0, -0.5);
  const beamMat = new THREE.ShaderMaterial({
    uniforms: { ...shared, ...headUniforms },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      ${FOG_PARS_V}
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${FOG_V}
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uBoost;
      varying vec2 vUv;
      ${FOG_PARS_F}
      void main() {
        float along = vUv.y;               // 0 at the car, 1 far ahead
        float w = mix(0.18, 0.5, along);
        float x = abs(vUv.x - 0.5);
        float cone = 1.0 - smoothstep(w * 0.55, w, x);
        float fall = pow(1.0 - along, 1.6) * smoothstep(0.0, 0.08, along);
        float a = cone * fall * 0.32 * min(uBoost, 1.6);
        a *= 1.0 - fogAmount();
        gl_FragColor = vec4(uColor * a, 1.0);
      }`,
  });
  const beam = new THREE.Mesh(beamGeo, beamMat);
  beam.frustumCulled = false;
  beam.renderOrder = 6;
  beam.matrixAutoUpdate = false;

  // ----- ribbon (the detour road you build) -----
  const maxV = RIBBON_SEGMENTS * RIBBON_SAMPLES * 2;
  const rPos = new Float32Array(maxV * 3);
  const rUV = new Float32Array(maxV * 2);
  const rIdx = [];
  for (let s = 0; s < RIBBON_SEGMENTS; s++) {
    for (let i = 0; i < RIBBON_SAMPLES - 1; i++) {
      const a = (s * RIBBON_SAMPLES + i) * 2;
      rIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const rGeo = new THREE.BufferGeometry();
  const rPosAttr = new THREE.BufferAttribute(rPos, 3);
  const rUVAttr = new THREE.BufferAttribute(rUV, 2);
  const rKindAttr = new THREE.BufferAttribute(new Float32Array(maxV), 1);
  rGeo.setAttribute('position', rPosAttr);
  rGeo.setAttribute('aUV', rUVAttr);
  rGeo.setAttribute('aKind', rKindAttr);
  rGeo.setIndex(rIdx);
  rGeo.setDrawRange(0, 0);
  rGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  const ribbonUniforms = {
    uTip: { value: 0 }, uRibbonGlow: { value: 1 },
    uAmber: { value: AMBER.clone() }, uSkyway: { value: SKYWAY.clone() },
  };
  // One material draws all four road kinds; they differ in shape (set in world.js) and in pattern here,
  // so they stay distinct without relying on colour:
  //   side   smooth amber band
  //   close  bright rails with chevrons racing forward
  //   alley  narrow, dim, dashed centre line
  //   secret wide white-violet skyway with glowing rails and light pulses running along it
  const rMat = new THREE.ShaderMaterial({
    uniforms: { ...shared, ...ribbonUniforms },
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -4,
    vertexShader: /* glsl */ `
      attribute vec2 aUV;
      attribute float aKind;
      varying vec2 vUV;
      varying float vKind;
      ${FOG_PARS_V}
      void main() {
        vUV = aUV;
        vKind = aKind;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${FOG_V}
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uAmber;
      uniform vec3 uSkyway;
      uniform float uTip;
      uniform float uRibbonGlow;
      uniform float uTime;
      varying vec2 vUV;
      varying float vKind;
      ${FOG_PARS_F}
      void main() {
        if (vUV.y > uTip + 0.05) discard;   // the part of the road not built yet
        float x = abs(vUV.x);
        float edge = 1.0 - smoothstep(0.75, 1.0, x);
        float centre = 1.0 - smoothstep(0.0, 0.35, x);
        float behind = max(0.0, uTip - vUV.y);
        float tip = exp(-behind / 10.0);
        float a;
        vec3 col;
        float fogK = 0.75;
        if (vKind < 0.5) {
          a = edge * (0.55 + 0.25 * centre) * (0.7 + 0.5 * tip);
          col = uAmber * (0.8 + 0.6 * centre + 0.6 * tip);
        } else if (vKind < 1.5) {
          // close call: solid bright rails, forward chevrons streaming over a faint bed
          float rail = smoothstep(0.62, 0.8, x) * edge;
          float c = fract((vUV.y + x * 2.2) / 5.0 - uTime * 0.9);
          float chev = smoothstep(0.0, 0.08, c) * (1.0 - smoothstep(0.32, 0.42, c)) * (1.0 - smoothstep(0.55, 0.7, x));
          float streak = exp(-behind / 26.0);
          a = (rail * 0.95 + chev * (0.45 + 0.4 * streak) + 0.14 * edge) * (0.8 + 0.4 * tip);
          col = mix(uAmber, vec3(1.0, 0.56, 0.16), 0.55) * (0.9 + 0.5 * rail + 0.7 * tip);
        } else if (vKind < 2.5) {
          // back alley: thin, dim, a dashed line down the middle
          float dash = step(0.45, fract(vUV.y / 2.6)) * (1.0 - smoothstep(0.18, 0.34, x));
          float side = smoothstep(0.7, 0.85, x) * edge * 0.55;
          a = (0.28 * edge + dash * 0.75 + side) * (0.75 + 0.5 * tip);
          col = uAmber * vec3(0.92, 0.86, 0.78) * (0.75 + 0.5 * dash + 0.5 * tip);
          fogK = 0.85;
        } else {
          // secret skyway: glowing rails, a bright core, pulses of light running along it
          float rail = smoothstep(0.7, 0.86, x) * edge;
          float pulse = exp(-pow(fract(vUV.y / 16.0 - uTime * 0.7) - 0.5, 2.0) * 70.0);
          float shimmer = 0.5 + 0.5 * sin(vUV.y * 1.7 - uTime * 6.0);
          a = (0.4 * edge + 0.35 * centre + rail * 0.9 + pulse * 0.45 * edge) * (0.85 + 0.6 * tip);
          col = uSkyway * (0.9 + 0.5 * centre + 0.35 * shimmer * centre) + vec3(1.0) * (rail * 0.55 + pulse * 0.4 + tip * 0.5);
          fogK = 0.55;
        }
        a *= uRibbonGlow;
        a *= 1.0 - fogK * fogAmount();
        gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
      }`,
  });
  const ribbon = new THREE.Mesh(rGeo, rMat);
  ribbon.frustumCulled = false;
  ribbon.renderOrder = 6;

  // ----- dead-end sign -----
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#191B24';
  roundRect(ctx, 10, 10, 108, 108, 16); ctx.fill();
  ctx.lineWidth = 9; ctx.strokeStyle = '#F2C94C';
  roundRect(ctx, 10, 10, 108, 108, 16); ctx.stroke();
  ctx.fillStyle = '#EEF0F6';
  ctx.fillRect(56, 44, 16, 52);     // the stem
  ctx.fillRect(34, 32, 60, 15);     // the bar it runs into
  const signTex = new THREE.CanvasTexture(cv);
  const sign = new THREE.Sprite(new THREE.SpriteMaterial({ map: signTex, transparent: true, depthTest: false, fog: false, opacity: 0 }));
  sign.renderOrder = 10;
  sign.scale.setScalar(0.001);
  sign.visible = false;

  // ----- gridlock flood -----
  const rng = createRng(911);
  const FN = 440;
  const fStart = new Float32Array(FN * 3);
  const fEnd = new Float32Array(FN * 3);
  const fSeed = new Float32Array(FN);
  for (let i = 0; i < FN; i += 2) {
    let sx, fz;
    do {
      sx = (rng.int(-4, 4)) * 3.4 + rng.range(-0.4, 0.4);
      fz = rng.range(-34, 40);
    } while (Math.abs(sx) < 2.6 && Math.abs(fz) < 5);
    const dir = fz >= 0 ? 1 : -1;
    const startF = fz + dir * rng.range(60, 160);
    const startS = sx * rng.range(1.5, 4);
    const sd = rng.next();
    for (const lat of [-0.35, 0.35]) {
      const j = i + (lat > 0 ? 1 : 0);
      fStart.set([startS + lat, 0.85, startF], j * 3);
      fEnd.set([sx + lat, 0.85, fz], j * 3);
      fSeed[j] = sd;
    }
  }
  const fGeo = new THREE.BufferGeometry();
  fGeo.setAttribute('position', new THREE.BufferAttribute(fEnd, 3));
  fGeo.setAttribute('aStart', new THREE.BufferAttribute(fStart, 3));
  fGeo.setAttribute('aSeed', new THREE.BufferAttribute(fSeed, 1));
  fGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  const floodUniforms = {
    uCenter: { value: new THREE.Vector3() },
    uFwd: { value: new THREE.Vector3(0, 0, -1) },
    uSide: { value: new THREE.Vector3(1, 0, 0) },
    uFloodAmt: { value: 0 },
  };
  const fMat = new THREE.ShaderMaterial({
    uniforms: { ...shared, ...floodUniforms },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 aStart;
      attribute float aSeed;
      uniform vec3 uCenter, uFwd, uSide;
      uniform float uFloodAmt;
      uniform float uPointSize, uPixelScale;
      uniform vec3 uRed;
      varying vec3 vColor;
      varying float vAlpha;
      ${FOG_PARS_V}
      void main() {
        float e = clamp((uFloodAmt - aSeed * 0.35) / 0.65, 0.0, 1.0);
        e = 1.0 - pow(1.0 - e, 3.0);
        vec3 l = mix(aStart, position, e);
        vec3 up = normalize(cross(uSide, uFwd));
        vec3 wp = uCenter + uSide * l.x + up * l.y + uFwd * l.z;
        vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float px = uPointSize * uPixelScale / max(1.0, -mvPosition.z);
        gl_PointSize = clamp(px, 1.6, 48.0);
        vColor = uRed;
        ${FOG_V}
        vAlpha = smoothstep(0.0, 0.25, e) * (1.0 - 0.6 * smoothstep(uFogNear, uFogFar, vFogDepth)) * step(0.001, uFloodAmt);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        float core = 1.0 - smoothstep(0.12, 0.3, d);
        float halo = exp(-d * d * 5.0) * 0.6;
        gl_FragColor = vec4((vColor * (core + halo) + core * 0.3) * vAlpha, 1.0);
      }`,
  });
  const flood = new THREE.Points(fGeo, fMat);
  flood.frustumCulled = false;
  flood.renderOrder = 7;
  flood.visible = false;

  // ----- skyway sparkles (secret road) -----
  // Positions, velocities and birth times are written by world.js when a secret road opens.
  const sGeo = new THREE.BufferGeometry();
  const sPosAttr = new THREE.BufferAttribute(new Float32Array(SPARKS * 3), 3);
  const sVelAttr = new THREE.BufferAttribute(new Float32Array(SPARKS * 3), 3);
  const sInfoAttr = new THREE.BufferAttribute(new Float32Array(SPARKS * 3), 3); // birth (s), life (s), seed
  sGeo.setAttribute('position', sPosAttr);
  sGeo.setAttribute('aVel', sVelAttr);
  sGeo.setAttribute('aInfo', sInfoAttr);
  sGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  const sparkUniforms = { uBurst: { value: -1 }, uSparkColor: { value: SKYWAY.clone() } };
  const sMat = new THREE.ShaderMaterial({
    uniforms: { uPixelScale: shared.uPixelScale, ...sparkUniforms },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 aVel;
      attribute vec3 aInfo;
      uniform float uBurst, uPixelScale;
      varying float vAlpha;
      varying float vWhite;
      void main() {
        float age = uBurst - aInfo.x;
        float k = age / aInfo.y;
        vec3 p = position + aVel * (age - 0.35 * age * age) + vec3(0.0, -2.5 * age * age, 0.0);
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        float twinkle = 0.65 + 0.35 * sin(age * 30.0 + aInfo.z * 40.0);
        float live = step(0.0, age) * (1.0 - step(1.0, k));
        vAlpha = live * (1.0 - k * k) * twinkle;
        vWhite = aInfo.z;
        float px = (1.5 + 2.4 * aInfo.z) * (1.0 - 0.5 * k) * uPixelScale / max(1.0, -mvPosition.z);
        gl_PointSize = live * clamp(px, 2.5, 40.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uSparkColor;
      varying float vAlpha;
      varying float vWhite;
      void main() {
        vec2 q = gl_PointCoord - 0.5;
        float d = length(q) * 2.0;
        if (d > 1.0) discard;
        // four-point star: a bright core with thin cross flares
        float core = 1.0 - smoothstep(0.0, 0.3, d);
        float flare = (exp(-abs(q.x) * 40.0) + exp(-abs(q.y) * 40.0)) * (1.0 - d);
        float halo = exp(-d * d * 6.0) * 0.4;
        vec3 col = mix(uSparkColor, vec3(1.0), 0.35 + 0.5 * vWhite);
        gl_FragColor = vec4(col * (core + flare * 0.8 + halo) * vAlpha, 1.0);
      }`,
  });
  // ----- skyway pylons: thin light columns that drop from a secret road to the street as it is built -----
  const yPos = new Float32Array(PYLONS * 4 * 3);
  const yInfo = new Float32Array(PYLONS * 4 * 2); // x: 0 bottom .. 1 top, y: ribbon v where the column hangs
  const yIdx = [];
  for (let i = 0; i < PYLONS; i++) {
    const a = i * 4;
    yIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const yGeo = new THREE.BufferGeometry();
  const yPosAttr = new THREE.BufferAttribute(yPos, 3);
  const yInfoAttr = new THREE.BufferAttribute(yInfo, 2);
  yGeo.setAttribute('position', yPosAttr);
  yGeo.setAttribute('aInfo', yInfoAttr);
  yGeo.setIndex(yIdx);
  yGeo.setDrawRange(0, 0);
  yGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  const yMat = new THREE.ShaderMaterial({
    uniforms: { ...shared, ...ribbonUniforms },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute vec2 aInfo;
      varying vec2 vInfo;
      ${FOG_PARS_V}
      void main() {
        vInfo = aInfo;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        ${FOG_V}
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uSkyway;
      uniform float uTip;
      uniform float uTime;
      varying vec2 vInfo;
      ${FOG_PARS_F}
      void main() {
        float grown = clamp((uTip - vInfo.y) / 14.0, 0.0, 1.0);   // drops from the deck as the head passes
        if (vInfo.x < 1.0 - grown) discard;
        float h = vInfo.x;
        float a = (0.06 + 0.5 * h * h) * (0.85 + 0.15 * sin(uTime * 3.0 + vInfo.y));
        a *= (1.0 - 0.6 * fogAmount()) * smoothstep(12.0, 40.0, vFogDepth);   // no glaring bar right at the lens
        gl_FragColor = vec4(mix(uSkyway, vec3(1.0), 0.25 * h) * a, 1.0);
      }`,
  });
  const pylons = new THREE.Mesh(yGeo, yMat);
  pylons.frustumCulled = false;
  pylons.renderOrder = 5;
  pylons.visible = false;

  const sparks = new THREE.Points(sGeo, sMat);
  sparks.frustumCulled = false;
  sparks.renderOrder = 9;
  sparks.visible = false;

  return {
    head, beam, ribbon, sign, flood, sparks, pylons, amber: AMBER,
    headUniforms, ribbonUniforms, floodUniforms, sparkUniforms,
    posAttr, rPosAttr, rUVAttr, rKindAttr, rGeo, sPosAttr, sVelAttr, sInfoAttr, yGeo, yPosAttr, yInfoAttr,
    textures: [signTex],
  };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
