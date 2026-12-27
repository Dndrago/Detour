import { createRequire } from 'node:module';
const require = createRequire('/opt/node-tools/node_modules/');
const { chromium } = require('playwright-core');
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--disable-webgl', '--disable-3d-apis'] });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
await p.goto('http://localhost:4730/index.html?tour=1', { waitUntil: 'networkidle' });
await new Promise((r) => setTimeout(r, 1500));
for (let i = 0; i < 6; i++) { await p.keyboard.press('Space'); await new Promise((r) => setTimeout(r, 300)); }
await new Promise((r) => setTimeout(r, 1800));
await p.screenshot({ path: '/home/user/detour/lab/shots-u3/fallback-final.png' });
console.log('errors', errs);
await b.close();
