// Reduced-motion helpers. Detour follows the device setting.
const mq = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;

export function prefersReducedMotion() {
  return !!(mq && mq.matches);
}

export function onReducedMotionChange(fn) {
  if (mq && mq.addEventListener) mq.addEventListener('change', () => fn(mq.matches));
}

export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
