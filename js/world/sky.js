// Gradient sky (stars, sunrise, storm flashes) and a full-screen overlay for tints and fades.
import * as THREE from 'three';
import './setup.js';

export function makeSky(shared) {
  const g = new THREE.SphereGeometry(2600, 32, 16);
  const uniforms = {
    uSkyTop: { value: new THREE.Color() },
    uSkyMid: { value: new THREE.Color() },
    uHorizon: { value: new THREE.Color() },
    uStars: { value: 0 },
    uSun: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...shared, ...uniforms },
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_Position.z = gl_Position.w; // on the far plane
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uSkyTop, uSkyMid, uHorizon, uFogColor;
      uniform float uStars, uSun, uFlash, uTime;
      varying vec3 vDir;
      float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(uFogColor, uHorizon, smoothstep(-0.02, 0.03, h));
        col = mix(col, uSkyMid, smoothstep(0.03, 0.28, h));
        col = mix(col, uSkyTop, smoothstep(0.22, 0.85, h));
        // stars
        vec3 cell = floor(d * 340.0);
        float s = h3(cell);
        float tw = 0.7 + 0.3 * sin(uTime * 1.3 + s * 60.0);
        col += vec3(0.85, 0.9, 1.0) * step(0.9965, s) * uStars * smoothstep(0.08, 0.4, h) * tw * 0.55;
        // sunrise
        vec3 sd = normalize(vec3(0.0, 0.035, -1.0));
        float k = max(dot(d, sd), 0.0);
        vec3 sunCol = vec3(1.0, 0.82, 0.58);
        col += sunCol * (pow(k, 9.0) * 0.32 + pow(k, 90.0) * 0.5) * uSun;
        col = mix(col, vec3(1.0, 0.94, 0.82), smoothstep(0.99935, 0.99965, k) * min(uSun, 1.0));
        // storm flash lights the sky from behind the clouds
        col += vec3(0.5, 0.56, 0.72) * uFlash * smoothstep(-0.05, 0.5, h) * (0.55 + 0.45 * h3(floor(d * 6.0)));
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, uniforms };
}

export function makeOverlay() {
  const uniforms = {
    uRedAmt: { value: 0 },
    uDimAmt: { value: 0 },
    uFade: { value: 0 },
    uWhiteAmt: { value: 0 },
    uWhiteColor: { value: new THREE.Color(1.0, 0.93, 0.8) },
    uRedColor: { value: new THREE.Color('#E5323F') },
    uAspect: { value: 1 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uRedAmt, uDimAmt, uFade, uWhiteAmt, uAspect;
      uniform vec3 uRedColor;
      uniform vec3 uWhiteColor;
      varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
        float r = length(p) / length(vec2(uAspect, 1.0) * 0.5);
        vec3 col = vec3(0.0);
        float a = 0.0;
        // red spreading in from the edges
        float red = uRedAmt * (smoothstep(1.05 - uRedAmt * 0.75, 1.05, r) * 0.75 + 0.16);
        col = uRedColor * 0.55; a = red;
        // dim behind the question UI
        float dim = uDimAmt * (0.34 + 0.22 * smoothstep(0.3, 1.0, r));
        col = mix(col, vec3(0.04, 0.05, 0.13), dim / max(a + dim, 1e-4)); a = a + dim * (1.0 - a);
        // white bloom for the escape
        col = mix(col, uWhiteColor, uWhiteAmt / max(a + uWhiteAmt, 1e-4)); a = a + uWhiteAmt * (1.0 - a);
        // full fade used for reduced-motion cuts
        col = mix(col, vec3(0.04, 0.05, 0.12), uFade); a = a + uFade * (1.0 - a);
        gl_FragColor = vec4(col, a);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 100;
  return { mesh, uniforms };
}
