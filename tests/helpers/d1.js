// A stand-in for Cloudflare D1 on Node's own SQLite, with the real migrations applied.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, readdirSync } from 'node:fs';

const dir = new URL('../../migrations/', import.meta.url);

export function makeDb() {
  const sql = new DatabaseSync(':memory:');
  sql.exec('PRAGMA foreign_keys = ON');
  for (const f of readdirSync(dir).sort()) sql.exec(readFileSync(new URL(f, dir), 'utf8'));
  const total = () => Number(sql.prepare('SELECT total_changes() AS n').get().n);
  const prepare = (text, args = []) => ({
    bind: (...a) => prepare(text, a),
    first: async () => sql.prepare(text).get(...args) ?? null,
    all: async () => ({ results: sql.prepare(text).all(...args) }),
    // Like D1, `changes` includes rows written by triggers.
    run: async () => {
      const before = total();
      sql.prepare(text).run(...args);
      return { meta: { changes: total() - before } };
    },
  });
  return {
    prepare: (t) => prepare(t),
    async batch(list) {
      sql.exec('BEGIN');
      try {
        const out = [];
        for (const s of list) out.push(await s.run());
        sql.exec('COMMIT');
        return out;
      } catch (e) { sql.exec('ROLLBACK'); throw e; }
    },
    sql,
  };
}
