// Headless screenshots of lab/world.html at every home stop.
// Usage: serve the repo on :4600, then
//   PW=/path/to/playwright-core/index.mjs node lab/shoot-world.mjs [extra query]
const { chromium } = await import(process.env.PW || 'playwright-core');
import { mkdirSync } from 'node:fs';

const base = process.env.BASE || 'http://localhost:4600/lab/world.html';
const extra = process.argv[2] || '';
const out = new URL('./shots/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--headless=new', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const sizes = [['desk', 1440, 900], ['phone', 390, 844]];
const stops = (process.env.STOPS || '0,1,2,3,4,5').split(',').map(Number);
const errors = [];
for (const [name, w, h] of sizes) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  page.on('console', (m) => { if ((m.type() === 'error' || m.type() === 'warning') && !m.text().includes('GPU stall')) errors.push(`${name}: ${m.type()}: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${name}: pageerror: ${e.message}`));
  await page.goto(`${base}?ui=0&tier=high${extra}`);
  await page.waitForFunction(() => window.lab !== undefined, null, { timeout: 60000 });
  for (const i of stops) {
    await page.evaluate((i) => { window.lab.goToDistrict(i, { instant: true }); window.lab.setScroll(i / 5); }, i);
    if (process.env.ACTION) await page.evaluate((a) => window.lab[a](), process.env.ACTION);
    await page.waitForTimeout(Number(process.env.WAIT || 1500));
    const file = `${out}${name}-${(i / 5).toFixed(1)}${process.env.TAG || ''}.png`;
    await page.screenshot({ path: file });
    const s = await page.evaluate(() => window.lab.stats());
    console.log(file, JSON.stringify(s));
  }
  await page.close();
}
await browser.close();
console.log(errors.length ? errors.join('\n') : 'console clean');
