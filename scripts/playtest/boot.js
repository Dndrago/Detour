// Runs before each page of the test version: asks the outer page for the settings, and sends it everything meant for the server.
const listeners = new Map(); let n = 0;
const send = (m) => parent.postMessage(m, '*');
const first = await new Promise((done) => {
  addEventListener('message', (e) => {
    if (e.source !== parent) return;
    if (e.data.kind === 'hello') done(e.data);
    if (e.data.kind === 'api') { listeners.get(e.data.n)?.(e.data); listeners.delete(e.data.n); }
  });
  send({ kind: 'hello' });
});
self.TEST = first.test;
let rest = ''; try { rest = decodeURIComponent(location.hash.slice(1)); } catch { /* nothing asked for */ }
const [, query = '', hash = ''] = /^(\?[^#]*)?(#.*)?$/s.exec(rest) || [];
self.PAGE = { search: query, hash };
self.GO = (path) => send({ kind: 'go', path: String(path) });

const kept = { ...first.store };
Object.defineProperty(self, 'localStorage', { value: {
  getItem: (k) => kept[k] ?? null,
  setItem(k, v) { kept[k] = String(v); send({ kind: 'store', key: k, value: kept[k] }); },
  removeItem(k) { delete kept[k]; send({ kind: 'store', key: k, value: null }); },
} });

const realFetch = self.fetch.bind(self);
self.fetch = (url, opts = {}) => {
  if (typeof url !== 'string' || !url.startsWith('/api/')) return realFetch(url, opts);
  return new Promise((done) => {
    n += 1; listeners.set(n, (r) => done(new Response(r.body, { status: r.status, headers: { 'content-type': 'application/json' } })));
    send({ kind: 'api', n, path: url, method: opts.method || 'GET', body: opts.body });
  });
};

// Capture would beat the game's own click handlers, so this waits for them and respects preventDefault.
addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href]'); if (!a || e.defaultPrevented) return;
  const to = a.getAttribute('href');
  if (to.startsWith('https://ko-fi.com/')) { e.preventDefault(); a.querySelector('span')?.replaceChildren('Opens your Ko-fi page'); return; }
  if (/^(#|https?:|mailto:)/.test(to)) return;
  e.preventDefault(); self.GO(to);
});
