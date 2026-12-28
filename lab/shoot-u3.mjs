// Update 3 harness: first-visit tour, redemption (blocked answer, skip), yesterday. node lab/shoot-u3.mjs [phone|desk]
import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');

const BASE = 'http://localhost:4730';
const OUT = '/home/user/detour/lab/shots-u3';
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
const RETURNING = { profile: { tutorialSeen: true }, tour: 'skipped' };

async function page(size, seed, extra = {}) {
  const ctx = await browser.newContext({ viewport: { width: size.width, height: size.height }, isMobile: !!size.isMobile, hasTouch: !!size.hasTouch, deviceScaleFactor: size.deviceScaleFactor || 1, ...extra });
  if (seed) await ctx.addInitScript((s) => {
    if (!sessionStorage.getItem('seeded')) {
      localStorage.setItem('detour:v1', JSON.stringify(s.profile));
      localStorage.setItem('detour:tour', s.tour);
      sessionStorage.setItem('seeded', '1');
    }
  }, seed);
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
const todayQs = (p) => p.evaluate(async () => {
  const m = await import('/js/data/questions.js');
  const d = await import('/js/game/daily.js');
  return d.getDaily({ date: new Date(), questions: m.QUESTIONS, days: m.SCHEDULE, launchDate: m.LAUNCH_DATE }).questions;
});

for (const size of sizes) {
  const n = size.name;

  // ---- 1. Brand-new visitor on the home page: offer, then the tour.
  const h = await page(size, null);
  await h.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' });
  await sleep(1800);
  await h.screenshot({ path: `${OUT}/${n}-t0-offer.png` });
  await h.click('.tour-offer [data-act="watch"]');
  await sleep(1200); await h.screenshot({ path: `${OUT}/${n}-t1.png` });
  await sleep(3400); await h.screenshot({ path: `${OUT}/${n}-t2-auto.png` });
  await h.mouse.click(size.width / 2, size.height / 3); await sleep(900);
  await h.screenshot({ path: `${OUT}/${n}-t3-tap.png` });
  await h.keyboard.press('Space'); await sleep(2200);
  await h.screenshot({ path: `${OUT}/${n}-t4-space.png` });
  await h.keyboard.press('Space'); await sleep(900);
  await h.screenshot({ path: `${OUT}/${n}-t5.png` });
  await h.keyboard.press('Space'); await sleep(900); await h.keyboard.press('Space'); await sleep(2400);
  await h.screenshot({ path: `${OUT}/${n}-t6-final.png` });
  console.log(n, 'tour state', await h.evaluate(() => ({ tour: localStorage.getItem('detour:tour'), prof: localStorage.getItem('detour:v1') })));
  await h.keyboard.press('Escape'); await sleep(600);
  await h.screenshot({ path: `${OUT}/${n}-t7-after.png` });
  // Returning: reload, no dialog
  await h.reload({ waitUntil: 'networkidle' }); await sleep(1500);
  console.log(n, 'dialog on return:', await h.evaluate(() => !!document.querySelector('.tour-offer')));
  await h.click('[data-open="howto"]'); await sleep(400);
  await h.screenshot({ path: `${OUT}/${n}-howto.png` });
  await h.context().close();

  // ---- 2. Brand-new visitor on play.html: offer over the practice, skip.
  const f = await page(size, null);
  await f.goto(`${BASE}/play.html`, { waitUntil: 'networkidle' });
  await sleep(900);
  await f.screenshot({ path: `${OUT}/${n}-p0-offer.png` });
  await f.click('.tour-offer [data-act="skip"]'); await sleep(500);
  await f.screenshot({ path: `${OUT}/${n}-p1-practice.png` });
  await f.context().close();

  // ---- 3. Daily gridlock on question 2, redemption with a blocked answer.
  const p = await page(size, RETURNING);
  await p.goto(`${BASE}/play.html`, { waitUntil: 'networkidle' });
  await sleep(600);
  await p.screenshot({ path: `${OUT}/${n}-d0-start.png` });
  const qs = await todayQs(p);
  await p.click('#start-go'); await sleep(500);
  await answer(p, qs[0].used[1].answer, null);
  await sleep(1500);
  await p.fill('#q-input', qs[1].top3[2].answer); await p.press('#q-input', 'Enter');
  await p.waitForSelector('#screen-results:not([hidden])', { timeout: 6000 });
  await sleep(1600);
  await p.screenshot({ path: `${OUT}/${n}-d1-results.png` });
  await p.screenshot({ path: `${OUT}/${n}-d1-results-full.png`, fullPage: true });
  await p.click('#r-redeem-go');
  await p.waitForSelector('#screen-start:not([hidden])'); await sleep(500);
  await p.screenshot({ path: `${OUT}/${n}-r0-start.png` });
  await p.click('#start-go'); await sleep(500);
  await p.fill('#q-input', qs[0].used[1].answer); await p.press('#q-input', 'Enter'); await sleep(260);
  await p.screenshot({ path: `${OUT}/${n}-r1-blocked.png` });
  await answer(p, qs[0].used[2].answer, null); await sleep(1500);
  await p.fill('#q-input', qs[1].top3[2].answer); await p.press('#q-input', 'Enter'); await sleep(260);
  await p.screenshot({ path: `${OUT}/${n}-r2-blocked-top3.png` });
  await answer(p, qs[1].used[0].answer, null); await sleep(1500);
  await p.fill('#q-input', qs[2].top3[0].answer); await p.press('#q-input', 'Enter');
  await p.waitForSelector('#screen-results:not([hidden])', { timeout: 6000 });
  await sleep(1600);
  await p.screenshot({ path: `${OUT}/${n}-r3-results.png` });
  await p.screenshot({ path: `${OUT}/${n}-r3-results-full.png`, fullPage: true });
  // Already played, with redemption used
  await p.goto(`${BASE}/play.html`, { waitUntil: 'networkidle' }); await sleep(900);
  await p.screenshot({ path: `${OUT}/${n}-r4-already.png` });
  // Redemption again: bounced to results
  await p.goto(`${BASE}/play.html?mode=redemption`, { waitUntil: 'networkidle' }); await sleep(900);
  console.log(n, 'redemption twice ->', await p.evaluate(() => document.getElementById('screen-results').hidden ? 'not results' : 'results'));
  // ---- 4. Yesterday's run (warm-up on run #1)
  await p.click('#r-yesterday'); await p.waitForSelector('#screen-start:not([hidden])'); await sleep(500);
  await p.screenshot({ path: `${OUT}/${n}-y0-start.png` });
  await p.click('#start-go'); await sleep(500);
  await p.screenshot({ path: `${OUT}/${n}-y1-q.png` });
  const yq = await p.evaluate(async () => {
    const m = await import('/js/data/questions.js');
    const prompt = document.getElementById('q-prompt').textContent;
    return m.QUESTIONS.find((x) => x.prompt === prompt);
  });
  await p.fill('#q-input', yq.top3[0].answer); await p.press('#q-input', 'Enter');
  await p.waitForSelector('#screen-results:not([hidden])', { timeout: 6000 }); await sleep(1500);
  await p.screenshot({ path: `${OUT}/${n}-y2-results.png` });
  await p.reload({ waitUntil: 'networkidle' }); await sleep(800);
  console.log(n, 'yesterday reload ->', await p.evaluate(() => document.querySelector('.r-run')?.textContent));
  // Home for a returning player
  await p.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' }); await sleep(1200);
  await p.screenshot({ path: `${OUT}/${n}-home-returning.png` });
  await p.context().close();

  // ---- 5. Gridlock on question 1, skip redemption: answers revealed.
  const s = await page(size, RETURNING);
  await s.goto(`${BASE}/play.html`, { waitUntil: 'networkidle' }); await sleep(500);
  const qs2 = await todayQs(s);
  await s.click('#start-go'); await sleep(500);
  await s.fill('#q-input', qs2[0].top3[2].answer); await s.press('#q-input', 'Enter');
  await s.waitForSelector('#screen-results:not([hidden])', { timeout: 6000 }); await sleep(1400);
  await s.goto(`${BASE}/index.html`, { waitUntil: 'networkidle' }); await sleep(1000);
  await s.screenshot({ path: `${OUT}/${n}-home-redeem-lane.png` });
  await s.goto(`${BASE}/play.html`, { waitUntil: 'networkidle' }); await sleep(900);
  await s.screenshot({ path: `${OUT}/${n}-s0-already-offer.png` });
  await s.click('#r-redeem-skip'); await sleep(900);
  await s.screenshot({ path: `${OUT}/${n}-s1-revealed.png` });
  await s.context().close();
}

// ---- 6. Reduced motion tour, phone.
const rm = await page(sizes[0], null, { reducedMotion: 'reduce' });
await rm.goto(`${BASE}/index.html?tour=1`, { waitUntil: 'networkidle' });
await sleep(1200); await rm.screenshot({ path: `${OUT}/rm-t1.png` });
await rm.keyboard.press('Space'); await rm.keyboard.press('Space'); await sleep(900);
await rm.screenshot({ path: `${OUT}/rm-t3.png` });
await rm.context().close();

console.log(errors.length ? errors.join('\n') : 'no console errors');
await browser.close();
