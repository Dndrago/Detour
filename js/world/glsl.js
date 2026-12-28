// Small GLSL snippets shared by the world's materials.
export const FOG_PARS_V = /* glsl */ `varying float vFogDepth;
uniform float uFogNear;
uniform float uFogFar;`;
export const FOG_V = /* glsl */ `vFogDepth = -mvPosition.z;`;
export const FOG_PARS_F = /* glsl */ `
uniform vec3 uFogColor;
uniform float uFogNear;
uniform float uFogFar;
varying float vFogDepth;
float fogAmount() { return smoothstep(uFogNear, uFogFar, vFogDepth); }
`;

export const HASH = /* glsl */ `
float hash11(float n) { return fract(sin(n * 127.1) * 43758.5453123); }
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`;

// Tunnel ceiling lights: one fixture every 12 units along the tunnel, some flicker.
export const TUNNEL_LIGHT = /* glsl */ `
uniform float uTime;
float tunnelFixture(float v) { return floor(v / 12.0 + 0.5); }
float tunnelFlicker(float n) {
  float r = hash11(n + 3.7);
  if (r < 0.8) return 1.0;
  float t = uTime * (7.0 + r * 9.0) + n * 13.0;
  float f = step(0.35, fract(sin(floor(t)) * 9182.31));
  return mix(0.25, 1.0, f);
}
float tunnelGlow(float v) {
  float d = (fract(v / 12.0 + 0.5) - 0.5) * 12.0;
  return exp(-d * d / 22.0) * tunnelFlicker(tunnelFixture(v));
}
`;
