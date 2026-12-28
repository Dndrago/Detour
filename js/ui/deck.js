// The game modes on the home page: cards coming up the road one at a time as you scroll, each going past you when the
// next arrives. Without motion they're a plain grid.
import { prefersReducedMotion } from './motion.js';
import { playScene } from './scenes.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Each card holds still for a moment at the front, so it can be read. */
const settle = (p) => { const i = Math.floor(p); const f = clamp((p - i - 0.24) / 0.52); return i + f * f * (3 - 2 * f); };

/** `section` is the tall stretch of page the cards play over. Returns draw(modes), for when the list changes. */
export function mountDeck(section, { list, names }) {
  const reduced = prefersReducedMotion(); let cards = []; let modes = []; let front = -1; let stop = () => {}; let now = 0; let raf = 0; let last = 0; let seen = false;
  section.classList.toggle('is-flat', reduced);
  const want = () => clamp((scrollY - section.offsetTop) / Math.max(1, section.offsetHeight - innerHeight)) * (cards.length - 1);
  function pick(i) {
    if (i === front) return; front = i; stop();
    cards.forEach((c, n) => { c.inert = !reduced && n !== i; c.classList.toggle('is-front', n === i); });
    [...names.children].forEach((li, n) => li.firstChild.setAttribute('aria-current', String(n === i)));
    section.style.setProperty('--th', modes[i].soft);
    stop = seen ? playScene(cards[i].querySelector('.scene'), modes[i], { reduced }) : () => {};
  }
  function place(p) {
    const wide = innerWidth >= 860; const at = settle(p);
    cards.forEach((c, i) => {
      const d = i - at; const s = c.style;
      if (d >= 0) {
        s.transform = `translate3d(${(d * (wide ? 74 : 0)).toFixed(1)}px, ${(d * (wide ? -58 : -44)).toFixed(1)}px, ${(d * -330).toFixed(1)}px)`;
        s.opacity = clamp(3.4 - d).toFixed(3); s.setProperty('--dim', clamp(d * 0.52, 0, 0.8).toFixed(3));
      } else {
        const u = Math.min(1, -d); const side = wide || i % 2 ? 1 : -1; // beside the words there's only room on the right
        s.transform = `translate3d(${(side * u * (wide ? 90 : 105)).toFixed(1)}%, ${(u * 90).toFixed(1)}px, ${(u * 420).toFixed(1)}px) rotateY(${(side * u * -42).toFixed(1)}deg) rotateZ(${(side * u * 5).toFixed(1)}deg)`;
        s.opacity = clamp(1.25 - u * (wide ? 2 : 1.5)).toFixed(3); s.setProperty('--dim', '0');
      }
      s.pointerEvents = i === Math.round(at) ? '' : 'none';
      s.visibility = d > 3.4 || d < -0.85 ? 'hidden' : ''; s.zIndex = String(50 - i);
    });
    pick(Math.round(clamp(at, 0, cards.length - 1)));
  }
  function frame(t) {
    raf = 0; const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    const d = want() - now; now += Math.abs(d) < 0.001 ? d : d * (1 - Math.exp(-dt * 10)); place(now);
    if (d) kick();
  }
  const kick = () => { if (!raf && !reduced && cards.length) raf = requestAnimationFrame(frame); };
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick);
  new IntersectionObserver((es) => { seen = es.at(-1).isIntersecting; const f = front; front = -1; if (seen && cards.length) pick(Math.max(0, f)); else { stop(); front = f; } }).observe(section);
  names.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; const i = Number(b.dataset.i);
    scrollTo({ top: section.offsetTop + (i / Math.max(1, cards.length - 1)) * (section.offsetHeight - innerHeight), behavior: 'smooth' });
  });
  return (all, cardHTML) => {
    stop(); front = -1; modes = all;
    list.innerHTML = all.map((m) => `<li class="dcard">${cardHTML(m)}</li>`).join(''); cards = [...list.children];
    names.innerHTML = all.map((m, i) => `<li><button type="button" data-i="${i}" style="--c:${m.soft}">${m.name}</button></li>`).join('');
    section.style.setProperty('--n', all.length);
    if (reduced) { cards.forEach((c, i) => playScene(c.querySelector('.scene'), modes[i], { reduced })); return; }
    now = want(); place(now);
  };
}
