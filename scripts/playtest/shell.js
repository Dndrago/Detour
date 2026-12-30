// The test version's outer page: runs the real server code and a real SQLite inside the browser, with the game in a frame.
// Only for testing. The answers are in the page, so keep it private and never put it on the real site.
import { settings, keep } from './settings.js';

const DEVICES = { free: 'f'.repeat(32), supporter: 'a'.repeat(32) };
const { openDb, wipeDb } = await import('./db.js');
const worker = (await import('../server/index.js')).default;
const db = await openDb(DEVICES.supporter);

/* A pretend Stripe. No money moves: the pay page only marks the payment as made. */
const payments = new Map();
const realFetch = self.fetch.bind(self);
self.fetch = async (url, opts = {}) => {
  if (!String(url).startsWith('https://pretend.stripe/')) return realFetch(url, opts);
  let s;
  if (opts.method === 'POST') {
    const form = new URLSearchParams(opts.body); const id = `cs_test_${crypto.randomUUID().replaceAll('-', '')}`;
    s = { id, url: `/pay?id=${id}`, payment_status: 'unpaid', payment_intent: `pi_${id.slice(8)}`, metadata: { purchase_id: form.get('metadata[purchase_id]') }, amount_total: 499, currency: 'gbp', livemode: false };
    payments.set(id, s);
  } else s = payments.get(String(url).split('/').pop());
  return new Response(JSON.stringify(s || { error: {} }), { status: s ? 200 : 404 });
};

const env = { DB: db, ADS_MODE: 'placeholder', MODE_LIMIT: 'yes', STRIPE_SECRET_KEY: 'sk_test_pretend', STRIPE_WEBHOOK_SECRET: 'whsec_pretend', STRIPE_API_BASE: 'https://pretend.stripe', TIP_URL: 'https://ko-fi.com/pretend' };
const ORIGIN = 'https://test.invalid';
console.log = () => {}; // the server's own log lines
async function serve({ path, method, body }) {
  const headers = { cookie: `device=${DEVICES[settings.who]}`, origin: ORIGIN, 'content-type': 'application/json' };
  const res = await worker.fetch({ url: ORIGIN + path, method, headers: { get: (k) => headers[k.toLowerCase()] ?? null }, text: async () => body || '{}' }, env, { waitUntil() {} });
  if (method === 'POST') db.save();
  return { status: res.status, body: await res.text() };
}

let frame;
// The opening and practice play once, for the free player. Switching to the supporter skips them.
const storeOf = () => (settings.stores[settings.who] ||= settings.who === 'supporter' ? { 'detour:tour': 'skipped', 'detour:v1': '{"tutorialSeen":true}' } : {});
function open(path) {
  const [file, rest = ''] = path.replace(/^\.?\//, '').split(/(?=[?#])(.*)/s);
  const name = (file || 'home').replace(/\.html$/, '').replace(/^index$/, 'home');
  // A new frame each time, so moving between pages never leaves anything running.
  const next = document.createElement('iframe');
  next.title = 'The game'; next.allow = 'autoplay; clipboard-write; fullscreen';
  next.src = `./${name}.html#${encodeURIComponent(rest)}`;
  (frame || document.getElementById('wait')).replaceWith(next);
  frame = next;
}
addEventListener('message', async (e) => {
  if (!frame || e.source !== frame.contentWindow) return;
  const m = e.data; const say = (o) => e.source.postMessage(o, '*');
  if (m.kind === 'hello') say({ kind: 'hello', test: self.TEST, store: storeOf() });
  if (m.kind === 'store') { if (m.value === null) delete storeOf()[m.key]; else storeOf()[m.key] = m.value; keep(); }
  if (m.kind === 'go') open(m.path);
  if (m.kind === 'paid') { const s = payments.get(m.id); if (s) s.payment_status = 'paid'; open(`/supporter?paid=${m.id}`); }
  if (m.kind === 'api') { let r; try { r = await serve(m); } catch (err) { console.error(err); r = { status: 500, body: '{}' }; } say({ kind: 'api', n: m.n, ...r }); }
});

const when = document.getElementById('when');
when.value = settings.when;
for (const r of document.querySelectorAll('[name=who]')) {
  r.checked = r.value === settings.who;
  r.addEventListener('change', () => { settings.who = r.value; keep(); open('/'); });
}
const restart = async () => { settings.stores = {}; keep(); await wipeDb(); location.reload(); };
when.addEventListener('change', () => { settings.when = when.value; restart(); });
document.getElementById('again').addEventListener('click', restart);
open('/');
