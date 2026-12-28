// Makes the test version: the whole game and its server in one private page, with a free player / supporter switch.
//   node scripts/build.mjs && node scripts/playtest.mjs <folder>
// With --friends: the version for friends on GitHub Pages. Everything unlocked, nothing for sale, no test bar, and only
// what is true without a shared server: no leaderboard, and scores stay on each phone.
import { cp, mkdir, mkdtemp, rm, readFile, writeFile, readdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild'; // comes with wrangler
import { SITE } from '../js/site.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dest = process.argv[2];
const friends = process.argv.includes('--friends');
if (!dest || dest.startsWith('--')) throw new Error('Say where to put it: node scripts/playtest.mjs ../test-version');
const out = await mkdtemp(join(tmpdir(), 'test-version-'));
await cp(join(root, 'dist'), out, { recursive: true });
for (const f of ['questions', 'beyond']) await cp(join(root, `js/data/${f}.js`), join(out, `js/data/${f}.js`));
await cp(join(root, 'server'), join(out, 'server'), { recursive: true });
await cp(join(root, 'scripts/playtest'), join(out, 'test'), { recursive: true });

const edit = async (file, changes) => {
  let text = await readFile(join(out, file), 'utf8');
  for (const [from, to] of changes) { if (!(from instanceof RegExp ? from.test(text) : text.includes(from))) throw new Error(`${file} no longer has ${from}`); text = text.replaceAll(from, to); }
  await writeFile(join(out, file), text);
};
await edit('js/site.js', [[/launchDate: '[\d-]+'/g, 'launchDate: self.TEST.launch']]);
await edit('js/data/catalog.js', [[/LAUNCH_DATE = '[\d-]+'/g, 'LAUNCH_DATE = self.TEST.launch']]);
if (!friends) await edit('js/play.js', [["const url = new URL('./', location.href).href", "const url = '(the site address goes here)'"]]);
await edit('js/ui/sound.js', [['`/audio/', '`./audio/']]);
await edit('css/fonts.css', [['"/fonts/', '"../fonts/']]);
await writeFile(join(out, 'server/judge.js'), 'export const judgeFor = () => null; // no AI in the test version\n');
const steps = []; for (const f of (await readdir(join(root, 'migrations'))).sort()) steps.push(await readFile(join(root, 'migrations', f), 'utf8'));
await writeFile(join(out, 'test/migrations.js'), `export const MIGRATIONS = ${JSON.stringify(steps)};\n`);

// Pages can't change their own address in here, so moving about goes through the outer page.
for (const f of await readdir(join(out, 'js'), { recursive: true })) {
  if (!f.endsWith('.js') || f.startsWith('data/')) continue;
  const text = await readFile(join(out, 'js', f), 'utf8');
  await writeFile(join(out, 'js', f), text
    .replace(/location\.search/g, 'self.PAGE.search').replace(/location\.hash(?!\w)/g, 'self.PAGE.hash')
    .replace(/location\.replace\(((?:[^()]|\([^()]*\))*)\)/g, 'self.GO($1)')
    .replace(/location\.href = ([^;]+);/g, 'self.GO($1);')
    .replace(/location\.reload\(\)/g, "self.GO(document.body.dataset.page)")
    .replace(/history\.replaceState\((?:[^()]|\([^()]*\))*\)/g, 'void 0'));
}

await rm(dest, { recursive: true, force: true }); await mkdir(join(dest, 'js'), { recursive: true });
for (const d of ['css', 'fonts', 'img', 'audio']) await cp(join(out, d), join(dest, d), { recursive: true });
if (friends) {
  for (const f of ['privacy.html', 'shell.js', 'settings.js', 'index.html']) await cp(join(root, 'scripts/friends', f), join(out, 'test', f));
  await edit('index.html', [['data-leaves>How you compare<', 'data-leaves>This is a test version<'], ['<div class="pass">', `<div class="friends-note">${await readFile(join(root, 'scripts/friends/note.html'), 'utf8')}</div><div class="pass" hidden>`], ['<section class="supporter-note glass"', '<section class="supporter-note glass" hidden']]);
  await edit('js/ui/chrome.js', [["...(on.contains('play') ? [] : [", "...(true ? [] : ["]]); // nothing for sale here
  await edit('js/roads.js', [["early ? 'For supporters.' : ''", "''"]]);
  const main = await readFile(join(out, 'test/privacy.html'), 'utf8');
  await edit('privacy.html', [[/<article class="words">[\s\S]*<\/article>/g, main.replaceAll('{{name}}', SITE.name)]]);
}
const pages = { home: 'index', play: 'play', roads: 'roads', privacy: 'privacy', ...(friends ? {} : { supporter: 'supporter', terms: 'terms' }) };
const entries = {};
for (const [name, file] of Object.entries(pages)) {
  const html = await readFile(join(out, `${file}.html`), 'utf8');
  const script = /<script type="module" src="\.?\/js\/([\w-]+)\.js"><\/script>/.exec(html);
  await writeFile(join(out, `test/start-${script[1]}.js`), `import './boot.js';\nawait import('../js/${script[1]}.js');\n`);
  entries[script[1]] = join(out, `test/start-${script[1]}.js`);
  await writeFile(join(dest, `${name}.html`), (friends ? html.replace(/<a href="\/(supporter|terms)">.*\n/g, '').replace('</head>', '<style>.r-side #r-board, #r-thought, [data-tips], [data-ad-choice] { display: none !important; }</style>\n</head>') : html).replace(/<script type="importmap">.*\n/, '').replace(/<link rel="(icon|preload)".*\n/g, '')
    .replace(/((?:src|srcset)=")\/(?=img|js|css)/g, '$1./').replace(/(<link[^>]*href=")\//g, '$1./').replace('<body', `<body data-page="/${name}"`));
}
await build({ entryPoints: friends ? entries : { ...entries, pay: join(out, 'test/pay.js') }, outdir: join(dest, 'js'), bundle: true, minify: true, format: 'esm', target: 'es2022', alias: { three: join(out, 'vendor/three.module.min.js') }, logLevel: 'warning' });
await build({ entryPoints: { shell: join(out, 'test/shell.js') }, outdir: dest, bundle: true, minify: true, format: 'esm', target: 'es2022', nodePaths: [join(root, 'node_modules')], external: ['fs', 'path', 'crypto', 'node:fs', 'node:crypto'], logLevel: 'warning' });
if (friends) for (const f of ['share.jpg']) await cp(join(root, 'scripts/friends', f), join(dest, 'img', f));
else await cp(join(out, 'test/pay.html'), join(dest, 'pay.html'));
await writeFile(join(dest, 'index.html'), (await readFile(join(out, 'test/index.html'), 'utf8')).replaceAll('{{name}}', SITE.name));
await rm(out, { recursive: true, force: true });
console.log(`${friends ? "Friends' version" : 'Test version'} of ${SITE.name} in ${dest}`);
