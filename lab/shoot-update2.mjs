// Update 2 harness: roads, stars, secret road, results, endless. node lab/shoot-update2.mjs [phone|desk]
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');

const BASE = 'http://localhost:4720';
const OUT = '/home/user/detour/lab/shots-u2';
const only = process.argv[2] || '';
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-features=PointerLock'],
});
const sizes = [
  { name: 'phone', width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  { name: 'desk', width: 1440, height: 900 },
].filter((s) => !only || s.name === only);
const errors = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function page(size, storage) {
  const ctx = await browser.newContext({ viewport: { width: size.width, height: size.height }, isMobile: !!size.isMobile, hasTouch: !!size.hasTouch, deviceScaleFactor: size.deviceScaleFactor || 1 });
  if (storage) await ctx.addInitScript((s) => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('detour:v1', s); sessionStorage.setItem('seeded', '1'); } }, JSON.stringify(storage));
  const p = await ctx.newPage();
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${size.name}] ${m.type()}: ${m.text()}`); });
  p.on('pageerror', (e) => errors.push(`[${size.name}] pageerror: ${e.message}`));
  return p;
}
const ready = (p) => p.waitForFunction(() => !document.getElementById('q-input').disabled || !document.getElementById('screen-results').hidden, null, { timeout: 12000 });
async function answer(p, text, shotName, at = 320) {
  await p.fill('#q-input', text); await p.press('#q-input', 'Enter');
  if (shotName) { await sleep(at); await p.screenshot({ path: `${OUT}/${shotName}.png` }); }
  await ready(p);
}

for (const size of sizes) {
  const n = size.name;
  // ---- Daily run hitting every road kind, then a gridlock.
  const p = await page(size, { tutorialSeen: true });
  await p.goto(`${BASE}/play.html`, { waitUntil: 'networkidle' });
  await sleep(500);
  await p.click('#start-go'); await sleep(500);
  const qs = await p.evaluate(async () => {
    const m = await import('/js/data/questions.js');
    return m.DAYS[0].map((id) => m.QUESTIONS.find((q) => q.id === id));
  });
  const used = (q, k) => (k === 'close' ? q.used[0] : k === 'alley' ? q.used.at(-1) : q.used[Math.floor(q.used.length / 2)]).answer;
  await answer(p, used(qs[0], 'close'), `${n}-d1-close`);
  await answer(p, used(qs[1], 'side'), `${n}-d2-side`);
  await sleep(1600);
  await answer(p, used(qs[2], 'alley'), `${n}-d3-alley`);
  await answer(p, qs[3].secret[0].answer, `${n}-d4-secret`, 520);
  await sleep(1600);
  await p.screenshot({ path: `${OUT}/${n}-d5-hud.png` });
  await answer(p, used(qs[4], 'close'), null);
  await sleep(1600);
  await p.fill('#q-input', qs[5].top3[0].answer); await p.press('#q-input', 'Enter');
  await sleep(700);
  await p.screenshot({ path: `${OUT}/${n}-d6-gridlock.png` });
  await p.waitForSelector('#screen-results:not([hidden])', { timeout: 6000 });
  await sleep(1800);
  await p.screenshot({ path: `${OUT}/${n}-results.png` });
  await p.screenshot({ path: `${OUT}/${n}-results-full.png`, fullPage: true });
  const info = await p.evaluate(() => ({ rank: document.querySelector('.r-rank')?.textContent, sec: document.querySelector('#r-sec-h')?.textContent, store: localStorage.getItem('detour:v1') }));
  console.log(n, info.rank, '|', info.sec);
  // Already played
  await p.goto(`${BASE}/play.html`, { waitUntil: 'networkidle' });
  await sleep(800);
  await p.screenshot({ path: `${OUT}/${n}-already.png` });
  // Into endless
  await p.click('#r-endless');
  await p.waitForSelector('#screen-start:not([hidden])');
  await sleep(500);
  await p.screenshot({ path: `${OUT}/${n}-e0-start.png` });
  await p.click('#start-go'); await sleep(500);
  const pick = async (kind) => p.evaluate(async (kind) => {
    const m = await import('/js/data/questions.js');
    const prompt = document.getElementById('q-prompt').textContent;
    const q = m.QUESTIONS.find((x) => x.prompt === prompt);
    if (kind === 'top') return q.top3[0].answer;
    if (kind === 'secret') return q.secret[0].answer;
    return q.used[kind === 'close' ? 0 : q.used.length - 1].answer;
  }, kind);
  const plan = n === 'desk' ? ['close', 'alley', 'secret', 'close', 'alley', 'close', 'alley', 'close', 'alley', 'close', 'close'] : ['close', 'alley', 'secret', 'close', 'alley', 'close', 'alley'];
  for (let i = 0; i < plan.length; i++) {
    await answer(p, await pick(plan[i]), i === 2 ? `${n}-e-secret` : null, 520);
    if (i === 1 || i === 9) { await sleep(300); await p.screenshot({ path: `${OUT}/${n}-e-moment${i}.png` }); }
    await sleep(1500);
  }
  await p.screenshot({ path: `${OUT}/${n}-e-hud.png` });
  await p.fill('#q-input', await pick('top')); await p.press('#q-input', 'Enter');
  await p.waitForSelector('#screen-results:not([hidden])', { timeout: 6000 });
  await sleep(900);
  await p.screenshot({ path: `${OUT}/${n}-e-results.png` });
  await p.screenshot({ path: `${OUT}/${n}-e-results-full.png`, fullPage: true });
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('detour:v1')));
  console.log(n, 'endlessBest', st.endlessBest, 'secrets', st.secrets, 'results', Object.keys(st.results));
  // Drive again
  await p.click('#r-again'); await sleep(800);
  await p.screenshot({ path: `${OUT}/${n}-e-again.png` });
  await p.context().close();

  // ---- First-timer lands on endless: tutorial first.
  const t = await page(size, null);
  await t.goto(`${BASE}/play.html?mode=endless`, { waitUntil: 'networkidle' });
  await sleep(600);
  await t.fill('#q-input', 'orange'); await t.press('#q-input', 'Enter'); await sleep(500);
  await t.screenshot({ path: `${OUT}/${n}-tut-close.png` });
  await t.fill('#q-input', 'red'); await t.press('#q-input', 'Enter'); await sleep(300);
  await t.fill('#q-input', 'plaid'); await t.press('#q-input', 'Enter'); await sleep(400);
  await t.screenshot({ path: `${OUT}/${n}-tut-end.png` });
  await t.context().close();

  // ---- Home
  const h = await page(size, null);
  await h.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' });
  await sleep(1000);
  await h.screenshot({ path: `${OUT}/${n}-home-0.png` });
  const top = await h.evaluate(() => document.querySelector('[data-stop="1"]').getBoundingClientRect().top + scrollY);
  await h.evaluate((y) => scrollTo(0, y), top);
  await h.click('[data-try="Ham"]'); await sleep(900);
  await h.screenshot({ path: `${OUT}/${n}-home-1.png` });
  await h.click('[data-open="howto"]'); await sleep(400);
  await h.screenshot({ path: `${OUT}/${n}-howto.png` });
  await h.context().close();
}
console.log(errors.length ? errors.join('\n') : 'no console errors');
await browser.close();
