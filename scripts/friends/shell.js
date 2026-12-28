// The friends' version's outer page: the real server code and a real SQLite inside each player's own browser, with the
// game in a frame. The answers are in the page, so this is only for a few friends, not for the real site.
import { saved, keep } from './settings.js';

const { openDb } = await import('./db.js');
const worker = (await import('../server/index.js')).default;
const db = await openDb(saved.device, { players: false });
const env = { DB: db }; // no shop, no ads, no donations
const ORIGIN = 'https://friends.invalid';
console.log = () => {}; // the server's own log lines
async function serve({ path, method, body }) {
  const headers = { cookie: `device=${saved.device}`, origin: ORIGIN, 'content-type': 'application/json' };
  const res = await worker.fetch({ url: ORIGIN + path, method, headers: { get: (k) => headers[k.toLowerCase()] ?? null }, text: async () => body || '{}' }, env, { waitUntil() {} });
  if (method === 'POST') db.save();
  return { status: res.status, body: await res.text() };
}

const PAGES = ['home', 'play', 'roads', 'privacy'];
let frame;
function open(path, { remember = true } = {}) {
  const [file, rest = ''] = path.replace(/^\.?\//, '').split(/(?=[?#])(.*)/s);
  const asked = (file || 'home').replace(/\.html$/, '').replace(/^index$/, 'home');
  const name = PAGES.includes(asked) ? asked : 'home';
  // The browser's Back button works, and a refresh stays on the same page.
  if (remember) history.pushState(null, '', name === 'home' && !rest ? './' : `#/${name}${rest}`);
  // A new frame each time, so moving between pages never leaves anything running.
  const next = document.createElement('iframe');
  next.title = 'The game'; next.allow = 'autoplay; clipboard-write; fullscreen; web-share';
  next.src = `./${name}.html#${encodeURIComponent(rest)}`;
  (frame || document.getElementById('wait')).replaceWith(next);
  frame = next;
}
const asked = () => location.hash.replace(/^#/, '') || '/';
addEventListener('popstate', () => open(asked(), { remember: false }));
addEventListener('message', async (e) => {
  if (!frame || e.source !== frame.contentWindow || e.origin !== location.origin) return;
  const m = e.data; const say = (o) => e.source.postMessage(o, location.origin);
  if (m.kind === 'hello') say({ kind: 'hello', test: self.TEST, store: saved.store });
  if (m.kind === 'store') { if (m.value === null) delete saved.store[m.key]; else saved.store[m.key] = m.value; keep(); }
  if (m.kind === 'go') open(m.path);
  if (m.kind === 'api') { let r; try { r = await serve(m); } catch (err) { console.error(err); r = { status: 500, body: '{}' }; } say({ kind: 'api', n: m.n, ...r }); }
});
open(asked(), { remember: false });
