// Materials for the close-up road. Everything shares one set of uniforms: the bend of the road,
// the fog, the street lamps, your headlights and the red glow of whatever is stopped ahead.
import * as THREE from 'three';
import '../world/setup.js';

/** Distance between street lamps, and where their heads hang. */
export const LAMP = { gap: 36, x: 7.2, y: 8.2 };
export const DECK = 8.4; // half the width of the bridge

export const makeUniforms = () => ({
  uTime: { value: 0 },
  uCam: { value: new THREE.Vector3() },
  uBend: { value: new THREE.Vector2() },
  uFog: { value: new THREE.Color() },
  uFogNear: { value: 40 },
  uFogFar: { value: 330 },
  uSkyTop: { value: new THREE.Color() },
  uSkyMid: { value: new THREE.Color() },
  uHorizon: { value: new THREE.Color() },
  uLamp: { value: new THREE.Color('#ffd9a0') },
  uCar: { value: new THREE.Vector3() },
  uCarDir: { value: new THREE.Vector2(0, -1) },
  uHead: { value: 1 },
  uTail: { value: 0.5 },
  uRed: { value: new THREE.Color('#ff2a35') },
  uJam: { value: new THREE.Vector4(0, 0, -9999, 0) }, // x, road height, z of the nearest stopped row, brightness
  uChase: { value: new THREE.Vector3(0, 0, 0) }, // headlights of something behind you: x, z of its nose, brightness
  uFlash: { value: 0 },
  uSun: { value: 0 },
  uPx: { value: 800 },
  uGround: { value: new THREE.Vector2() }, // height of the road under your car, and how it climbs ahead
  uEnd: { value: -1e7 }, // things made with their own uEnd stop here
  uGap: { value: new THREE.Vector2(1e7, 1e7) }, // a hole in the left-hand edge, from z to z
});

/** The road bends away from the camera, so a straight road reads as a real one. Same sum in stage.js. */
export const BEND = /* glsl */ `
uniform vec3 uCam; uniform vec2 uBend;
vec3 bend(vec3 p) { float d = max(0.0, uCam.z - p.z - 14.0); p.xy += uBend * d * d; return p; }`;

const COMMON = /* glsl */ `
precision highp float;
uniform vec3 uCam, uFog, uSkyTop, uSkyMid, uHorizon, uLamp, uCar, uRed;
uniform vec2 uCarDir; uniform vec4 uJam; uniform vec3 uChase;
uniform float uTime, uFogNear, uFogFar, uHead, uTail, uFlash, uSun, uEnd; uniform vec2 uGround, uGap;
const float GAP = ${LAMP.gap.toFixed(1)}; const float LX = ${LAMP.x.toFixed(1)}; const float LY = ${LAMP.y.toFixed(1)};
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float lampDz(float z) { return (fract(z / GAP + 0.5) - 0.5) * GAP; }
// Light arriving from the lamps either side.
vec3 lampLight(vec3 p, vec3 n) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec3 L = vec3((i == 0 ? -LX : LX) - p.x, LY - p.y, -lampDz(p.z));
    float d2 = dot(L, L);
    sum += uLamp * max(0.0, dot(n, L) / sqrt(d2) * 0.85 + 0.15) / (1.0 + d2 * 0.022);
  }
  return sum * 1.25 * (1.0 - uSun * 0.7);
}
// Your headlights: two soft cones ahead of the car.
float headLight(vec3 p) {
  vec2 r = p.xz - uCar.xz; float f = dot(r, uCarDir) - 2.0; float l = dot(r, vec2(-uCarDir.y, uCarDir.x));
  float w = 0.9 + f * 0.2;
  float c = exp(-pow((l - 0.6) / w, 2.0)) + exp(-pow((l + 0.6) / w, 2.0));
  return uHead * c * smoothstep(0.0, 2.5, f) * exp(-f * 0.045) * exp(-max(0.0, p.y - uGround.x - uGround.y * f - 0.6 - f * 0.04) * 1.1);
}
// Red light spilling back from stopped traffic.
float jamLight(vec3 p) { float d = p.z - uJam.z; return uJam.w * exp(-abs(d) * 0.06) * step(-60.0, d) * exp(-max(0.0, abs(p.x - uJam.x) - 9.0) * 0.3); }
// Headlights coming up behind you, two hard-edged cones.
float chaseLight(vec3 p) {
  if (uChase.z < 0.001) return 0.0; float d = uChase.y - p.z; float l = abs(p.x - uChase.x) - 0.75; float w = 1.0 + max(0.0, d) * 0.16;
  return uChase.z * exp(-pow(max(0.0, l) / w, 2.0)) * smoothstep(-0.2, 1.6, d) * exp(-max(0.0, d) * 0.045) * exp(-max(0.0, p.y - 2.6) * 0.8);
}
vec3 skyAt(vec3 r) {
  float h = max(0.0, r.y);
  vec3 c = mix(uHorizon, uSkyMid, smoothstep(0.0, 0.16, h));
  return mix(c, uSkyTop, smoothstep(0.1, 0.6, h));
}
// What a shiny surface sees: the sky, and each lamp head sliding over it.
vec3 mirrorOf(vec3 p, vec3 r, float rough) {
  vec3 c = skyAt(r) * 0.8;
  if (r.y > 0.02) {
    vec3 q = p + r * ((LY - p.y) / r.y);
    float dx = min(abs(q.x - LX), abs(q.x + LX));
    float dz = lampDz(q.z);
    float reach = exp(-length(q.xz - p.xz) * 0.02);
    c += uLamp * 2.6 * exp(-dx * dx / (0.25 + rough * 4.0) - dz * dz / (1.2 + rough * 26.0)) * reach * (1.0 - uSun * 0.6);
  }
  return c;
}
// The look of the film: deeper shadows, a soft shoulder on the lights, colours held.
vec3 grade(vec3 c) { c = max(c, 0.0); float l = dot(c, vec3(0.3, 0.59, 0.11)); c = mix(vec3(l), c, 1.22); c = max(c, 0.0); c = c * (1.0 + c * 0.55) / (1.0 + c * 0.62); return c * smoothstep(-0.12, 0.22, l + 0.06); }
vec3 fogged(vec3 c, float d) { return mix(c, uFog, smoothstep(uFogNear, uFogFar, d)); }`;

/**
 * Solid things. Geometry carries: color, and aMat = (light channel, gloss, painted).
 * Light channels: 0 none, 1 tail lights, 2 headlights, 3 indicators, 4 always lit.
 */
export function solid(U, { instanced = false, own = {}, transparent = false } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uTint: { value: new THREE.Color('#F5B83D') }, uLit: { value: new THREE.Vector4(0.5, 1, 0, 1) }, uOpacity: { value: 1 }, uFill: { value: 0 }, ...own },
    defines: instanced ? { MANY: 1 } : {},
    transparent,
    vertexShader: /* glsl */ `
      ${BEND}
      attribute vec3 color; attribute vec3 aMat;
      varying vec3 vP, vN, vC, vM, vT; varying float vD;
      uniform vec3 uTint;
      void main() {
        #ifdef MANY
          mat4 m = modelMatrix * instanceMatrix; vT = instanceColor;
        #else
          mat4 m = modelMatrix; vT = uTint;
        #endif
        vec4 w = m * vec4(position, 1.0);
        vP = w.xyz; vN = normalize(mat3(m) * normal); vC = color; vM = aMat;
        vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z;
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON}
      uniform vec4 uLit; uniform float uOpacity, uFill;
      varying vec3 vP, vN, vC, vM, vT; varying float vD;
      void main() {
        if (vP.z < uEnd || (vP.x < 0.0 && vP.z < uGap.x && vP.z > uGap.y)) discard;
        vec3 n = normalize(vN); vec3 v = normalize(vP - uCam);
        if (dot(n, v) > 0.0) n = -n;
        vec3 base = mix(vC, vC * vT, step(0.5, vM.z));
        vec3 amb = mix(uFog * 0.55, uSkyMid * 0.9 + 0.05, n.y * 0.5 + 0.5) + vec3(0.05, 0.05, 0.08);
        vec3 light = amb + lampLight(vP, n) + vec3(1.0, 0.95, 0.85) * headLight(vP) * (0.4 + 0.6 * max(0.0, dot(n, vec3(-uCarDir.x, 0.0, -uCarDir.y)))) * 1.6
          + uFill * vec3(0.95, 0.9, 1.0) * max(0.0, dot(n, normalize(vec3(-0.35, 0.75, 0.6))))
          + uRed * jamLight(vP) * (0.35 + 0.65 * max(0.0, n.z)) * 1.1 + vec3(1.0, 0.95, 0.82) * chaseLight(vP) * (0.18 + 1.5 * max(0.0, n.z)) + uFlash;
        vec3 c = base * light;
        float fres = pow(1.0 - max(0.0, -dot(n, v)), 4.0);
        c += mirrorOf(vP, reflect(v, n), 0.35 - vM.y * 0.3) * vM.y * mix(0.3, 1.0, fres);
        // the glow of the skyline along the edges of anything polished, and a soft roll-off on painted panels
        c += (uHorizon * 1.1 + uSkyMid * 0.5) * mix(1.0, 0.2, vM.z) * pow(1.0 - max(0.0, -dot(n, v)), 2.6) * smoothstep(0.3, 0.7, vM.y) * (0.35 + 0.65 * max(0.0, n.y + 0.4));
        c *= mix(1.0, 0.62 + 0.38 * smoothstep(-0.5, 0.75, n.y), step(0.5, vM.z));
        float ch = floor(vM.x + 0.5);
        if (ch > 0.5) {
          float on = ch < 1.5 ? uLit.x : ch < 2.5 ? uLit.y : ch < 3.5 ? uLit.z : uLit.w;
          c = mix(c * 0.6, base * (0.6 + 1.5 * on) + max(0.0, on - 0.7) * (ch > 3.5 ? 0.0 : 0.35), clamp(on * 2.0, 0.0, 1.0));
        }
        gl_FragColor = vec4(grade(fogged(c, vD)), uOpacity);
      }`,
  });
}

/** The road deck: wet tarmac, lane paint, lamp and brake-light streaks. Position is in the world; x is across. */
export function roadMaterial(U, own = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uLanes: { value: 1 }, uWet: { value: 0.82 }, uWord: { value: new THREE.Vector3() }, uHalf: { value: DECK }, ...own },
    vertexShader: /* glsl */ `
      ${BEND}
      attribute float aX;
      varying vec3 vP; varying float vX, vD;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vX = aX;
        vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON}
      uniform float uLanes, uWet, uHalf; uniform vec3 uWord;
      varying vec3 vP; varying float vX, vD;
      float line(float x, float at, float w) { float a = fwidth(x) + 0.004; return 1.0 - smoothstep(w - a, w + a, abs(x - at)); }
      void main() {
        if (vP.z < uEnd) discard;
        vec3 v = normalize(vP - uCam);
        float grain = noise(vP.xz * 9.0), blot = noise(vP.xz * vec2(0.55, 0.12));
        float worn = 0.9 + 0.2 * noise(vec2(vX * 3.0, vP.z * 0.05));
        vec3 base = vec3(0.075, 0.08, 0.105) * (0.75 + 0.5 * grain * smoothstep(40.0, 4.0, vD)) * worn;
        // paint
        float dash = smoothstep(0.0, 0.04, fract(vP.z / 9.0)) * (1.0 - smoothstep(0.40, 0.44, fract(vP.z / 9.0)));
        float paint = 0.0;
        if (uLanes > 0.5) {
          paint = max(max(line(vX, -3.6, 0.075), line(vX, 0.0, 0.075)), line(vX, 3.6, 0.075)) * dash;
          paint = max(paint, max(line(vX, -7.25, 0.1), line(vX, 7.25, 0.1)));
        } else paint = max(line(abs(vX), uHalf - 0.45, 0.09), uLanes < -0.5 ? line(vX, 0.0, 0.075) * dash : 0.0);
        paint *= 0.8 + 0.2 * grain;
        paint *= 1.0 - uWord.z * smoothstep(uWord.x - 0.8, uWord.x + 0.4, vP.z) * smoothstep(uWord.y + 0.8, uWord.y - 0.4, vP.z) * step(abs(vX), 5.5); // no lane lines through the word
        base = mix(base, vec3(0.8, 0.8, 0.76), paint * 0.85);
        // joints in the bridge every 18 m
        base *= 1.0 - 0.65 * line(fract(vP.z / 18.0) * 18.0, 9.0, 0.07) * smoothstep(90.0, 20.0, vD);
        vec3 n = vec3(0.0, 1.0, 0.0);
        vec3 light = mix(uFog * 0.5, uSkyMid, 0.7) * 0.8 + 0.035 + lampLight(vP, n) + vec3(1.0, 0.93, 0.8) * headLight(vP) * 2.6 + uRed * jamLight(vP) * 1.2 + vec3(1.0, 0.95, 0.82) * chaseLight(vP) * 1.9 + uFlash;
        vec3 c = base * light;
        // reflections, stretched towards you the way a wet road does it
        float wet = uWet * (0.35 + 0.65 * smoothstep(0.25, 0.7, blot)) * (1.0 - paint * 0.5);
        float rip = (noise(vP.xz * vec2(2.6, 1.1)) - 0.5) * 0.05;
        vec3 r = normalize(vec3(v.x + rip, max(0.02, -v.y), v.z));
        float fres = 0.1 + 0.9 * pow(1.0 - r.y, 4.0);
        c += mirrorOf(vP, r, 1.0) * wet * fres * 0.75;
        // brake lights of the row ahead
        float dz = vP.z - uJam.z;
        if (uJam.w > 0.001 && dz > 0.0) {
          vec3 q = vP + r * (dz / max(0.05, -r.z));
          float lane = (fract((q.x - uJam.x + 7.2) / 3.6) - 0.5) * 3.6;
          float lamps = exp(-pow((abs(lane) - 0.72) * 2.6, 2.0)) * step(abs(q.x - uJam.x), 7.4);
          c += uRed * uJam.w * lamps * exp(-pow((q.y - uJam.y - 0.8) * 0.75, 2.0)) * wet * 1.5 * exp(-dz * 0.012) * smoothstep(0.0, 2.6, dz);
        }
        // your own tail lights on the road behind you
        vec2 rel = vec2(vP.x - uCar.x, vP.z - uCar.z - 2.1);
        float own = (exp(-pow((rel.x - 0.72) * 2.4, 2.0)) + exp(-pow((rel.x + 0.72) * 2.4, 2.0))) * smoothstep(-0.2, 0.5, rel.y) * exp(-max(0.0, rel.y) * 0.42);
        c += uRed * own * uTail * (0.18 + 0.5 * wet) * exp(-max(0.0, uCar.y - uGround.x));
        // the shadow under the car
        vec2 sh = abs(vP.xz - uCar.xz) - vec2(0.75, 1.85);
        c *= 1.0 - 0.75 * exp(-pow(max(0.0, max(sh.x, sh.y)) * 3.4, 2.0)) * exp(-max(0.0, uCar.y - uGround.x) * 0.7) * step(-0.1, uCar.y - vP.y + 0.3);
        gl_FragColor = vec4(grade(fogged(c, vD)), 1.0);
      }`,
  });
}

/** Towers with lit windows. Instanced boxes standing in the water; `flip` draws their reflection. */
export function towerMaterial(U, { flip = false, own = {} } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uRock: { value: 0 }, uSpan: { value: 900 }, uShift: { value: 60 }, ...own },
    side: flip ? THREE.BackSide : THREE.FrontSide,
    vertexShader: /* glsl */ `
      ${BEND}
      attribute vec4 aPlace; attribute vec4 aSize; uniform float uSpan, uShift;
      varying vec3 vL, vN; varying vec4 vS; varying float vD, vUp;
      void main() {
        // each tower comes round again far ahead once it's behind you
        float z = uCam.z + uShift - mod(uCam.z + uShift - aPlace.z, uSpan);
        vec3 p = position * aSize.xyz; vL = p; vN = normal; vS = vec4(aSize.xyz, aSize.w);
        vec3 w = vec3(aPlace.x + p.x, p.y, z + p.z); vUp = p.y;
        w.y = ${flip ? '-14.0 - w.y' : '-14.0 + w.y'};
        vec4 v = viewMatrix * vec4(bend(w), 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      ${COMMON}
      varying vec3 vL, vN; varying vec4 vS; varying float vD, vUp; uniform float uRock;
      void main() {
        vec3 n = abs(vN); float seed = vS.w;
        vec2 uv = n.y > 0.5 ? vec2(0.0) : vec2(n.x > 0.5 ? vL.z : vL.x, vL.y);
        vec3 wall = mix(uFog * 0.32, uSkyMid * 0.55, vUp / 120.0) * (n.x > 0.5 ? 0.8 : 1.0);
        vec3 c = wall;
        if (uRock > 0.5) { // desert rock, in bands
          float band = noise(vec2(vUp * 0.35, seed * 9.0)) * 0.6 + noise(vec2(vUp * 1.3, uv.x * 0.15)) * 0.4;
          c = mix(vec3(0.34, 0.12, 0.09), vec3(0.78, 0.36, 0.2), band) * (n.x > 0.5 ? 0.55 : 0.85) * (0.6 + uHorizon * 0.7);
        } else if (n.y < 0.5) {
          vec2 cell = vec2(2.6 + seed * 1.4, 3.4); vec2 id = floor(uv / cell); vec2 f = fract(uv / cell);
          float r = hash(id + seed * 91.7); float floorLit = step(0.86, hash(vec2(id.y, seed * 17.0)));
          float on = step(0.66 - floorLit * 0.4, r);
          float win = smoothstep(0.12, 0.2, f.x) * smoothstep(0.88, 0.8, f.x) * smoothstep(0.2, 0.28, f.y) * smoothstep(0.86, 0.78, f.y);
          vec3 tone = mix(vec3(1.0, 0.72, 0.38), mix(vec3(0.62, 0.78, 1.0), vec3(1.0, 0.9, 0.7), step(0.5, fract(r * 17.0))), step(0.62, seed));
          float far = smoothstep(120.0, 520.0, vD);
          c += tone * on * mix(win, 0.42, far) * (0.35 + 0.75 * fract(r * 31.0)) * (1.0 - uSun * 0.7);
          // a coloured strip up the corner of some of them
          float edge = step(0.72, fract(seed * 7.3)) * smoothstep(0.9, 0.2, vS.x * 0.5 - abs(vL.x)) * step(0.5, n.z);
          c += mix(vec3(1.0, 0.2, 0.35), vec3(0.2, 0.75, 1.0), step(0.5, fract(seed * 13.7))) * edge * 0.9;
        }
        float mist = exp(-max(0.0, vUp) * 0.03);
        c = mix(c, uFog, mist * 0.55);
        ${flip ? 'c *= 0.55;' : ''}
        gl_FragColor = vec4(grade(mix(c, uFog, smoothstep(uFogNear * 3.0, uFogFar * 2.4, vD) * 0.9)), 1.0);
      }`,
  });
}

/** Dark water under the bridge: mostly see-through to the upside-down city, broken up by ripples. */
export function waterMaterial(U) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uSand: { value: 0 } }, transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `
      ${BEND}
      varying vec3 vP; varying float vD;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z; gl_Position = projectionMatrix * v; }`,
    fragmentShader: /* glsl */ `
      ${COMMON}
      varying vec3 vP; varying float vD; uniform float uSand;
      void main() {
        if (uSand > 0.5) { float d = noise(vP.xz * vec2(0.03, 0.05)) * 0.7 + noise(vP.xz * vec2(0.5, 0.16)) * 0.3; gl_FragColor = vec4(grade(fogged(mix(vec3(0.3, 0.12, 0.09), vec3(0.86, 0.45, 0.24), d) * (0.5 + uHorizon * 0.6), vD)), 1.0); return; }
        float r = noise(vec2(vP.x * 0.12, vP.z * 0.5 + uTime * 0.7)) * 0.6 + noise(vec2(vP.x * 0.4 - uTime * 0.4, vP.z * 1.6)) * 0.4;
        vec3 c = mix(uFog * 0.35, uHorizon * 0.7, r * 0.5);
        c += uLamp * pow(r, 9.0) * 0.6;
        float a = 0.5 + 0.42 * smoothstep(0.35, 0.65, r);
        gl_FragColor = vec4(grade(fogged(c, vD * 0.6)), a);
      }`,
  });
}

export function skyMaterial(U) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uStars: { value: 0 } }, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: 'varying vec3 vR; void main() { vR = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); }',
    fragmentShader: /* glsl */ `
      ${COMMON}
      varying vec3 vR; uniform float uStars;
      void main() {
        vec3 r = normalize(vR);
        vec3 c = skyAt(r);
        vec2 g = floor(r.xy / max(0.2, -r.z) * 90.0);
        float s = hash(g); vec2 f = fract(r.xy / max(0.2, -r.z) * 90.0) - 0.5;
        c += step(0.985 - 0.03 * uStars, s) * exp(-dot(f, f) * 40.0) * mix(smoothstep(0.08, 0.35, r.y), 1.0, uStars) * (0.5 + 0.5 * sin(uTime * 2.0 + s * 900.0)) * (1.0 - uSun);
        float cloud = noise(vec2(r.x / max(0.12, r.y + 0.1) * 1.2 + uTime * 0.01, 2.0 / (r.y + 0.12)));
        c += uHorizon * smoothstep(0.55, 0.95, cloud) * 0.25 * smoothstep(0.5, 0.05, r.y);
        // the sun you're driving towards at the end
        vec3 S = normalize(vec3(0.0, 0.02 + 0.05 * uSun, -1.0)); float d = max(0.0, dot(r, S));
        c += uSun * (vec3(1.0, 0.72, 0.36) * pow(d, 60.0) * 0.9 + vec3(1.0, 0.92, 0.7) * smoothstep(0.9975, 0.9985, d));
        if (uStars > 0.5) { vec2 q = r.xy / max(0.2, -r.z); float neb = noise(q * 2.2 + 3.0) * 0.6 + noise(q * 5.5) * 0.4; c = mix(c * 0.55, c + vec3(0.55, 0.16, 0.6) * 0.5, smoothstep(0.42, 0.86, neb)) + vec3(0.05, 0.25, 0.4) * smoothstep(0.55, 0.9, noise(q * 1.6 + 9.0)); }
        else if (r.y < 0.0) c = mix(c, uFog, smoothstep(0.0, -0.02, r.y));
        gl_FragColor = vec4(grade(c) + uFlash * 0.3, 1.0);
      }`,
  });
}

/** Soft round lights, always facing you: lamp heads, brake lights, sparks, smoke. aInfo = (size in m, brightness). */
export function glowMaterial(U, { smoke = false, own = {} } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, ...own }, transparent: true, depthWrite: false, blending: smoke ? THREE.NormalBlending : THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      ${BEND}
      attribute vec3 color; attribute vec2 aInfo; uniform float uPx, uFogFar, uEnd;
      varying vec3 vC; varying float vA;
      void main() {
        vec4 v = viewMatrix * vec4(bend((modelMatrix * vec4(position, 1.0)).xyz), 1.0); gl_Position = projectionMatrix * v;
        float d = max(0.5, -v.z);
        gl_PointSize = aInfo.y <= 0.0 || (modelMatrix * vec4(position, 1.0)).z < uEnd ? 0.0 : clamp(aInfo.x * uPx / d, 1.5, 220.0);
        vC = color; vA = aInfo.y * (1.0 - 0.75 * smoothstep(uFogFar * 0.4, uFogFar * 1.5, d)) * smoothstep(0.6, 2.5, d);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vC; varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0 || vA <= 0.0) discard;
        ${smoke
    ? 'gl_FragColor = vec4(vC, vA * pow(1.0 - d, 1.4));'
    : 'float k = exp(-d * d * 7.0) * 0.55 + smoothstep(0.3, 0.0, d) * 0.9; gl_FragColor = vec4((vC * k + smoothstep(0.16, 0.0, d) * 0.6) * vA * (1.0 - d), 1.0);'}
      }`,
  });
}

/** A printed or lit sign face (a canvas texture). uLitUp makes it glow. */
export function signMaterial(U, tex) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uMap: { value: tex }, uLitUp: { value: 1 }, uShow: { value: 1 } }, transparent: true,
    vertexShader: /* glsl */ `
      ${BEND}
      varying vec2 vUv; varying float vD;
      void main() { vUv = uv; 
        #ifdef USE_INSTANCING
          vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        #else
          vec4 w = modelMatrix * vec4(position, 1.0);
        #endif
        vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z; gl_Position = projectionMatrix * v; }`,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D uMap; uniform vec3 uFog; uniform float uLitUp, uShow, uFogNear, uFogFar; varying vec2 vUv; varying float vD;
      void main() { vec4 t = texture2D(uMap, vUv); if (t.a < 0.02) discard;
        vec3 c = t.rgb * uLitUp; gl_FragColor = vec4(mix(c, uFog, smoothstep(uFogNear * 1.6, uFogFar, vD) * 0.8), t.a * uShow); }`,
  });
}

/** What you're typing, thrown onto the road ahead by your headlights, then left there as paint. */
export function wordMaterial(U, tex) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, uMap: { value: tex }, uInk: { value: new THREE.Color('#ffffff') }, uShow: { value: 1 }, uNew: { value: new THREE.Vector3(0, 0, 0) }, uSet: { value: 0 } },
    transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `
      ${BEND}
      varying vec2 vUv; varying vec3 vP; varying float vD;
      void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vec4 v = viewMatrix * vec4(bend(w.xyz), 1.0); vD = -v.z; gl_Position = projectionMatrix * v; }`,
    fragmentShader: /* glsl */ `
      ${COMMON}
      uniform sampler2D uMap; uniform vec3 uInk, uNew; uniform float uShow, uSet;
      varying vec2 vUv; varying vec3 vP; varying float vD;
      void main() {
        float a = texture2D(uMap, vUv).a; float halo = texture2D(uMap, vUv, 5.0).a;
        float grain = noise(vP.xz * 11.0) * 0.6 + noise(vP.xz * vec2(3.0, 0.6)) * 0.4;
        float worn = mix(1.0, smoothstep(0.12, 0.42, grain), 0.18 + 0.2 * uSet);
        float fresh = uNew.z * step(uNew.x, vUv.x) * step(vUv.x, uNew.y);
        vec3 c = mix(uInk, vec3(1.0, 0.8, 0.32), fresh) * (0.94 + 0.35 * fresh);
        float k = max(a * worn, halo * (0.2 + 0.4 * fresh) * (1.0 - uSet));
        gl_FragColor = vec4(c, k * uShow * smoothstep(1.5, 5.0, vD));
      }`,
  });
}

/** A round world a long way off, lit from one side. */
export function planetMaterial(a, b) {
  return new THREE.ShaderMaterial({
    uniforms: { uA: { value: new THREE.Color(a) }, uB: { value: new THREE.Color(b) } }, depthWrite: false,
    vertexShader: 'varying vec3 vN; varying vec3 vL; void main() { vN = normal; vL = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uA, uB; varying vec3 vN, vL; void main() { vec3 n = normalize(vN); float l = smoothstep(-0.35, 0.9, dot(n, normalize(vec3(0.7, 0.6, 0.5)))); float band = 0.5 + 0.5 * sin(vL.y * 0.16 + sin(vL.x * 0.05) * 1.6); vec3 c = mix(uB, uA, l) * (0.82 + 0.18 * band); gl_FragColor = vec4(c * (0.12 + 0.95 * l), 1.0); }',
  });
}
