import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { makeDb } from './helpers/d1.js';
import worker from '../server/index.js';
import { newCode, readCode, showCode, shopState, verifySignature, tipUrl, MAX_DEVICES } from '../server/shop.js';

console.log = () => {};
const ORIGIN = 'https://game.test';
const SECRET = 'whsec_test';
const realFetch = globalThis.fetch;
let env;
let stripe; // what the pretend Stripe saw and will say

beforeEach(() => {
  stripe = { calls: [], paid: false, n: 0 };
  env = { DB: makeDb(), STRIPE_SECRET_KEY: 'sk_test_1', STRIPE_WEBHOOK_SECRET: SECRET, ADS_MODE: 'placeholder' };
  globalThis.fetch = async (url, init) => {
    stripe.calls.push({ url, init });
    if (init.method === 'POST') { stripe.n++; stripe.form = new URLSearchParams(init.body); }
    const purchase = stripe.form.get('metadata[purchase_id]');
    return Response.json({ id: `cs_test_${purchase}`, url: `https://checkout.stripe.test/${purchase}`, payment_status: stripe.paid ? 'paid' : 'unpaid', payment_intent: stripe.paid ? 'pi_1' : null, metadata: { purchase_id: purchase } });
  };
});
afterEach(() => { globalThis.fetch = realFetch; });

const dev = (c) => c.repeat(32);
async function call(method, path, { body, device, origin = ORIGIN } = {}) {
  const headers = { ...(origin ? { origin } : {}), ...(device ? { cookie: `device=${device}` } : {}), ...(body ? { 'content-type': 'application/json' } : {}) };
  const res = await worker.fetch(new Request(ORIGIN + path, { method, headers, body: body && JSON.stringify(body) }), env);
  return { status: res.status, headers: res.headers, data: await res.json() };
}
async function hook(type, object, { secret = SECRET, at = Date.now() } = {}) {
  const payload = JSON.stringify({ type, data: { object } });
  const t = Math.floor(at / 1000);
  const v1 = createHmac('sha256', secret).update(`${t}.${payload}`).digest('hex');
  const res = await worker.fetch(new Request(`${ORIGIN}/api/stripe/webhook`, { method: 'POST', headers: { 'stripe-signature': `t=${t},v1=${v1}` }, body: payload }), env);
  return res.status;
}
async function buy(device = dev('a')) {
  const { data } = await call('POST', '/api/shop/checkout', { device, body: { confirmed: true } });
  const id = data.url.split('/').pop();
  const session = { id: `cs_test_${id}`, payment_status: 'paid', payment_intent: 'pi_1', metadata: { purchase_id: id } };
  assert.equal(await hook('checkout.session.completed', session), 200);
  return { id, session };
}
const shop = async (device) => (await call('GET', '/api/shop', { device })).data;

test('codes survive being typed badly', () => {
  for (let i = 0; i < 200; i++) assert.match(newCode(), /^[0-9A-HJKMNP-TV-Z]{12}$/);
  assert.equal(showCode('ABCDEFGHJKMN'), 'ABCD-EFGH-JKMN');
  assert.equal(readCode(' abcd efgh-jkmn '), 'ABCDEFGHJKMN');
  assert.equal(readCode('O1IL-0000-0000'), '011100000000');
  for (const bad of ['', null, 'ABC', 'ABCD-EFGH-JKMU', 'ABCD-EFGH-JKMNP']) assert.equal(readCode(bad), null);
});

test('checkout asks for £4.99 once, needs the tick, and a second tap reuses the page', async () => {
  const device = dev('a');
  assert.equal((await call('POST', '/api/shop/checkout', { device, body: {} })).data.error, 'not_confirmed');
  const a = await call('POST', '/api/shop/checkout', { device, body: { confirmed: true } });
  const b = await call('POST', '/api/shop/checkout', { device, body: { confirmed: true } });
  assert.equal(a.data.url, b.data.url);
  assert.equal(stripe.n, 1);
  assert.equal(stripe.form.get('mode'), 'payment');
  assert.equal(stripe.form.get('line_items[0][price_data][unit_amount]'), '499');
  assert.equal(stripe.form.get('line_items[0][price_data][currency]'), 'gbp');
  assert.equal(stripe.form.get('managed_payments[enabled]'), null);
  assert.ok(stripe.calls[0].init.headers['idempotency-key']);
});

test('nothing unlocks until the money arrives, then the code works on another device', async () => {
  await call('POST', '/api/shop/checkout', { device: dev('a'), body: { confirmed: true } });
  const code = env.DB.sql.prepare('SELECT code FROM purchases').get().code;
  assert.equal((await call('POST', '/api/shop/redeem', { device: dev('b'), body: { code } })).data.error, 'bad_code');
  assert.equal((await shop(dev('a'))).supporter, false);
  await buy();
  const mine = await shop(dev('a'));
  assert.equal(mine.supporter, true);
  assert.equal(mine.code, showCode(code));
  assert.equal((await call('POST', '/api/shop/redeem', { device: dev('b'), body: { code: mine.code.toLowerCase() } })).status, 200);
  assert.equal((await shop(dev('b'))).supporter, true);
  assert.equal((await call('GET', '/api/state?date=' + new Date().toISOString().slice(0, 10), { device: dev('b') })).data.ads, null, 'no ads once paid');
});

test('coming back before the signed message still unlocks, but only for the buyer', async () => {
  const { data } = await call('POST', '/api/shop/checkout', { device: dev('a'), body: { confirmed: true } });
  const session = `cs_test_${data.url.split('/').pop()}`;
  assert.equal((await call('POST', '/api/shop/claim', { device: dev('a'), body: { session } })).data.status, 'pending');
  stripe.paid = true;
  assert.equal((await call('POST', '/api/shop/claim', { device: dev('b'), body: { session } })).data.error, 'no_purchase');
  const mine = await call('POST', '/api/shop/claim', { device: dev('a'), body: { session } });
  assert.equal(mine.data.status, 'paid');
  assert.ok(mine.data.code);
});

test('a repeated message changes nothing, a refund switches every device off for good', async () => {
  const { session } = await buy();
  const { code } = await shop(dev('a'));
  await call('POST', '/api/shop/redeem', { device: dev('b'), body: { code } });
  assert.equal(await hook('checkout.session.completed', session), 200);
  assert.equal(await hook('charge.refunded', { payment_intent: 'pi_1', refunded: false }), 200);
  assert.equal((await shop(dev('a'))).supporter, true, 'a part refund keeps it');
  await hook('charge.refunded', { payment_intent: 'pi_1', refunded: true });
  assert.equal((await shop(dev('a'))).supporter, false);
  assert.equal((await shop(dev('b'))).supporter, false);
  await hook('checkout.session.completed', session);
  assert.equal((await shop(dev('a'))).supporter, false, 'a late repeat cannot reopen it');
  assert.equal((await call('POST', '/api/shop/redeem', { device: dev('b'), body: { code } })).data.error, 'code_closed');
});

test('a dispute pauses the code, winning it brings it back', async () => {
  await buy();
  await hook('charge.dispute.created', { payment_intent: 'pi_1' });
  assert.equal((await shop(dev('a'))).supporter, false);
  await hook('charge.dispute.closed', { payment_intent: 'pi_1', status: 'won' });
  assert.equal((await shop(dev('a'))).supporter, true);
});

test('five devices at most; the one linked longest ago drops off', async () => {
  await buy();
  const { code } = await shop(dev('a'));
  const now = Date.now;
  try {
    let t = now() + 1000;
    Date.now = () => (t += 1000);
    for (const c of ['b', 'c', 'd', 'e', 'f']) assert.equal((await call('POST', '/api/shop/redeem', { device: dev(c), body: { code } })).status, 200);
  } finally { Date.now = now; }
  assert.equal(env.DB.sql.prepare('SELECT COUNT(*) AS n FROM purchase_devices').get().n, MAX_DEVICES);
  assert.equal((await shop(dev('a'))).supporter, false);
  assert.equal((await shop(dev('f'))).supporter, true);
});

test('forged, stale and unsigned Stripe messages are refused', async () => {
  const paid = { payment_status: 'paid', metadata: { purchase_id: 'x' } };
  assert.equal(await hook('checkout.session.completed', paid, { secret: 'wrong' }), 400);
  assert.equal(await hook('checkout.session.completed', paid, { at: Date.now() - 10 * 60 * 1000 }), 400);
  assert.equal(await verifySignature('{}', null, SECRET, 1), false);
});

test('live keys stay shut until the seller details are filled in', () => {
  assert.deepEqual(shopState({}), { open: false, test: false });
  assert.deepEqual(shopState({ STRIPE_SECRET_KEY: 'sk_test_1', STRIPE_WEBHOOK_SECRET: 'x' }), { open: true, test: true });
  assert.equal(shopState({ STRIPE_SECRET_KEY: 'sk_live_1', STRIPE_WEBHOOK_SECRET: 'x' }).open, false);
});

test('other sites cannot post, bodies are checked, and a fresh visitor gets a locked-down cookie', async () => {
  const body = { date: new Date().toISOString().slice(0, 10), mode: 'daily' };
  assert.equal((await call('POST', '/api/runs', { body, origin: 'https://evil.test' })).status, 403);
  assert.equal((await call('POST', '/api/runs', { body, origin: null })).status, 403);
  assert.equal((await call('POST', '/api/runs', { body: { ...body, mode: 'nope' } })).status, 400);
  const ok = await call('POST', '/api/runs', { body });
  assert.match(ok.headers.get('set-cookie'), /^device=[0-9a-f]{32}; Path=\/; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax$/);
});

test('ads and tips only appear when set up properly', async () => {
  const ads = async () => (await call('GET', '/api/state?date=' + new Date().toISOString().slice(0, 10))).data.ads;
  assert.deepEqual(await ads(), { mode: 'placeholder' });
  env.ADS_MODE = 'off'; assert.equal(await ads(), null);
  env.ADS_MODE = 'live'; assert.equal(await ads(), null, 'live needs a publisher id');
  env.ADSENSE_CLIENT = 'ca-pub-1234567890123456';
  assert.deepEqual(await ads(), { mode: 'live', client: env.ADSENSE_CLIENT, slot: null, breaks: false });
  assert.equal(tipUrl({ TIP_URL: 'https://ko-fi.com/game' }), 'https://ko-fi.com/game');
  assert.equal(tipUrl({ TIP_URL: 'https://ko-fi.com.evil.test/x' }), null);
});
