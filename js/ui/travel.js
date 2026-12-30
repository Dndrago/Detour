// Makes a page's words and panels move like the road behind them: they come up from the distance as you scroll, and
// headings go past you at the top. Mark an element with data-come: "words", "left", "right", "road" or nothing for up.
import { prefersReducedMotion } from './motion.js';

const items = new Set();
const clamp = (v) => Math.min(1, Math.max(0, v));
const out = (t) => 1 - (1 - t) ** 3;
let raf = 0; let last = 0; let max = 0; let wired = false;
/** The page is still behind the opening, so nothing has arrived yet. */
const hidden = () => document.body.matches('.is-waiting, .is-intro');

/** Where an element sits on the page, whatever its transform is doing. */
function topOf(el) { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; }

function split(el) {
  if (el.querySelector('*')) return [el];
  const words = el.textContent.trim().split(/\s+/);
  el.replaceChildren(...words.flatMap((w, i) => { const s = document.createElement('span'); s.className = 'come-word'; s.textContent = w; return i ? [' ', s] : [s]; }));
  return [...el.children];
}

function measure() {
  max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  for (const it of items) {
    if (!it.el.isConnected) { items.delete(it); continue; }
    it.top = topOf(it.el); it.h = it.el.offsetHeight;
    it.from = it.top - innerHeight * 0.96 + it.late * 60;
    it.to = Math.min(it.from + innerHeight * 0.36, Math.max(max, 1));
    it.first = it.top < innerHeight * 0.96; // already on screen when the page opens, so it arrives by itself
  }
}

const DRAW = {
  up: (s, k) => { s.transform = `perspective(1100px) translate3d(0, ${(k * 110).toFixed(1)}px, ${(k * -320).toFixed(1)}px) rotateX(${(k * 26).toFixed(2)}deg)`; },
  left: (s, k) => { s.transform = `perspective(1100px) translate3d(${(k * -46).toFixed(2)}%, ${(k * 50).toFixed(1)}px, ${(k * -200).toFixed(1)}px) rotateY(${(k * 34).toFixed(2)}deg)`; },
  right: (s, k) => { s.transform = `perspective(1100px) translate3d(${(k * 46).toFixed(2)}%, ${(k * 50).toFixed(1)}px, ${(k * -200).toFixed(1)}px) rotateY(${(k * -34).toFixed(2)}deg)`; },
  road: (s, k) => { s.transform = `translate3d(${(k * -105).toFixed(2)}%, 0, 0)`; },
};
const rest = (s) => { s.transform = ''; s.opacity = ''; s.filter = ''; s.willChange = ''; };

function paint(it) {
  const y = scrollY; const gone = it.leaves ? clamp((y + it.edge - it.top) / (innerHeight * 0.24)) : 0;
  if (it.kind !== 'words') {
    const k = 1 - out(it.p); const s = it.el.style;
    if (k < 0.002) { rest(s); return; }
    s.willChange = 'transform, opacity'; DRAW[it.kind](s, k); s.opacity = it.kind === 'road' ? '' : clamp(it.p * 1.8).toFixed(3);
    return;
  }
  const n = it.parts.length;
  it.parts.forEach((w, i) => {
    const k = 1 - out(clamp(it.p * (1 + n * 0.16) - i * 0.16)); const s = w.style;
    if (k < 0.002 && gone <= 0) { rest(s); return; }
    const side = n > 1 ? i / (n - 1) - 0.5 : 0;
    s.willChange = 'transform, opacity';
    s.transform = `perspective(700px) translate3d(${(gone * side * 160).toFixed(1)}px, ${(k * 60 - gone * 30).toFixed(1)}px, ${(k * -420 + gone * 260).toFixed(1)}px) rotateX(${(k * -48).toFixed(1)}deg)`;
    s.opacity = ((1 - k) * (1 - gone)).toFixed(3);
    s.filter = k + gone > 0.02 ? `blur(${((k + gone) * 9).toFixed(1)}px)` : '';
  });
}

function frame(now) {
  raf = 0; const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
  let moving = false; const wait = hidden();
  for (const it of items) {
    if (!it.el.isConnected) { items.delete(it); continue; }
    let want = clamp((scrollY - it.from) / Math.max(1, it.to - it.from));
    if (it.first) { it.age += wait ? 0 : dt; want = it.age > it.late * 0.09 ? 1 : 0; }
    if (wait) want = 0;
    const d = want - it.p;
    // Weight: everything glides to where the scroll put it instead of jumping there.
    it.p += Math.abs(d) < 0.001 ? d : d * (1 - Math.exp(-dt * (it.first ? 5.2 : 9)));
    if (Math.abs(want - it.p) > 0 || wait || (it.first && want < 1)) moving = true;
    paint(it);
  }
  if (moving) kick();
}
function kick() { if (!raf) raf = requestAnimationFrame(frame); }

/** Starts everything marked inside `root`. Call it again after drawing new content. */
export function travel(root = document) {
  if (prefersReducedMotion()) return;
  const edge = 90; let n = 0;
  for (const el of root.querySelectorAll('[data-come]')) {
    const had = el.comeItem;
    if (had && items.has(had)) { if (!had.parts || had.parts[0]?.isConnected) continue; items.delete(had); } // its words were rewritten
    const kind = el.dataset.come || 'up';
    const it = { el, kind, p: 0, age: 0, late: Number(el.dataset.late ?? n++ % 5), leaves: kind === 'words' && 'leaves' in el.dataset, edge, parts: kind === 'words' ? split(el) : null };
    el.comeItem = it; items.add(it);
  }
  measure(); for (const it of items) paint(it); kick();
  if (wired) return;
  wired = true;
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', () => { measure(); kick(); });
  new ResizeObserver(() => { measure(); kick(); }).observe(document.body);
}

/** Street light on the glass: it follows the mouse over a panel, and slides across as the page moves. */
export function lightPanels() {
  const GLASS = '.glass, .card, .r-panel, .compare, .board, .nsign__board';
  if (prefersReducedMotion()) return;
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const el = e.target.closest?.(GLASS); if (!el) return;
    const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width; const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--lx', `${(x * 100).toFixed(1)}%`); el.style.setProperty('--ly', `${(y * 100).toFixed(1)}%`);
    if ('tilt' in el.dataset) { el.style.setProperty('--tx', `${((0.5 - y) * 7).toFixed(2)}deg`); el.style.setProperty('--ty', `${((x - 0.5) * 9).toFixed(2)}deg`); }
  }, { passive: true });
  document.addEventListener('pointerout', (e) => {
    const el = e.target.closest?.('[data-tilt]'); if (!el || el.contains(e.relatedTarget)) return;
    el.style.setProperty('--tx', '0deg'); el.style.setProperty('--ty', '0deg');
  });
  let queued = false;
  addEventListener('scroll', () => {
    if (queued) return; queued = true;
    requestAnimationFrame(() => {
      queued = false;
      for (const el of document.querySelectorAll(GLASS)) {
        const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || el.matches(':hover')) continue;
        const k = 1 - (r.top + r.height / 2) / innerHeight;
        el.style.setProperty('--lx', `${(k * 130 - 15).toFixed(1)}%`); el.style.setProperty('--ly', '0%');
      }
    });
  }, { passive: true });
}
