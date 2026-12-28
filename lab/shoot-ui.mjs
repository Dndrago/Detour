// UI screenshot harness. node lab/shoot-ui.mjs [only]
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');

const BASE = 'http://localhost:4700';
const OUT = '/home/user/detour/lab/shots-ui';
const only = process.argv[2] || '';

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-features=PointerLock'],
});

const sizes = [
  { name: 'desk', width: 1440, height: 900 },
  { name: 'phone', width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
];

const errors = [];
async function page(size, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: size.width, height: size.height }, isMobile: !!size.isMobile, hasTouch: !!size.hasTouch, deviceScaleFactor: size.deviceScaleFactor || 1, reducedMotion: opts.reduced ? 'reduce' : 'no-preference' });
  if (opts.storage) await ctx.addInitScript((s) => { localStorage.setItem('detour:v1', s); }, JSON.stringify(opts.storage));
  const p = await ctx.newPage();
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${size.name}] ${m.type()}: ${m.text()}`); });
  p.on('pageerror', (e) => errors.push(`[${size.name}] pageerror: ${e.message}`));
  return p;
}
const shot = (p, name) => p.screenshot({ path: `${OUT}/${name}.png` });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const returning = { results: { '1': { runNumber: 1, dateKey: '2026-12-27', summary: { safeCount: 3, total: 10, status: 'gridlocked', district: { id: 'backstreets', name: 'Back Streets', minSafe: 2, index: 1 }, endedOn: { prompt: 'x', input: 'x', answer: 'x', rank: 1 }, answers: [] } } }, tutorialSeen: true, settings: { sound: false, colorblind: false } };

for (const size of sizes) {
  if (!only || only === 'home') {
    const p = await page(size);
    await p.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' });
    await sleep(1200);
    const h = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    console.log(size.name, 'home scroll screens', ((h + size.height) / size.height).toFixed(2));
    const stops = await p.evaluate(() => [...document.querySelectorAll('[data-stop]')].map((s) => s.getBoundingClientRect().top + scrollY));
    for (let i = 0; i < stops.length; i++) {
      const y = i === 3 ? stops[i] + size.height * 0.4 : stops[i];
      await p.evaluate((y) => scrollTo(0, y), y);
      await sleep(i === 1 ? 4200 : 900);
      await shot(p, `${size.name}-home-${i}`);
    }
    await p.context().close();
  }
  if (!only || only === 'returning') {
    const p = await page(size, { storage: returning });
    await p.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' });
    await sleep(900);
    await shot(p, `${size.name}-home-returning`);
    await p.context().close();
  }
  if (!only || only === 'play') {
    // Tutorial
    const p = await page(size);
    await p.goto(`${BASE}/play.html`, { waitUntil: 'networkidle' });
    await sleep(700);
    await shot(p, `${size.name}-play-tutorial-1`);
    await p.fill('#q-input', 'orange'); await p.press('#q-input', 'Enter'); await sleep(700);
    await shot(p, `${size.name}-play-tutorial-2`);
    await p.fill('#q-input', 'red'); await p.press('#q-input', 'Enter'); await sleep(500);
    await shot(p, `${size.name}-play-tutorial-3`);
    await p.fill('#q-input', 'plaid'); await p.press('#q-input', 'Enter'); await sleep(500);
    await shot(p, `${size.name}-play-tutorial-4`);
    await p.click('#callout .btn');
    await sleep(700);
    await shot(p, `${size.name}-play-q1`);
    // Answer the first questions safely using the data.
    const qs = await p.evaluate(async () => {
      const m = await import('/js/data/questions.js');
      const d = await import('/js/game/daily.js');
      return d.getDaily({ date: new Date(), questions: m.QUESTIONS, days: m.DAYS, launchDate: m.LAUNCH_DATE }).questions.map((q) => ({ safe: q.used.map((u) => u.answer), top: q.top3.map((t) => t.answer) }));
    });
    await p.fill('#q-input', 'zzqxv'); await p.press('#q-input', 'Enter'); await sleep(300);
    await shot(p, `${size.name}-play-deadend`);
    for (let i = 0; i < 2; i++) {
      await p.fill('#q-input', qs[i].safe[0]); await p.press('#q-input', 'Enter');
      await sleep(i === 1 ? 500 : 1300);
      if (i === 1) await shot(p, `${size.name}-play-district`);
    }
    await sleep(1400);
    await p.evaluate(() => {});
    await shot(p, `${size.name}-play-q3`);
    await p.fill('#q-input', qs[2].top[1]); await p.press('#q-input', 'Enter');
    await sleep(700);
    await shot(p, `${size.name}-play-gridlock`);
    await sleep(1200);
    await shot(p, `${size.name}-play-results`);
    await p.screenshot({ path: `${OUT}/${size.name}-play-results-full.png`, fullPage: true });
    // Already played
    await p.goto(`${BASE}/play.html`, { waitUntil: 'networkidle' });
    await sleep(700);
    await shot(p, `${size.name}-play-already`);
    // Escape
    await p.goto(`${BASE}/play.html?replay=1&day=1`, { waitUntil: 'networkidle' });
    await sleep(500);
    const qs2 = await p.evaluate(async () => {
      const m = await import('/js/data/questions.js');
      return m.DAYS[1].map((id) => m.QUESTIONS.find((q) => q.id === id).used[0].answer);
    });
    await p.click('#start-go');
    for (const a of qs2) {
      await p.fill('#q-input', a); await p.press('#q-input', 'Enter');
      await p.waitForFunction(() => !document.getElementById('q-input').disabled || !document.getElementById('escape').hidden, null, { timeout: 8000 });
    }
    await sleep(3200);
    await shot(p, `${size.name}-play-escape`);
    await p.click('#escape-go'); await sleep(600);
    await shot(p, `${size.name}-play-escape-results`);
    // Out of fuel
    await p.goto(`${BASE}/play.html?replay=1&day=2`, { waitUntil: 'networkidle' });
    await sleep(400);
    await shot(p, `${size.name}-play-start`);
    await p.click('#start-go');
    await sleep(11500);
    await shot(p, `${size.name}-play-lowfuel`);
    await sleep(5000);
    await shot(p, `${size.name}-play-outoffuel`);
    await p.context().close();
  }
}
if (!only || only === 'reduced') {
  const p = await page(sizes[1], { reduced: true });
  await p.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' });
  await sleep(800);
  await shot(p, 'phone-home-reduced');
  await p.context().close();
}
console.log(errors.length ? errors.join('\n') : 'no console errors');
await browser.close();
