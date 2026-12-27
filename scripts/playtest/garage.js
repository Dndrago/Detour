// Runs the finished modes in one private page with no server: the real rules answer from inside the page.
// Only for testing. The answers are in the page, so never put this on the real site.
import { startRun, askQuestion, answer, timeUp, chooseRoad, setTrap, stateFor } from '../server/runs.js';
import { ApiError } from '../server/http.js';
import { modeById } from '../js/game/modes.js';
import { READY } from './ready.js';

/* A table in memory that understands the few statements runs.js uses. */
const runs = [];
const like = (sql, ...bits) => bits.every((b) => sql.includes(b));
const statement = (sql, a = []) => ({
  bind: (...args) => statement(sql, args),
  async first() {
    if (like(sql, 'purchase_devices')) return { yes: 1 }; // everything's unlocked here
    if (like(sql, 'MAX(attempt)')) return { n: runs.filter((r) => r.device_id === a[0] && r.mode === a[1] && r.run_number === 0).reduce((m, r) => Math.max(m, r.attempt), 0) || null };
    if (like(sql, 'WHERE id = ?')) return copy(runs.find((r) => r.id === a[0]));
    return copy(runs.find((r) => r.mode === a[1] && r.run_number === a[2] && r.attempt === a[3]));
  },
  async all() {
    if (like(sql, 'mode IN')) return { results: runs.map(copy) };
    return { results: runs.filter((r) => r.mode === a[1] && r.run_number === a[2]).map(copy) };
  },
  async run() {
    if (like(sql, 'INSERT')) {
      const [id, device_id, mode, run_number, attempt, variant, question_ids, state, created_at, extra] = a;
      runs.push({ id, device_id, mode, run_number, attempt, variant, question_ids, state, status: 'playing', extra, asked_at: null, pause_used: 0, revealed: 0, version: 1, created_at, ended_at: null });
      return { meta: { changes: 1 } };
    }
    const row = runs.find((r) => r.id === a[7] && r.version === a[8]); if (!row) return { meta: { changes: 0 } };
    ['state', 'status', 'asked_at', 'pause_used', 'revealed', 'ended_at', 'extra'].forEach((k, i) => { row[k] = a[i]; }); row.version += 1;
    return { meta: { changes: 1 } };
  },
});
const copy = (r) => (r ? { ...r } : null);
const db = { prepare: (sql) => statement(sql) };
const me = 'a'.repeat(32);

const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const realFetch = self.fetch.bind(self);
self.fetch = async (url, opts = {}) => {
  if (typeof url !== 'string' || !url.startsWith('/api/')) return realFetch(url, opts);
  const now = Date.now(); const body = opts.body ? JSON.parse(opts.body) : {}; const [path, query] = url.slice(5).split('?');
  try {
    if (path === 'state') return reply({ ...await stateFor(db, me, new URLSearchParams(query).get('date'), now), ads: null, shop: { open: false }, tips: null });
    if (path === 'runs') return reply(await startRun(db, me, body, now));
    const [, id, verb] = path.split('/'); const act = { question: () => askQuestion(db, me, id, now), answer: () => answer(db, me, id, body, now), timeup: () => timeUp(db, me, id, now), choose: () => chooseRoad(db, me, id, body, now), trap: () => setTrap(db, me, id, body, now) }[verb];
    if (!act) throw new ApiError(404, 'not_found', 'Nothing here.');
    return reply(await act());
  } catch (e) {
    if (!(e instanceof ApiError)) console.error(e);
    return reply({ error: e.code || 'broken', message: e.message }, e.status || 500);
  }
};
console.log = () => {}; // the server's own log lines

/* The rest of the site isn't in this page, so links to it only lead back to the list. */
try { if (!localStorage.getItem('detour:tour')) localStorage.setItem('detour:tour', 'skipped'); } catch { /* private window */ }
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]'); if (!a || a.getAttribute('href').startsWith('#')) return;
  e.preventDefault(); location.reload();
}, true);

const list = document.getElementById('garage');
const start = (id) => { list.remove(); self.PLAY_SEARCH = `?mode=${id}`; import('../js/play.js'); };
if (READY.length === 1) start(READY[0]);
else {
  list.hidden = false;
  list.querySelector('ul').innerHTML = READY.map((id) => `<li><button class="btn btn--block" type="button" data-id="${id}"><span>${modeById(id).name}</span></button></li>`).join('');
  list.addEventListener('click', (e) => { const b = e.target.closest('[data-id]'); if (b) start(b.dataset.id); });
}
