// Tiny synthesised cues. Off by default; only plays when the setting is on.
let ctx = null;
let enabled = false;

export function setSoundEnabled(on) { enabled = !!on; }

function tone({ freq = 440, to = freq, dur = 0.14, type = 'sine', gain = 0.06, delay = 0 }) {
  if (!enabled) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(to, 1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  } catch { /* audio is optional */ }
}

export const sound = {
  safe() { tone({ freq: 520, to: 780, dur: 0.16, type: 'triangle' }); },
  deadend() { tone({ freq: 220, to: 180, dur: 0.12, type: 'square', gain: 0.03 }); },
  gridlock() { tone({ freq: 180, to: 90, dur: 0.6, type: 'sawtooth', gain: 0.05 }); },
  star() { tone({ freq: 660, to: 990, dur: 0.12, type: 'triangle' }); tone({ freq: 1320, dur: 0.1, type: 'sine', gain: 0.03, delay: 0.1 }); },
  secret() {
    [784, 988, 1175, 1568].forEach((f, i) => tone({ freq: f, dur: 0.22, type: 'sine', gain: 0.045, delay: i * 0.07 }));
  },
  tick() { tone({ freq: 900, dur: 0.04, type: 'sine', gain: 0.02 }); },
  escape() {
    [523, 659, 784, 1046].forEach((f, i) => tone({ freq: f, dur: 0.35, type: 'triangle', gain: 0.05, delay: i * 0.12 }));
  },
};

/** The jumpscare horn: two low blasts. */
export function horn() {
  tone({ freq: 233, dur: 0.55, type: 'sawtooth', gain: 0.09 });
  tone({ freq: 294, dur: 0.55, type: 'sawtooth', gain: 0.07 });
}
/** A crash: a dull bonk. */
export function bonk() {
  tone({ freq: 140, to: 60, dur: 0.18, type: 'square', gain: 0.05 });
  tone({ freq: 900, to: 500, dur: 0.06, type: 'triangle', gain: 0.03, delay: 0.02 });
}
