import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx.addInitScript(() => localStorage.setItem('detour:v1', JSON.stringify({ tutorialSeen: true })));
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
await p.goto('http://localhost:4700/play.html?day=0', { waitUntil: 'networkidle' });
await p.click('#start-go'); await p.waitForTimeout(800);
const qs = await p.evaluate(async () => { const m = await import('/js/data/questions.js'); return m.DAYS[0].map(id => m.QUESTIONS.find(q => q.id === id)); });
for (let i = 0; i < 2; i++) { await p.fill('#q-input', qs[i].used[0].answer); await p.press('#q-input','Enter'); await p.waitForFunction(() => !document.getElementById('q-input').disabled, null, { timeout: 8000 }); }
await p.screenshot({ path: '/home/user/detour/lab/shots-ui/phone-play-3d-q3.png' });
await p.fill('#q-input', qs[2].top3[0].answer); await p.press('#q-input','Enter'); await p.waitForTimeout(700);
await p.screenshot({ path: '/home/user/detour/lab/shots-ui/phone-play-3d-gridlock.png' });
await p.waitForTimeout(1500);
await p.screenshot({ path: '/home/user/detour/lab/shots-ui/phone-play-3d-results.png' });
console.log(errs.join('\n') || 'no errors');
await b.close();
