import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeDb } from './helpers/d1.js';
import { noonOf, dateOf } from './helpers/days.js';
import { startRun, stateFor } from '../server/runs.js';
import { modeLimit } from '../server/shop.js';
import { SITE } from '../js/site.js';

console.log = () => {};
const DEV = 'b'.repeat(32);
const DAY = 60;
const LIMIT = { modeLimit: 5 };
const start = (db, body, day = DAY, opts = LIMIT) => startRun(db, DEV, { date: dateOf(day), ...body }, noonOf(day), opts);
const left = async (db, day = DAY, opts = LIMIT) => (await stateFor(db, DEV, dateOf(day), noonOf(day), opts)).games;
const pay = async (db) => {
  await db.prepare("INSERT INTO purchases (id, code, status, device_id, amount, currency, created_at, paid_at) VALUES ('p', 'ABCDEFGHJKMN', 'paid', ?, 499, 'gbp', 1, 1)").bind(DEV).run();
  await db.prepare("INSERT INTO purchase_devices VALUES ('p', ?, 1)").bind(DEV).run();
};
const full = (p) => assert.rejects(p, (e) => { assert.equal(e.code, 'day_limit'); assert.equal(e.status, 403); return true; });

test('five mode games a day in total, then no more until tomorrow', async () => {
  const db = makeDb();
  await start(db, { mode: 'daily' });
  assert.deepEqual(await left(db), { limit: 5, left: 5 }, 'the daily game is never counted');
  for (let i = 0; i < 4; i++) await start(db, { mode: 'endless' });
  const flat = (await start(db, { mode: 'flat' })).run;
  assert.deepEqual(await left(db), { limit: 5, left: 0 });
  await full(start(db, { mode: 'endless' }));
  assert.ok((await start(db, { mode: 'daily' })).run, 'the daily game still opens');
  assert.ok(flat.id);
  assert.deepEqual(await left(db, DAY + 1), { limit: 5, left: 5 });
  assert.ok((await start(db, { mode: 'endless' }, DAY + 1)).run);
});

test('Premium has no limit', async () => {
  const db = makeDb(); await pay(db);
  for (let i = 0; i < 7; i++) await start(db, { mode: 'endless' });
  assert.equal(await left(db), null);
});

test('without a limit nothing is counted down', async () => {
  const db = makeDb();
  for (let i = 0; i < 7; i++) await start(db, { mode: 'endless' }, DAY, {});
  assert.equal(await left(db, DAY, {}), null);
});

test('the limit waits until Premium can really be bought', () => {
  assert.equal(modeLimit({}), null, 'shop shut');
  const testShop = { STRIPE_SECRET_KEY: 'sk_test_1', STRIPE_WEBHOOK_SECRET: 'whsec_1' };
  assert.equal(modeLimit(testShop), null, 'test shop');
  assert.equal(modeLimit({ ...testShop, MODE_LIMIT: 'yes' }), SITE.freeModeGames);
});
