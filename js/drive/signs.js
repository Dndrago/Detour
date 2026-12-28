// Canvas-drawn sign faces: road signs, the matrix board and your number plate.
import * as THREE from 'three';
import '../world/setup.js';

const FONT = '"Overpass", "Arial Narrow", system-ui, sans-serif';
/** The signs are drawn once the game's own lettering is in. */
export const lettering = () => Promise.race([
  Promise.all(['800 80px Overpass', '700 80px Overpass'].map((f) => document.fonts?.load(f))).catch(() => {}),
  new Promise((r) => setTimeout(r, 2500)),
]);

/** Splits text over up to `max` lines and finds the biggest size that fits. */
function fit(ctx, text, w, h, { max = 2, weight = 800, biggest = 400, lead = 1.02 } = {}) {
  const words = String(text).split(/\s+/);
  let best = { size: 0, lines: [text] };
  for (let n = 1; n <= Math.min(max, words.length); n++) {
    ctx.font = `${weight} 100px ${FONT}`;
    // the most even split into n lines
    const total = ctx.measureText(words.join(' ')).width;
    const lines = []; let line = '';
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (line && lines.length < n - 1 && ctx.measureText(next).width > (total / n) * 1.12) { lines.push(line); line = word; } else line = next;
    }
    lines.push(line);
    const wide = Math.max(...lines.map((l) => ctx.measureText(l).width));
    const size = Math.min((w / wide) * 100, h / (lines.length * lead), biggest);
    if (size > best.size) best = { size, lines };
  }
  return best;
}
function write(ctx, text, x, y, w, h, color, opts = {}) {
  const { size, lines } = fit(ctx, text, w, h, opts);
  const lead = (opts.lead || 1.02) * size;
  ctx.font = `${opts.weight || 800} ${size}px ${FONT}`;
  ctx.fillStyle = color; ctx.textBaseline = 'alphabetic'; ctx.textAlign = opts.align || 'center';
  const top = y + (h - lead * lines.length) / 2;
  lines.forEach((l, i) => ctx.fillText(l, opts.align === 'left' ? x : x + w / 2, top + lead * i + size * 0.8));
}
const STAR = 'M12 2.2l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.2 6 20.5l1.3-6.7-5-4.6 6.8-.8z';

export const FACES = {
  plain: { back: '#12326e', edge: '#ffffff', ink: '#ffffff' },
  safe: { back: '#14693f', edge: '#ffffff', ink: '#ffffff' },
  bad: { back: '#c3202e', edge: '#ffffff', ink: '#ffffff' },
  badcb: { back: '#b85a0c', edge: '#ffffff', ink: '#ffffff' },
  pick: { back: '#f5b83d', edge: '#1d1607', ink: '#1d1607' },
  exit: { back: '#1d5fb8', edge: '#ffffff', ink: '#ffffff' },
};

/** One sign face you can redraw. Size in metres; `px` is pixels per metre. */
export function makeFace(w, h, px = 72) {
  const cv = document.createElement('canvas');
  cv.width = Math.round(w * px); cv.height = Math.round(h * px);
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  const W = cv.width, H = cv.height;
  const plate = (face) => {
    const f = typeof face === 'object' ? face : FACES[face] || FACES.plain; const r = H * 0.09;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = f.back; ctx.beginPath(); ctx.roundRect(1, 1, W - 2, H - 2, r); ctx.fill();
    ctx.strokeStyle = f.edge; ctx.lineWidth = Math.max(3, px * 0.075); const g = px * 0.14;
    ctx.beginPath(); ctx.roundRect(g, g, W - g * 2, H - g * 2, r * 0.8); ctx.stroke();
    return f;
  };
  return {
    w, h, tex,
    /** A road sign: big words, and a smaller line under them if there is one. */
    sign(text, { face = 'plain', note = '', lines = 2, star = false } = {}) {
      const f = plate(face); const m = px * 0.42;
      const noteH = note ? H * 0.27 : 0;
      write(ctx, text, m, m * 0.8, W - m * 2, H - m * 1.6 - noteH, f.ink, { max: lines });
      if (note) {
        const y = H - m * 0.8 - noteH; let room = W - m * 2;
        const size = Math.min(noteH * 0.86, px * 0.62);
        if (star) room -= size * 1.2;
        write(ctx, note, m, y, room, noteH, f.ink, { max: 1, weight: 700, biggest: size });
        if (star) {
          ctx.font = `700 ${size}px ${FONT}`; const wide = Math.min(room, ctx.measureText(note).width);
          ctx.save(); ctx.translate(m + room / 2 + wide / 2 + size * 0.18, y + noteH / 2 - size * 0.56); ctx.scale(size / 22, size / 22);
          ctx.fillStyle = '#ffc93f'; ctx.fill(new Path2D(STAR)); ctx.restore();
        }
      }
      tex.needsUpdate = true;
    },
    /** A lit box on a car's roof: one word, edge to edge. */
    tag(word, { face = 'bad' } = {}) {
      const f = FACES[face] || FACES.bad; ctx.clearRect(0, 0, W, H); ctx.fillStyle = f.back; ctx.fillRect(0, 0, W, H); ctx.strokeStyle = '#fff'; ctx.lineWidth = H * 0.045; ctx.strokeRect(H * 0.06, H * 0.06, W - H * 0.12, H * 0.88);
      write(ctx, word, H * 0.2, H * 0.12, W - H * 0.4, H * 0.76, '#fff', { max: 1 }); tex.needsUpdate = true;
    },
    /** A dot-matrix board. */
    matrix(text, { color = '#ffb52e', lines = 2 } = {}) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#090a0f'; ctx.beginPath(); ctx.roundRect(0, 0, W, H, px * 0.12); ctx.fill();
      write(ctx, text, px * 0.35, px * 0.3, W - px * 0.7, H - px * 0.6, color, { max: lines });
      // punch it into dots
      const s = Math.max(4, Math.round(px / 9));
      ctx.fillStyle = 'rgba(9,10,15,0.72)';
      for (let x = 0; x < W; x += s) ctx.fillRect(x, 0, s * 0.28, H);
      for (let y = 0; y < H; y += s) ctx.fillRect(0, y, W, s * 0.28);
      tex.needsUpdate = true;
    },
    /** A big word with smaller lines under it, each with a star after it if asked. `dots` makes it a matrix board. */
    board(title, notes, { face = 'exit', dots = false, ink = '#ffb52e' } = {}) {
      let f = { ink };
      if (dots) { ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#090a0f'; ctx.beginPath(); ctx.roundRect(0, 0, W, H, px * 0.12); ctx.fill(); } else f = plate(face);
      const m = px * 0.5, room = W - m * 2, top = H * (notes.length > 1 ? 0.36 : 0.52);
      write(ctx, title, m, m * 0.7, room, top - m * 0.5, f.ink, { max: 1 });
      const each = (H - top - m * 0.9) / notes.length;
      notes.forEach(({ text, star }, i) => {
        const y = top + each * i; const { size } = fit(ctx, text, room - (star ? each * 0.8 : 0), each * 0.92, { max: 1, weight: 700 });
        ctx.font = `700 ${size}px ${FONT}`; ctx.fillStyle = f.ink; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
        const wide = ctx.measureText(text).width, all = wide + (star ? size * 0.95 : 0), x = (W - all) / 2, base = y + each / 2 + size * 0.33; ctx.fillText(text, x, base);
        if (star) { const k = (size * 0.9) / 24; ctx.save(); ctx.translate(x + wide + size * 0.12, base - size * 0.79); ctx.scale(k, k); ctx.fillStyle = dots ? f.ink : '#ffc93f'; ctx.fill(new Path2D(STAR)); ctx.restore(); }
      });
      if (dots) { const s = Math.max(4, Math.round(px / 9)); ctx.fillStyle = 'rgba(9,10,15,0.6)'; for (let x = 0; x < W; x += s) ctx.fillRect(x, 0, s * 0.28, H); for (let y = 0; y < H; y += s) ctx.fillRect(0, y, W, s * 0.28); }
      tex.needsUpdate = true;
    },
    /** The light on your roof: how many stars you're carrying. */
    roof(n) {
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = n ? '#fff3cf' : '#8b8468'; ctx.beginPath(); ctx.roundRect(0, 0, W, H, H * 0.24); ctx.fill();
      const t = String(n), size = H * 0.98; ctx.font = `800 ${size}px ${FONT}`; ctx.fillStyle = '#1d1607'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      const wide = ctx.measureText(t).width, all = wide + size * 0.86, x = (W - all) / 2; ctx.fillText(t, x, H * 0.86);
      const k = (size * 0.8) / 24; ctx.save(); ctx.translate(x + wide + size * 0.08, H * 0.12); ctx.scale(k, k); ctx.fillStyle = '#e39200'; ctx.fill(new Path2D(STAR)); ctx.restore();
      tex.needsUpdate = true;
    },
    /** Your plate, in the yellow of a British rear plate. */
    plate(name) {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.roundRect(0, 0, W, H, H * 0.14); ctx.fill();
      write(ctx, name, W * 0.06, H * 0.1, W * 0.88, H * 0.82, '#14151b', { max: 1 });
      tex.needsUpdate = true;
    },
    dispose() { tex.dispose(); },
  };
}

/** Which cells of a small grid a letter fills, so it can be built out of blocks and blown apart. */
export function letterCells(ch, rows = 22) {
  const S = 16; const cv = document.createElement('canvas'); cv.width = cv.height = rows * S;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  ctx.font = `800 ${rows * S * 1.28}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#fff';
  const box = ctx.measureText(ch); const up = box.actualBoundingBoxAscent, down = box.actualBoundingBoxDescent;
  const k = Math.min(1, (rows * S) / (up + down));
  ctx.setTransform(k, 0, 0, k, (rows * S) / 2, up * k);
  ctx.fillText(ch, 0, 0);
  const d = ctx.getImageData(0, 0, cv.width, cv.height).data; const cells = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < rows; x++) {
    let on = 0;
    for (const [i, j] of [[4, 4], [12, 4], [4, 12], [12, 12], [8, 8]]) on += d[((y * S + j) * cv.width + x * S + i) * 4 + 3] > 128 ? 1 : 0;
    if (on >= 3) cells.push([x - rows / 2 + 0.5, rows - y - 0.5]);
  }
  return cells;
}

/** The letters for the word on the road. Draws up to two lines, and says where the last letter landed. */
export function makeWord(w = 1024, h = 512) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 16; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  return {
    tex,
    /** Returns { from, to } of the last letter across the texture, 0 to 1, and how much of the height is used. */
    write(text, { hint = '' } = {}) {
      ctx.clearRect(0, 0, w, h); const t = String(text).trim(); const m = w * 0.02;
      if (!t) {
        if (hint) { // a caret, and a faint word to show where yours goes
          const { size } = fit(ctx, hint, w * 0.66, h * 0.5, { max: 1 }); ctx.font = `800 ${size}px ${FONT}`; const wide = ctx.measureText(hint).width, x = (w - wide) / 2, y = h / 2 + size * 0.33;
          ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillText(hint, x, y); ctx.fillStyle = '#fff'; ctx.fillRect(x - size * 0.3, y - size * 0.86, size * 0.09, size * 1.02);
        }
        tex.needsUpdate = true; return { from: 0, to: 0, lines: 1 };
      }
      const long = t.length > 11 && /\s/.test(t);
      const { size, lines } = fit(ctx, t, w - m * 2, h * 0.94, { max: t.length > 26 ? 3 : long ? 2 : 1, biggest: h * 0.98, lead: 0.9 });
      ctx.font = `800 ${size}px ${FONT}`; ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      const lead = size * 0.9, top = (h - lead * lines.length) / 2; let at = { from: 0, to: 0, lines: lines.length };
      lines.forEach((l, i) => {
        const wide = ctx.measureText(l).width, x = (w - wide) / 2; ctx.fillText(l, x, top + lead * i + size * 0.79);
        if (i === lines.length - 1) at = { from: (x + ctx.measureText(l.slice(0, -1)).width) / w, to: (x + wide) / w, lines: lines.length };
      });
      tex.needsUpdate = true; return at;
    },
    dispose() { tex.dispose(); },
  };
}
