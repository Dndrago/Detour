// The Premium car's engine, made live from sound waves so it can follow the car. It growls while you think and roars when you get one right.
// One oscillator turns once per engine cycle (two turns of the crank). Its overtones are the cylinders firing.
const KINDS = {
  deep: { cylinders: 8, uneven: 0.55, idle: 720, top: 5600, body: [95, 240, 620], bright: 2600 },
  scream: { cylinders: 10, uneven: 0.2, idle: 950, top: 8200, body: [130, 480, 1500], bright: 5200 },
};

export function createEngine(ctx, out, { kind = 'deep', level = 0.5 } = {}) {
  const k = KINDS[kind]; const N = 160; let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const re = new Float32Array(N), im = new Float32Array(N);
  for (let n = 1; n < N; n++) {
    // Loudest where every cylinder adds up, then each bank of them, then the rough bits between.
    const each = n % k.cylinders === 0 ? 1 : n % (k.cylinders / 2) === 0 ? 0.6 : n % 2 === 0 ? k.uneven * 0.45 : k.uneven * 0.28;
    const a = each / (n / k.cylinders + 0.35) ** 0.85, p = rnd() * Math.PI * 2; re[n] = a * Math.cos(p); im[n] = a * Math.sin(p);
  }
  const wave = ctx.createPeriodicWave(re, im);
  const rate = ctx.createConstantSource(); rate.offset.value = k.idle / 120;
  const lope = ctx.createOscillator(), lopeG = ctx.createGain(); lope.frequency.value = 2.3; lopeG.gain.value = 0.16; lope.connect(lopeG).connect(rate.offset);
  const mix = ctx.createGain(); mix.gain.value = 0.55;
  const oscs = [1, 1.004].map((r) => { const o = ctx.createOscillator(); o.setPeriodicWave(wave); o.frequency.value = 0; const g = ctx.createGain(); g.gain.value = r; rate.connect(g).connect(o.frequency); o.connect(mix); return o; });
  // rushing air
  const buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = rnd() * 2 - 1;
  const air = ctx.createBufferSource(); air.buffer = buf; air.loop = true; const airF = ctx.createBiquadFilter(); airF.type = 'bandpass'; airF.frequency.value = 500; airF.Q.value = 0.6; const airG = ctx.createGain(); airG.gain.value = 0.03; air.connect(airF).connect(airG).connect(mix);
  const push = ctx.createGain(); push.gain.value = 1.2; const bend = ctx.createWaveShaper(); const curve = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = (i / 511.5) - 1; curve[i] = Math.tanh(x * 2.6 + 0.25) - Math.tanh(0.25); } bend.curve = curve; bend.oversample = '2x';
  let node = mix.connect(push).connect(bend);
  for (const [i, f] of k.body.entries()) { const b = ctx.createBiquadFilter(); b.type = 'peaking'; b.frequency.value = f; b.Q.value = 1.1; b.gain.value = [7, 5, 3][i]; node = node.connect(b); }
  const lid = ctx.createBiquadFilter(); lid.type = 'lowpass'; lid.frequency.value = 420; lid.Q.value = 0.4;
  const floor = ctx.createBiquadFilter(); floor.type = 'highpass'; floor.frequency.value = 38;
  const vol = ctx.createGain(); vol.gain.value = 0;
  node.connect(lid).connect(floor).connect(vol).connect(out);
  for (const s of [rate, lope, air, ...oscs]) s.start();
  const REST = 0.16 * level;
  vol.gain.setTargetAtTime(REST, ctx.currentTime, 0.4);

  /** One pop from the exhaust. */
  function pop(t, a) {
    const s = ctx.createBufferSource(); s.buffer = buf; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900 + rnd() * 1400; const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * level, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.07 + rnd() * 0.05);
    s.connect(f).connect(g).connect(out); s.start(t, rnd() * 0.8, 0.16);
  }
  /** steps: [seconds to get there, revs from 0 (idle) to 1 (flat out), how hard it's working 0 to 1] */
  function drive(steps, t = ctx.currentTime) {
    const ps = [rate.offset, lid.frequency, vol.gain, push.gain, airG.gain, airF.frequency];
    for (const p of ps) { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); }
    for (const [dt, r, load] of steps) {
      t += dt; const rpm = k.idle + (k.top - k.idle) * r;
      rate.offset.linearRampToValueAtTime(rpm / 120, t); lid.frequency.exponentialRampToValueAtTime(420 + k.bright * (0.35 * r + 0.65 * load * r), t);
      vol.gain.linearRampToValueAtTime(REST + level * (0.24 * r + 0.32 * load), t); push.gain.linearRampToValueAtTime(1.2 + load * 2.2, t); airG.gain.linearRampToValueAtTime(0.03 + 0.12 * r, t); airF.frequency.exponentialRampToValueAtTime(500 + 1800 * r, t);
    }
    return t;
  }
  return {
    /** The growl while you think: `x` from 0 to 1 as time runs out, getting there over `ms`, after `wait` seconds. */
    growl(x = 0, ms = 600, wait = 0) { drive([...(wait ? [[wait, 0.03, 0]] : []), [ms / 1000, 0.03 + x * 0.16, x * 0.25]]); },
    /** Right answer: up through a gear, then off the throttle with a few pops. `big` holds it longer. */
    roar(big = false) {
      const t0 = ctx.currentTime;
      drive([[0.09, 0.2, 0.8], [0.5, 0.86, 1], [0.07, 0.56, 0.3], [big ? 1.1 : 0.55, big ? 1 : 0.92, 1], [0.12, 0.8, 0], [0.9, 0.12, 0], [0.5, 0.03, 0]], t0);
      const off = t0 + (big ? 1.86 : 1.31); for (const [at, a] of [[0.05, 0.5], [0.16, 0.32], [0.24, 0.45], [0.42, 0.25], [0.6, 0.16]]) pop(off + at, a);
    },
    /** Wrong answer: it dies. */
    die() { drive([[0.12, 0.2, 0], [0.7, -0.09, 0]]); vol.gain.linearRampToValueAtTime(0, ctx.currentTime + 1); },
    stop() { vol.gain.cancelScheduledValues(ctx.currentTime); vol.gain.setTargetAtTime(0, ctx.currentTime, 0.12); setTimeout(() => { for (const s of [rate, lope, air, ...oscs]) s.stop(); vol.disconnect(); }, 700); },
  };
}
