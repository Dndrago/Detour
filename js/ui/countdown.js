// Live countdown to the next run. Calls onReady once when it reaches zero.
export function formatHMS(ms) {
  const t = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return `${h}:${pad(m)}:${pad(s)}`;
}

export function startCountdown(els, msUntil, onReady) {
  const list = (Array.isArray(els) ? els : [els]).filter(Boolean);
  let done = false;
  const tick = () => {
    let ms = 0;
    try { ms = msUntil(new Date()); } catch { ms = 0; }
    if (!Number.isFinite(ms)) ms = 0;
    const txt = formatHMS(ms);
    list.forEach((el) => {
      el.textContent = txt;
      el.setAttribute('datetime', `PT${Math.floor(ms / 1000)}S`);
    });
    if (ms <= 0 && !done) { done = true; onReady && onReady(); }
  };
  tick();
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}
