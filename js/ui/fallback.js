// CSS fallback city for devices without WebGL. Same surface as createWorld so
// controllers can call it without branching.
const SVG_NS = 'http://www.w3.org/2000/svg';

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

function skyline(r, { minH, maxH, y, fill, windows }) {
  let x = 0;
  let d = '';
  const lights = [];
  while (x < 1200) {
    const w = 30 + r() * 70;
    const h = minH + r() * (maxH - minH);
    d += `M${x.toFixed(1)} ${y}V${(y - h).toFixed(1)}H${(x + w).toFixed(1)}V${y}Z`;
    if (windows) {
      for (let i = 0; i < 3; i++) {
        if (r() < 0.55) lights.push(`<rect x="${(x + 6 + r() * (w - 14)).toFixed(1)}" y="${(y - h + 8 + r() * (h - 20)).toFixed(1)}" width="3" height="4" />`);
      }
    }
    x += w + r() * 6;
  }
  return `<path d="${d}" fill="${fill}"/>${windows ? `<g fill="#F5B83D" opacity="0.55">${lights.join('')}</g>` : ''}`;
}

export function createFallbackWorld(host, { mode = 'home', reducedMotion = false } = {}) {
  const r = rng(27);
  const el = document.createElement('div');
  el.className = 'fallback-scene';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <div class="fb-sky"></div>
    <div class="fb-sun"></div>
    <svg class="fb-far" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" xmlns="${SVG_NS}">${skyline(r, { minH: 80, maxH: 220, y: 400, fill: '#2B3266' })}</svg>
    <svg class="fb-near" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" xmlns="${SVG_NS}">${skyline(r, { minH: 40, maxH: 170, y: 400, fill: '#1A1F45', windows: true })}</svg>
    <div class="fb-road">
      <div class="fb-lane fb-lane--red"></div>
      <div class="fb-lane fb-lane--red fb-lane--b"></div>
      <div class="fb-you"></div>
    </div>
    <div class="fb-flood"></div>`;
  host.appendChild(el);

  const style = document.createElement('style');
  style.textContent = `
  .fallback-scene { --p: 0; --dawn: 0; background: var(--night); }
  .fb-sky { position: absolute; inset: 0;
    background:
      radial-gradient(120% 70% at 50% 110%, rgba(245,184,61, calc(0.08 + var(--dawn) * 0.5)), transparent 60%),
      linear-gradient(to bottom, #151a3a 0%, #232A56 55%, color-mix(in oklab, #3a3f78, #f0a25a calc(var(--dawn) * 70%)) 100%);
  }
  .fb-sun { position: absolute; left: 50%; bottom: calc(-30vmin + var(--dawn) * 34vmin); width: 40vmin; height: 40vmin; margin-left: -20vmin; border-radius: 50%;
    background: radial-gradient(circle, #ffd27a 0 38%, rgba(245,184,61,0.35) 40%, transparent 70%); opacity: var(--dawn); }
  .fb-far, .fb-near { position: absolute; left: -5%; width: 110%; bottom: 18%; height: 46%; transition: transform 600ms var(--ease-out); }
  .fb-far { transform: translate3d(calc(var(--p) * -3%), calc(var(--p) * 6%), 0) scale(1.02); opacity: calc(1 - var(--dawn) * 0.6); }
  .fb-near { bottom: 14%; height: 40%; transform: translate3d(calc(var(--p) * -7%), calc(var(--p) * 14%), 0); opacity: calc(1 - var(--dawn) * 0.8); }
  .fb-road { position: absolute; left: 0; right: 0; bottom: 0; height: 18%; background: #191B24; overflow: hidden; box-shadow: 0 -2px 0 rgba(238,240,246,0.06); }
  .fb-lane { position: absolute; left: -50%; width: 200%; height: 6px; top: 32%;
    background: radial-gradient(circle, #E5323F 0 2.5px, transparent 3.5px) 0 0 / 28px 6px repeat-x; opacity: .85;
    animation: fb-drift 9s linear infinite; }
  .fb-lane--b { top: 62%; animation-duration: 13s; animation-direction: reverse; opacity: .6; background-size: 36px 6px; }
  .fb-you { position: absolute; left: 50%; top: 46%; width: 12px; height: 12px; margin: -6px; border-radius: 50%; background: #F5B83D;
    box-shadow: 0 0 0 4px rgba(245,184,61,.2), 0 0 24px 6px rgba(245,184,61,.45); transition: transform 600ms var(--ease-out); }
  .fb-flood { position: absolute; inset: 0; box-shadow: inset 0 0 0 0 rgba(229,50,63,0); transition: box-shadow 900ms var(--ease-out); }
  .fallback-scene.is-gridlock .fb-flood { box-shadow: inset 0 0 40vmin 20vmin rgba(229,50,63,.55); }
  .fallback-scene.is-dim .fb-sky, .fallback-scene.is-dim svg { filter: brightness(.6); }
  @keyframes fb-drift { to { transform: translateX(25%); } }
  @media (prefers-reduced-motion: reduce) { .fb-lane { animation: none; } }
  `;
  el.appendChild(style);

  if (reducedMotion) el.querySelectorAll('.fb-lane').forEach((l) => { l.style.animation = 'none'; });

  let turn = 1;
  const api = {
    tier: 'fallback',
    isFallback: true,
    setScroll(p) {
      const c = Math.max(0, Math.min(1, p));
      el.style.setProperty('--p', c.toFixed(3));
      el.style.setProperty('--dawn', Math.max(0, (c - 0.78) / 0.22).toFixed(3));
    },
    setPointer() {},
    goToDistrict(i) {
      const last = mode === 'beyond' ? 3 : 5;
      el.style.setProperty('--p', (i / last).toFixed(3));
      el.style.setProperty('--dawn', mode !== 'beyond' && i >= last ? '1' : '0');
      return Promise.resolve();
    },
    takeSideStreet() {
      turn *= -1;
      const you = el.querySelector('.fb-you');
      you.style.transform = `translateX(${turn * 24}px)`;
      return new Promise((res) => setTimeout(res, reducedMotion ? 0 : 600));
    },
    deadEnd() {},
    gridlock() { el.classList.add('is-gridlock'); return new Promise((res) => setTimeout(res, reducedMotion ? 0 : 900)); },
    escape() { el.style.setProperty('--dawn', mode === 'beyond' ? '0' : '1'); return new Promise((res) => setTimeout(res, reducedMotion ? 0 : 1200)); },
    setDim(on) { el.classList.toggle('is-dim', !!on); },
    setPaused() {},
    reset() { el.classList.remove('is-gridlock'); },
    dispose() { el.remove(); },
  };
  if (mode === 'home') api.setScroll(0);
  return api;
}

/**
 * Load the real world, or fall back. Never throws.
 * Returns { world, canvas } where world always exists.
 */
export async function loadWorld(canvas, opts) {
  let world = null;
  try {
    const mod = await import(opts?.mode === 'beyond' ? '../world/beyond.js' : '../world/world.js');
    world = await mod.createWorld(canvas, opts);
  } catch (err) {
    console.warn('3D scene unavailable, using fallback scene.', err);
    world = null;
  }
  if (world) return world;
  canvas.hidden = true;
  return createFallbackWorld(canvas.parentElement, opts);
}
