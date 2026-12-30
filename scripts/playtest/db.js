// A stand-in for Cloudflare D1: SQLite running in the page, with the real migrations. Saved in this browser.
import initSqlJs from 'sql.js/dist/sql-asm.js';
import { MIGRATIONS } from './migrations.js';
import { runNumberFor } from '../server/content.js';
import { dateKey } from '../js/game/daily.js';

const disk = (mode, work) => new Promise((done) => {
  try {
    const req = indexedDB.open(self.TEST.db || 'road-game-test', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('db');
    req.onerror = () => done(null);
    req.onsuccess = () => {
      const tx = req.result.transaction('db', mode); const r = work(tx.objectStore('db'));
      tx.oncomplete = () => { req.result.close(); done(r.result ?? null); }; tx.onerror = () => done(null);
    };
  } catch { done(null); }
});
export const wipeDb = () => disk('readwrite', (s) => s.delete('file'));

export async function openDb(supporter, { players = true } = {}) {
  const SQL = await initSqlJs();
  const saved = await disk('readonly', (s) => s.get('file'));
  const sql = new SQL.Database(saved || undefined);
  if (!saved) { for (const m of MIGRATIONS) sql.exec(m); fill(sql, supporter, players); }
  sql.exec('PRAGMA foreign_keys = ON');

  const rows = (text, args) => { const st = sql.prepare(text); try { st.bind(args); const out = []; while (st.step()) out.push(st.getAsObject()); return out; } finally { st.free(); } };
  const total = () => rows('SELECT total_changes() AS n', [])[0].n;
  const prepare = (text, args = []) => ({
    bind: (...a) => prepare(text, a),
    first: async () => rows(text, args)[0] ?? null,
    all: async () => ({ results: rows(text, args) }),
    run: async () => { const before = total(); rows(text, args); return { meta: { changes: total() - before } }; },
    now() { const before = total(); rows(text, args); return { meta: { changes: total() - before } }; },
  });
  let timer;
  return {
    prepare: (t) => prepare(t),
    async batch(list) {
      sql.exec('BEGIN');
      try { const out = list.map((s) => s.now()); sql.exec('COMMIT'); return out; } catch (e) { sql.exec('ROLLBACK'); throw e; }
    },
    save() {
      clearTimeout(timer);
      // Exporting closes the connection's settings, so the foreign keys go back on.
      timer = setTimeout(() => { const file = sql.export(); sql.exec('PRAGMA foreign_keys = ON'); disk('readwrite', (s) => s.put(file, 'file')); }, 400);
    },
  };
}

/** A supporter who has already paid, and 80 pretend players, so the leaderboard and "You beat X%" have something in them. */
function fill(sql, supporter, players) {
  const now = Date.now(); const today = runNumberFor(dateKey(), now);
  sql.run("INSERT INTO purchases (id, code, status, device_id, amount, currency, created_at, paid_at) VALUES ('test', 'TESTTESTTEST', 'paid', ?, 499, 'gbp', ?, ?)", [supporter, now, now]);
  sql.run("INSERT INTO purchase_devices VALUES ('test', ?, ?)", [supporter, now]);
  if (!players) return;
  const names = ['pretend_1', 'pretend_2', 'pretend_3', 'pretend_4', 'pretend_5', 'pretend_6'];
  const scores = [920, 830, 720, 610, 530, 420];
  names.forEach((name, i) => {
    const device = String(i + 1).padStart(32, '0');
    sql.run("INSERT INTO runs (id, device_id, mode, run_number, attempt, question_ids, state, status, created_at) VALUES (?, ?, 'daily', ?, 1, '[]', '{}', 'playing', ?)", [device, device, today, now]);
    sql.run("UPDATE runs SET status = 'gridlocked', ended_at = ?, score = ? WHERE id = ?", [now, scores[i], device]);
    sql.run('INSERT INTO plates (device_id, plate, plate_key, agreed_at) VALUES (?, ?, ?, ?)', [device, name, name, now]);
  });
  [30, 18, 11, 7, 4, 2, 1, 1].forEach((players, safe) => {
    sql.run('INSERT INTO day_scores (run_number, score, players) VALUES (?, ?, ?) ON CONFLICT (run_number, score) DO UPDATE SET players = players + excluded.players', [today, safe * 100, players]);
  });
}
