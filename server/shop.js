// The shop: Stripe Checkout, the webhook that confirms a payment, and unlock codes.
// A code only works once Stripe has told us, with a signed message or a direct answer, that the money arrived.
import { SITE } from '../js/site.js';
import { ApiError, randomHex, log } from './http.js';
import { isSupporter } from './runs.js';

const STRIPE_VERSION = '2026-04-22.dahlia';
/** Each code can be on this many devices. Adding one more switches off the one linked longest ago. */
export const MAX_DEVICES = 5;
const REUSE_MS = 30 * 60 * 1000;

/* ---------- Codes ---------- */

// No I, L, O or U: nothing to misread, nothing rude.
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
export function newCode() {
  return [...crypto.getRandomValues(new Uint8Array(12))].map((b) => ALPHABET[b & 31]).join('');
}
export const showCode = (code) => code.replace(/(.{4})(?=.)/g, '$1-');
/** Reads a code however it was typed: spaces, dashes, lower case, O for 0, I or L for 1. */
export function readCode(text) {
  const c = String(text ?? '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  return c.length === 12 && [...c].every((ch) => ALPHABET.includes(ch)) ? c : null;
}

/* ---------- Is the shop open? ---------- */

const isLive = (env) => /^(sk|rk)_live_/.test(env.STRIPE_SECRET_KEY || '');
export function shopState(env) {
  const keys = !!env.STRIPE_SECRET_KEY && !!env.STRIPE_WEBHOOK_SECRET;
  const seller = !!(SITE.sellerName && SITE.sellerAddress && SITE.contactEmail);
  return { open: keys && (!isLive(env) || seller), test: keys && !isLive(env) };
}

/**
 * Games a day in the game modes for players without Premium, or null for no limit. Only while Premium can really be bought,
 * so nobody is ever stopped with no way to carry on. MODE_LIMIT=yes switches it on with a test shop, for trying it out.
 */
export function modeLimit(env) {
  const { open, test } = shopState(env);
  return SITE.freeModeGames > 0 && open && (!test || env.MODE_LIMIT === 'yes') ? SITE.freeModeGames : null;
}

/* ---------- Stripe ---------- */

async function stripe(env, method, path, { form, idempotencyKey } = {}) {
  const base = env.STRIPE_API_BASE || 'https://api.stripe.com';
  let res;
  try {
    res = await fetch(`${base}/v1/${path}`, {
      method,
      signal: AbortSignal.timeout(10000),
      headers: {
        authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
        'stripe-version': STRIPE_VERSION,
        ...(form ? { 'content-type': 'application/x-www-form-urlencoded' } : {}),
        ...(idempotencyKey ? { 'idempotency-key': idempotencyKey } : {}),
      },
      body: form ? new URLSearchParams(form).toString() : undefined,
    });
  } catch (e) {
    log('stripe_unreachable', { path: path.split('/')[0], why: e.name });
    throw new ApiError(502, 'shop_down', "We can't reach the payment page just now. Nothing has been charged. Try again in a minute.");
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    log('stripe_error', { status: res.status, type: body.error?.type, code: body.error?.code, param: body.error?.param });
    throw new ApiError(502, 'shop_down', "The payment page didn't open. Nothing has been charged. Try again in a minute.");
  }
  return body;
}

/** Opens a Stripe Checkout page. A second tap within half an hour gets the same page, so nobody pays twice by accident. */
export async function checkout(env, device, body, origin, now) {
  if (!shopState(env).open) throw new ApiError(503, 'shop_closed', "You can't become a supporter yet.");
  if (body.confirmed !== true) throw new ApiError(400, 'not_confirmed', 'Tick the box to say the person paying has agreed.');
  if (await isSupporter(env.DB, device)) throw new ApiError(409, 'already_yours', "You're already a supporter on this device.");

  const open = await env.DB.prepare(
    `SELECT checkout_url FROM purchases WHERE device_id = ? AND status = 'pending' AND checkout_url IS NOT NULL AND created_at > ?
     ORDER BY created_at DESC LIMIT 1`,
  ).bind(device, now - REUSE_MS).first();
  if (open) return { url: open.checkout_url };

  const id = randomHex(16);
  const code = newCode();
  await env.DB.prepare('INSERT INTO purchases (id, code, device_id, amount, currency, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(id, code, device, SITE.priceMinor, SITE.currency, now).run();

  const form = {
    mode: 'payment',
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': SITE.currency,
    'line_items[0][price_data][unit_amount]': String(SITE.priceMinor),
    'line_items[0][price_data][tax_behavior]': 'inclusive',
    'line_items[0][price_data][product_data][name]': `${SITE.name} ${SITE.paidName}`,
    'line_items[0][price_data][product_data][description]': 'New modes a week early and no ads. One payment, no subscription.',
    // General electronically supplied service: one of the codes Managed Payments accepts.
    'line_items[0][price_data][product_data][tax_code]': 'txcd_10000000',
    client_reference_id: id,
    'metadata[purchase_id]': id,
    // The code sits on the payment too, so a lost code can be found in the Stripe dashboard.
    'payment_intent_data[metadata][purchase_id]': id,
    'payment_intent_data[metadata][unlock_code]': showCode(code),
    'payment_intent_data[description]': `${SITE.name} ${SITE.paidName}. Unlock code ${showCode(code)}`,
    success_url: `${origin}/supporter?paid={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/supporter`,
  };
  if (env.MANAGED_PAYMENTS === 'yes') form['managed_payments[enabled]'] = 'true';
  const session = await stripe(env, 'POST', 'checkout/sessions', { form, idempotencyKey: id });
  await env.DB.prepare('UPDATE purchases SET stripe_session_id = ?, checkout_url = ? WHERE id = ?').bind(session.id, session.url, id).run();
  log('checkout_opened', { live: !!session.livemode });
  return { url: session.url };
}

/** Marks a purchase paid and switches it on for the buyer's device. Safe to run any number of times. */
async function fulfil(db, session, now) {
  if (session.payment_status !== 'paid') return false;
  const id = session.metadata?.purchase_id || '';
  const res = await db.batch([
    db.prepare("UPDATE purchases SET status = 'paid', paid_at = ?, payment_intent = ?, stripe_session_id = COALESCE(stripe_session_id, ?) WHERE id = ? AND status = 'pending'")
      .bind(now, typeof session.payment_intent === 'string' ? session.payment_intent : null, session.id, id),
    db.prepare("INSERT OR IGNORE INTO purchase_devices (purchase_id, device_id, linked_at) SELECT id, device_id, ? FROM purchases WHERE id = ? AND status = 'paid' AND paid_at = ?")
      .bind(now, id, now),
  ]);
  if (res[0].meta.changes) log('purchase_paid', { live: !!session.livemode, amount: session.amount_total, currency: session.currency });
  return true;
}

/** The buyer is back from Stripe. If the signed message hasn't landed yet, ask Stripe directly. */
export async function claim(env, device, body, now) {
  const session = String(body.session ?? '');
  if (!/^cs_[A-Za-z0-9_]{8,250}$/.test(session)) throw new ApiError(400, 'bad_request', 'That payment link is not complete.');
  const find = () => env.DB.prepare('SELECT id, status, code FROM purchases WHERE stripe_session_id = ? AND device_id = ?').bind(session, device).first();
  let row = device && await find();
  if (!row) throw new ApiError(404, 'no_purchase', "We can't find that payment on this device. If you paid on another one, use your unlock code.");
  if (row.status === 'pending') {
    await fulfil(env.DB, await stripe(env, 'GET', `checkout/sessions/${session}`), now);
    row = await find();
  }
  return row.status === 'paid' ? { status: 'paid', code: showCode(row.code) } : { status: row.status };
}

/** Switches a paid code on for this device. */
export async function redeem(env, device, body, now) {
  const code = readCode(body.code);
  const row = code && await env.DB.prepare('SELECT id, status FROM purchases WHERE code = ?').bind(code).first();
  if (!row || row.status === 'pending') throw new ApiError(404, 'bad_code', "That code doesn't match. Check each letter and try again.");
  if (row.status !== 'paid') throw new ApiError(410, 'code_closed', 'That code was refunded, so it no longer works.');
  await env.DB.batch([
    env.DB.prepare('INSERT INTO purchase_devices (purchase_id, device_id, linked_at) VALUES (?, ?, ?) ON CONFLICT DO UPDATE SET linked_at = excluded.linked_at').bind(row.id, device, now),
    env.DB.prepare(
      `DELETE FROM purchase_devices WHERE purchase_id = ?1 AND device_id NOT IN
         (SELECT device_id FROM purchase_devices WHERE purchase_id = ?1 ORDER BY linked_at DESC, device_id LIMIT ?2)`,
    ).bind(row.id, MAX_DEVICES),
  ]);
  log('code_used');
  return { supporter: true };
}

/** What the shop page shows. The code only goes to a device it is already switched on for. */
export async function shopFor(env, device) {
  const row = device ? await env.DB.prepare(
    `SELECT p.code FROM purchase_devices d JOIN purchases p ON p.id = d.purchase_id
     WHERE d.device_id = ? AND p.status = 'paid' ORDER BY d.linked_at DESC LIMIT 1`,
  ).bind(device).first() : null;
  return { ...shopState(env), price: SITE.priceLabel, supporter: !!row, code: row ? showCode(row.code) : null, devices: MAX_DEVICES, tips: tipUrl(env) };
}
export const tipUrl = (env) => (/^https:\/\/(www\.)?ko-fi\.com\/[\w-]+\/?$/.test(env.TIP_URL || '') ? env.TIP_URL : null);

/* ---------- Webhook ---------- */

const hexBytes = (hex) => new Uint8Array((hex.match(/../g) || []).map((h) => parseInt(h, 16)));

/** Stripe signs `timestamp.body`. Old messages are refused, so a captured one can't be replayed. */
export async function verifySignature(payload, header, secret, nowSeconds, tolerance = 300) {
  const parts = String(header || '').split(',').map((p) => p.trim().split('='));
  const t = parts.find(([k]) => k === 't')?.[1];
  const sigs = parts.filter(([k, v]) => k === 'v1' && /^[0-9a-f]{64}$/.test(v || '')).map(([, v]) => v);
  if (!/^\d+$/.test(t || '') || Math.abs(nowSeconds - Number(t)) > tolerance) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  for (const s of sigs) if (await crypto.subtle.verify('HMAC', key, hexBytes(s), enc.encode(`${t}.${payload}`))) return true;
  return false;
}

/** Closes a purchase by its payment, or by the id on the charge if the payment message hasn't arrived yet. */
async function close(db, object, status, now) {
  const intent = typeof object.payment_intent === 'string' ? object.payment_intent : null;
  const id = object.metadata?.purchase_id || null;
  const from = status === 'refunded' ? "('pending', 'paid', 'disputed')" : "('paid')";
  const res = await db.prepare(`UPDATE purchases SET status = ?, closed_at = ? WHERE (payment_intent = ? OR id = ?) AND status IN ${from}`)
    .bind(status, now, intent, id).run();
  if (res.meta.changes) log(`purchase_${status}`);
}

export async function webhook(env, request, now) {
  if (!env.STRIPE_WEBHOOK_SECRET) throw new ApiError(503, 'shop_closed', 'No webhook secret set.');
  const payload = await request.text();
  if (!await verifySignature(payload, request.headers.get('stripe-signature'), env.STRIPE_WEBHOOK_SECRET, Math.floor(now / 1000))) {
    log('webhook_refused');
    throw new ApiError(400, 'bad_signature', 'Signature did not match.');
  }
  const event = JSON.parse(payload);
  const object = event.data?.object || {};
  switch (event.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded':
      await fulfil(env.DB, object, now);
      break;
    case 'charge.refunded':
      if (object.refunded === true) await close(env.DB, object, 'refunded', now); // part refunds keep the unlock
      break;
    case 'charge.dispute.created':
      await close(env.DB, object, 'disputed', now);
      break;
    case 'charge.dispute.closed':
      if (object.status === 'won') {
        await env.DB.prepare("UPDATE purchases SET status = 'paid', closed_at = NULL WHERE payment_intent = ? AND status = 'disputed'").bind(object.payment_intent).run();
        log('dispute_won');
      }
      break;
    default:
  }
  return { received: true };
}
