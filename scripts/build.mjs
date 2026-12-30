// Builds dist/: the only folder players can download from.
// Copies the site, fills in the game's name, and leaves the question bank and the server code out.
import { cp, mkdir, rm, readFile, writeFile, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../js/site.js';
import { QUESTIONS, DEMO_QUESTION, LAUNCH_DATE } from '../js/data/questions.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
/** The answers. They stay on the server. */
const PRIVATE = new Set(['data/questions.js', 'data/beyond.js'].map((f) => join(root, 'js', f)));

const WORDS = {
  ...SITE,
  sellerLine: SITE.sellerName && SITE.sellerAddress
    ? `${SITE.name} is run by ${SITE.sellerName}, ${SITE.sellerAddress}.`
    : `${SITE.name} isn't selling anything yet. The seller's name and address go here before it does.`,
  contactLine: SITE.contactEmail ? `Write to ${SITE.contactEmail}.` : 'Our contact address goes here before the site opens.',
};
const fill = (html) => html.replace(/\{\{(\w+)\}\}/g, (all, key) => {
  if (!(key in WORDS)) throw new Error(`Unknown placeholder ${all}`);
  return String(WORDS[key]).replace(/&/g, '&amp;').replace(/</g, '&lt;');
});

// Emptied, not deleted, so a running `wrangler dev` keeps watching the same folder.
await mkdir(dist, { recursive: true });
for (const f of await readdir(dist)) await rm(join(dist, f), { recursive: true, force: true });

for (const dir of ['css', 'vendor', 'fonts', 'img', 'audio']) await cp(join(root, dir), join(dist, dir), { recursive: true });
await cp(join(root, 'favicon.svg'), join(dist, 'favicon.svg'));
await cp(join(root, 'js'), join(dist, 'js'), { recursive: true, filter: (src) => !PRIVATE.has(src) });

// What the city map needs to know about each question: how many secret roads it hides, not what they are.
const catalog = QUESTIONS.filter((q) => q.id !== DEMO_QUESTION).map((q) => ({ id: q.id, roads: q.secret.length }));
await writeFile(join(dist, 'js/data/catalog.js'), `export const CATALOG = ${JSON.stringify(catalog)};\nexport const LAUNCH_DATE = '${LAUNCH_DATE}';\n`);

const part = async (name) => readFile(join(root, 'pages/parts', name), 'utf8');
const head = await part('head.html');
const foot = await part('foot.html');
const page = async (src, out) => {
  const html = (await readFile(join(root, src), 'utf8')).replace('<!-- head -->', head).replace('<!-- foot -->', foot);
  await writeFile(join(dist, out), fill(html));
};
for (const f of ['index.html', 'play.html']) await page(f, f);
for (const f of await readdir(join(root, 'pages'))) if (f.endsWith('.html')) await page(`pages/${f}`, f);

await writeFile(join(dist, '_headers'), `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
`);
console.log(`Built ${SITE.name} into dist/`);
