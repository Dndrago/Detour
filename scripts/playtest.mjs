// Makes one self-contained page with the finished game modes, for trying them on a phone before the site is up.
//   node scripts/build.mjs && node scripts/playtest.mjs <folder> flat exit ...
import { cp, mkdir, mkdtemp, rm, readFile, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild'; // comes with wrangler

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [dest, ...ready] = process.argv.slice(2);
if (!dest || !ready.length) throw new Error('Say where to put it and which modes: node scripts/playtest.mjs ../test-drive flat');
const out = await mkdtemp(join(tmpdir(), 'drive-'));
await mkdir(join(out, 'server'), { recursive: true });
for (const d of ['css', 'fonts', 'vendor', 'js']) await cp(join(root, 'dist', d), join(out, d), { recursive: true });
for (const f of ['questions', 'beyond']) await cp(join(root, `js/data/${f}.js`), join(out, `js/data/${f}.js`));
for (const f of ['runs', 'modes', 'content', 'http', 'learned', 'scores']) await cp(join(root, `server/${f}.js`), join(out, `server/${f}.js`));
await cp(join(root, 'scripts/playtest'), join(out, 'garage'), { recursive: true });
await writeFile(join(out, 'garage/ready.js'), `export const READY = ${JSON.stringify(ready)};\n`);

const edit = async (file, changes) => {
  let text = await readFile(join(out, file), 'utf8');
  for (const [from, to] of changes) { if (!text.includes(from)) throw new Error(`${file} no longer has ${from}`); text = text.replaceAll(from, to); }
  await writeFile(join(out, file), text);
};
await edit('css/fonts.css', [['"/fonts/', '"../fonts/']]);
await edit('js/game/releases.js', [['const ALL_OUT = false', 'const ALL_OUT = true']]);
await edit('js/play.js', [['location.search', "(self.PLAY_SEARCH || '')"]]);
let html = await readFile(join(root, 'dist/play.html'), 'utf8');
html = html.replaceAll('="/', '="./').replace(/<link rel="icon".*\n/, '').replace(/<footer[\s\S]*?<\/footer>/, '')
  .replace(/<title>.*<\/title>/, '<title>Test drive</title>\n  <meta name="claude:search" content="A private test drive of a road trivia game on a phone. The player types answers while a yellow car drives through a night city in 3D, and letters burst off the keyboard one question at a time. Also: driving quiz, word game, playable prototype.">')
  .replace(/<meta name="description".*\n/, '')
  .replace('<script type="module" src="./js/play.js"></script>', '<script type="module" src="./garage/garage.js"></script>')
  .replace('<main id="app"', '<section id="garage" class="garage" hidden><h1>Test drive</h1><p>Pick a game mode.</p><ul></ul></section>\n\n  <main id="app"')
  .replace('</head>', '  <style>.garage{position:fixed;inset:0;z-index:50;display:grid;align-content:center;gap:16px;padding:28px;background:var(--night-deep)}.garage[hidden]{display:none}.garage h1,.garage p{margin:0}.garage ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:12px;max-width:420px}</style>\n</head>');
html = html.replace(/\s*<link rel="stylesheet".*/g, '').replace(/\s*<script type="importmap">.*/, '')
  .replace('</head>', '  <link rel="stylesheet" href="./app.css">\n</head>').replace('./garage/garage.js', './app.js');

await rm(dest, { recursive: true, force: true }); await mkdir(dest, { recursive: true });
const sheets = ['fonts', 'tokens', 'base', 'play', 'scenes', 'games', 'drive'];
await writeFile(join(out, 'app.css'), sheets.map((f) => `@import "./css/${f}.css";`).join('\n'));
await build({ entryPoints: [join(out, 'app.css')], outfile: join(dest, 'app.css'), bundle: true, external: ['*.woff2'], logLevel: 'warning' });
await build({ entryPoints: [join(out, 'garage/garage.js')], outfile: join(dest, 'app.js'), bundle: true, format: 'esm', target: 'es2022', alias: { three: join(out, 'vendor/three.module.min.js') }, logLevel: 'warning' });
await writeFile(join(dest, 'app.css'), (await readFile(join(dest, 'app.css'), 'utf8')).replaceAll('../fonts/', './fonts/'));
await cp(join(out, 'fonts'), join(dest, 'fonts'), { recursive: true });
await writeFile(join(dest, 'index.html'), html);
await rm(out, { recursive: true, force: true });
console.log(`Test drive with ${ready.join(', ')} in ${dest}`);
