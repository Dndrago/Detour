// Detour's sound, all synthesised in the browser with Web Audio: no sound files, so nothing to license.
// Stylised and game-like. The city hums quietly; the big sounds are saved for the moments that matter.
// Phones only allow sound after a tap, so the audio starts on the first tap or key press.

import { createEngine } from './engine.js';

let ctx = null;
let master = null;   // everything goes through here (mute)
let sfx = null;      // one-shot sounds
let bed = null;      // the city hum, ducked under big moments
let noiseBuf = null;
let enabled = true;
let hum = null;

function ac() {
  if (ctx) return ctx;
  const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
  if (!AC) return null;
  try {
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = enabled ? 0.9 : 0;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    master.connect(comp).connect(ctx.destination);
    sfx = ctx.createGain(); sfx.connect(master);
    bed = ctx.createGain(); bed.gain.value = 0; bed.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  } catch { ctx = null; }
  return ctx;
}

/** Call once per page: the first tap or key press wakes the audio (browsers require it). */
export function unlockOnFirstGesture() {
  const wake = () => {
    const c = ac();
    if (c && c.state === 'suspended') c.resume().catch(() => {});
  };
  ['pointerdown', 'keydown', 'touchend'].forEach((ev) => addEventListener(ev, wake, { capture: true, passive: true }));
}

export function setSoundEnabled(on) {
  enabled = !!on;
  if (master && ctx) master.gain.setTargetAtTime(enabled ? 0.9 : 0, ctx.currentTime, 0.03);
}
export const soundEnabled = () => enabled;

const live = () => enabled && ac() && ctx.state === 'running';

function tone({ freq = 440, to = freq, dur = 0.14, type = 'sine', gain = 0.06, delay = 0, attack = 0.008, out = null }) {
  if (!live()) return;
  try {
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to !== freq) o.frequency.exponentialRampToValueAtTime(Math.max(to, 1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(out || sfx);
    o.start(t);
    o.stop(t + dur + 0.03);
  } catch { /* audio is optional */ }
}

function noise({ dur = 0.08, gain = 0.05, delay = 0, type = 'bandpass', freq = 2000, to = freq, q = 1, attack = 0.002, out = null }) {
  if (!live()) return;
  try {
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(freq, t);
    if (to !== freq) f.frequency.exponentialRampToValueAtTime(Math.max(to, 20), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(out || sfx);
    src.start(t, Math.random() * 0.5);
    src.stop(t + dur + 0.03);
  } catch { /* ignore */ }
}

// A pentatonic ladder: each safe answer in a row climbs one step.
const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760];
const jitter = (n, amt = 0.04) => n * (1 + (Math.random() * 2 - 1) * amt);

function duck(to = 0.15, back = 1.2) {
  if (!live() || !hum) return;
  const t = ctx.currentTime;
  bed.gain.cancelScheduledValues(t);
  bed.gain.setTargetAtTime(hum.level * to, t, 0.05);
  bed.gain.setTargetAtTime(hum.level, t + back, 0.4);
}

export const sound = {
  /** A soft key click for each letter typed. */
  key() {
    noise({ dur: 0.03, gain: 0.05, type: 'highpass', freq: jitter(3200, 0.12), q: 0.7 });
    tone({ freq: jitter(1900, 0.06), to: 1200, dur: 0.025, type: 'triangle', gain: 0.012 });
  },
  backspace() { noise({ dur: 0.04, gain: 0.04, type: 'bandpass', freq: 1400, to: 900, q: 1.5 }); },
  /** A chunky button press. */
  press() {
    tone({ freq: 190, to: 110, dur: 0.07, type: 'sine', gain: 0.12, attack: 0.003 });
    noise({ dur: 0.03, gain: 0.05, type: 'bandpass', freq: 2600, q: 1.2 });
  },
  /** Submitting an answer: a satisfying thunk. */
  submit() {
    tone({ freq: 150, to: 70, dur: 0.12, type: 'sine', gain: 0.16, attack: 0.002 });
    noise({ dur: 0.05, gain: 0.06, type: 'lowpass', freq: 900, q: 0.7 });
    tone({ freq: 600, to: 420, dur: 0.05, type: 'triangle', gain: 0.025, delay: 0.01 });
  },
  /** A road turning red: one deep thud. The split roads play three, with a silence before the last. */
  thud(last = false) {
    tone({ freq: last ? 70 : 82, to: 38, dur: last ? 0.5 : 0.32, type: 'sine', gain: last ? 0.26 : 0.2, attack: 0.003 });
    noise({ dur: 0.12, gain: 0.05, type: 'lowpass', freq: 380, q: 0.8 });
  },
  /** One place up the board. */
  climbTick(i = 0, loud = 1) { tone({ freq: 1200 + i * 60, dur: 0.035, type: 'square', gain: 0.018 * loud }); },
  /** Indicator click, then a whoosh down the side street, pitched up by the streak. */
  safe(streak = 1) {
    tone({ freq: 2300, dur: 0.018, type: 'square', gain: 0.02 });
    tone({ freq: 1700, dur: 0.018, type: 'square', gain: 0.016, delay: 0.09 });
    const f = LADDER[Math.min(LADDER.length - 1, Math.max(0, streak - 1))];
    tone({ freq: f, dur: 0.18, type: 'triangle', gain: 0.07, delay: 0.14 });
    tone({ freq: f * 1.5, dur: 0.22, type: 'sine', gain: 0.035, delay: 0.2 });
    noise({ dur: 0.45, gain: 0.05, type: 'bandpass', freq: 500, to: 2600, q: 0.9, attack: 0.15, delay: 0.12 });
  },
  /** A close call: the safe sound with a star sparkle on top. */
  star(streak = 1) {
    sound.safe(streak);
    [1568, 2093, 2637].forEach((f, i) => tone({ freq: f, dur: 0.16, type: 'sine', gain: 0.03, delay: 0.32 + i * 0.06 }));
  },
  /** The best sound in the game: the traffic cuts out and a warm chime rises. */
  secret() {
    duck(0.02, 2.4);
    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093];
    chord.forEach((f, i) => {
      tone({ freq: f, dur: 1.4 - i * 0.08, type: 'sine', gain: 0.05, delay: 0.1 + i * 0.085, attack: 0.03 });
      tone({ freq: f * 2.005, dur: 0.9, type: 'sine', gain: 0.012, delay: 0.14 + i * 0.085, attack: 0.05 });
    });
    noise({ dur: 1.6, gain: 0.025, type: 'highpass', freq: 6000, q: 0.5, attack: 0.4, delay: 0.1 });
  },
  /** Crash: a cartoon bonk, a rattling hubcap and a sad little horn. */
  crash() {
    tone({ freq: 330, to: 90, dur: 0.16, type: 'square', gain: 0.07, attack: 0.002 });
    tone({ freq: 120, to: 60, dur: 0.2, type: 'sine', gain: 0.16, attack: 0.002 });
    for (let i = 0; i < 6; i++) {
      const t = 0.16 + i * (0.09 - i * 0.008);
      noise({ dur: 0.03, gain: 0.05 * (1 - i / 7), type: 'bandpass', freq: jitter(5200, 0.15), q: 8, delay: t });
      tone({ freq: jitter(3400, 0.1), dur: 0.03, type: 'triangle', gain: 0.012 * (1 - i / 7), delay: t });
    }
    tone({ freq: 392, to: 370, dur: 0.16, type: 'square', gain: 0.025, delay: 0.62 });
    tone({ freq: 330, to: 294, dur: 0.3, type: 'square', gain: 0.025, delay: 0.8 });
  },
  /** Caught: brakes screech, horns pile up, then the engine dies. */
  gridlock() {
    duck(0.0, 3.5);
    noise({ dur: 0.7, gain: 0.07, type: 'bandpass', freq: 3200, to: 2200, q: 12, attack: 0.02 });
    tone({ freq: 2900, to: 2300, dur: 0.6, type: 'sawtooth', gain: 0.008, attack: 0.02 });
    [[311, 0.55], [370, 0.7], [277, 0.82], [415, 0.95], [330, 1.05], [294, 1.15]].forEach(([f, d], i) => {
      tone({ freq: f, dur: 0.5 + i * 0.05, type: 'square', gain: 0.022, delay: d, attack: 0.01 });
      tone({ freq: f * 1.26, dur: 0.5 + i * 0.05, type: 'square', gain: 0.014, delay: d, attack: 0.01 });
    });
    tone({ freq: 110, to: 28, dur: 1.4, type: 'sawtooth', gain: 0.05, delay: 1.6, attack: 0.05 });
    noise({ dur: 1.2, gain: 0.03, type: 'lowpass', freq: 300, to: 60, delay: 1.6, attack: 0.05 });
  },
  /** The timer's last seconds: a heartbeat. */
  heartbeat(fast = false) {
    const beat = (d) => {
      tone({ freq: 62, to: 44, dur: 0.14, type: 'sine', gain: 0.22, delay: d, attack: 0.006 });
      tone({ freq: 58, to: 42, dur: 0.12, type: 'sine', gain: 0.15, delay: d + 0.2, attack: 0.006 });
    };
    beat(0);
    if (fast) beat(0.5);
  },
  tick() { sound.heartbeat(false); },
  deadend() { sound.crash(); },
  /** Leaving the city: the only real music in the game. */
  escape() {
    duck(0.0, 8);
    const bpm = 0.21;
    const melody = [659.25, 783.99, 880, 1046.5, 987.77, 880, 783.99, 880, 1046.5, 1318.51];
    melody.forEach((f, i) => tone({ freq: f, dur: bpm * 1.8, type: 'triangle', gain: 0.06, delay: 0.2 + i * bpm, attack: 0.02 }));
    [[261.63, 329.63, 392], [349.23, 440, 523.25], [392, 493.88, 587.33], [523.25, 659.25, 783.99]].forEach((ch, k) => {
      ch.forEach((f) => tone({ freq: f, dur: bpm * 2.6, type: 'sine', gain: 0.035, delay: 0.2 + k * bpm * 2.5, attack: 0.08 }));
      tone({ freq: ch[0] / 2, dur: bpm * 2.4, type: 'triangle', gain: 0.06, delay: 0.2 + k * bpm * 2.5, attack: 0.02 });
    });
    [0, 1, 2].forEach((i) => tone({ freq: 2400 + i * 300, to: 3200, dur: 0.08, type: 'sine', gain: 0.012, delay: 2.4 + i * 0.13 }));
  },
};

/** The opening's voices: /audio/<name>.mp3. A clip that isn't there, or isn't ready, is just silent. */
export function loadVoices(names) {
  const clips = {}, loading = {}; let now = [];
  for (const n of names) loading[n] = fetch(`/audio/${n}.mp3`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status))).then((b) => ac()?.decodeAudioData(b)).then((b) => { clips[n] = b; }).catch(() => {});
  return {
    /** Sound is awake and this clip has loaded, or it has taken too long and we go on without. Call it from a tap. */
    ready: (n) => Promise.race([Promise.all([ac()?.resume(), loading[n]]), new Promise((r) => setTimeout(r, 2500))]).catch(() => {}),
    play(n) { if (!live() || !clips[n]) return; const s = ctx.createBufferSource(); s.buffer = clips[n]; const g = ctx.createGain(); g.gain.value = 0.72; s.connect(g).connect(sfx); s.start(); now.push(s); },
    stop() { for (const s of now) try { s.stop(); } catch { /* it had finished */ } now = []; },
  };
}

/** The jumpscare horn: two low blasts. */
export function horn() {
  tone({ freq: 233, dur: 0.55, type: 'sawtooth', gain: 0.09 });
  tone({ freq: 294, dur: 0.55, type: 'sawtooth', gain: 0.07 });
}

/**
 * The jumpscare, in two parts. scareQuiet(): the city goes silent and a far-off engine creeps closer.
 * scareHit(): an air horn, a roaring blast and a sub-bass boom all at once. Loud for a moment, but it runs
 * through a limiter so it never spikes painfully on headphones.
 */
export function scareQuiet(ms = 2200) {
  if (!live()) return;
  if (bed) { bed.gain.cancelScheduledValues(ctx.currentTime); bed.gain.setTargetAtTime(0, ctx.currentTime, 0.08); }
  const d = ms / 1000;
  tone({ freq: 38, to: 52, dur: d, type: 'sawtooth', gain: 0.03, attack: d * 0.9 });
  noise({ dur: d, gain: 0.02, type: 'lowpass', freq: 120, to: 260, attack: d * 0.9 });
  tone({ freq: 196, dur: 0.5, type: 'sawtooth', gain: 0.006, delay: d * 0.35, attack: 0.1 }); // a horn, very far away
}
export function scareHit() {
  if (!live()) return;
  let out = sfx;
  try {
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -20; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.2;
    const g = ctx.createGain(); g.gain.value = 0.8;
    lim.connect(g).connect(sfx);
    out = lim;
  } catch { /* fall back to the normal chain */ }
  [174.6, 220, 261.6].forEach((f) => {
    tone({ freq: f, dur: 1.1, type: 'sawtooth', gain: 0.16, attack: 0.004, out });
    tone({ freq: f * 1.012, dur: 1.1, type: 'sawtooth', gain: 0.1, attack: 0.004, out });
  });
  noise({ dur: 0.9, gain: 0.35, type: 'lowpass', freq: 5000, to: 400, attack: 0.003, out });
  tone({ freq: 70, to: 30, dur: 0.9, type: 'sine', gain: 0.5, attack: 0.002, out });
  noise({ dur: 0.5, gain: 0.12, type: 'bandpass', freq: 2600, to: 1800, q: 6, delay: 0.05, out }); // tyre scream
}
export function bonk() { sound.crash(); }

/* ---------- The city hum ---------- */
// A low engine drone and distant traffic. Each area changes its colour: tunnels echo, the open road has birds.
const AREA = {
  downtown: { drone: 55, traffic: 700, level: 0.5 },
  backstreets: { drone: 52, traffic: 520, level: 0.42 },
  overpass: { drone: 58, traffic: 900, level: 0.5 },
  tunnels: { drone: 49, traffic: 380, level: 0.55, echo: true },
  pass: { drone: 46, traffic: 300, level: 0.38 },
  openroad: { drone: 62, traffic: 1200, level: 0.3, birds: true },
};

export function startHum(area = 'downtown') {
  if (!ac() || hum) { setArea(area); return; }
  try {
    const engine = ctx.createOscillator(); engine.type = 'sawtooth'; engine.frequency.value = 55;
    const engineLp = ctx.createBiquadFilter(); engineLp.type = 'lowpass'; engineLp.frequency.value = 160;
    const engineG = ctx.createGain(); engineG.gain.value = 0.05;
    const wobble = ctx.createOscillator(); wobble.frequency.value = 0.7;
    const wobbleG = ctx.createGain(); wobbleG.gain.value = 1.5;
    wobble.connect(wobbleG).connect(engine.frequency);
    const traffic = ctx.createBufferSource(); traffic.buffer = noiseBuf; traffic.loop = true;
    const trafficF = ctx.createBiquadFilter(); trafficF.type = 'bandpass'; trafficF.frequency.value = 700; trafficF.Q.value = 0.6;
    const trafficG = ctx.createGain(); trafficG.gain.value = 0.05;
    const delay = ctx.createDelay(1); delay.delayTime.value = 0.23;
    const fb = ctx.createGain(); fb.gain.value = 0;
    const mix = ctx.createGain(); mix.gain.value = 1;
    engine.connect(engineLp).connect(engineG).connect(mix);
    traffic.connect(trafficF).connect(trafficG).connect(mix);
    mix.connect(bed);
    mix.connect(delay); delay.connect(fb).connect(delay); fb.connect(bed);
    engine.start(); wobble.start(); traffic.start();
    hum = { engine, trafficF, fb, level: 0.5, area: null, birdTimer: 0 };
    setArea(area);
  } catch { hum = null; }
}

export function setArea(area) {
  if (!hum || !ctx) return;
  const a = AREA[area] || AREA.downtown;
  const t = ctx.currentTime;
  hum.area = area;
  hum.level = a.level * 0.5;
  hum.engine.frequency.setTargetAtTime(a.drone, t, 0.8);
  hum.trafficF.frequency.setTargetAtTime(a.traffic, t, 0.8);
  hum.fb.gain.setTargetAtTime(a.echo ? 0.42 : 0, t, 0.3);
  bed.gain.setTargetAtTime(hum.level, t, 0.6);
  clearInterval(hum.birdTimer);
  if (a.birds) hum.birdTimer = setInterval(() => {
    if (!live()) return;
    const f = jitter(3000, 0.2);
    tone({ freq: f, to: f * 1.3, dur: 0.07, type: 'sine', gain: 0.012, out: bed });
    tone({ freq: f * 1.1, to: f * 0.9, dur: 0.06, type: 'sine', gain: 0.01, delay: 0.1, out: bed });
  }, 1400);
}

/* ---------- The Premium car's engine ---------- */

let engine = null;
const revs = (fn) => { if (engine && ctx) fn(engine); };
export const motor = {
  start() { if (!engine && live()) engine = createEngine(ctx, sfx, { kind: 'scream', level: 0.32 }); },
  /** Works harder over `ms`, as the time to answer runs out. */
  growl(ms) { revs((e) => { e.growl(0); if (ms > 1500) e.growl(1, ms, 0.7); }); },
  roar: (big) => revs((e) => e.roar(big)),
  die: () => revs((e) => e.die()),
  stop() { revs((e) => e.stop()); engine = null; },
};

export function stopHum() {
  if (!hum || !ctx) return;
  hum.level = 0; // a duck in progress comes back to silence
  bed.gain.cancelScheduledValues(ctx.currentTime);
  bed.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
  clearInterval(hum.birdTimer);
}
