// A pretend Stripe for local tests: opens a checkout page, takes a "payment" and sends signed messages.
// Run: node tests/e2e/fake-stripe.mjs   (needs STRIPE_API_BASE=http://127.0.0.1:4790 in .dev.vars)
import { createServer } from 'node:http';
import { createHmac, randomBytes } from 'node:crypto';

const PORT = 4790;
const SECRET = process.env.WEBHOOK_SECRET || 'whsec_e2e';
const SITE = process.env.SITE_URL || 'http://localhost:4700';
const sessions = new Map();

async function send(type, object) {
  const payload = JSON.stringify({ id: `evt_${randomBytes(6).toString('hex')}`, type, data: { object } });
  const t = Math.floor(Date.now() / 1000);
  const v1 = createHmac('sha256', SECRET).update(`${t}.${payload}`).digest('hex');
  const res = await fetch(`${SITE}/api/stripe/webhook`, { method: 'POST', headers: { 'content-type': 'application/json', 'stripe-signature': `t=${t},v1=${v1}` }, body: payload });
  return res.status;
}
const view = (s) => ({ id: s.id, url: s.url, payment_status: s.paid ? 'paid' : 'unpaid', payment_intent: s.paid ? s.pi : null, metadata: s.metadata, amount_total: 499, currency: 'gbp', livemode: false });

createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  let body = '';
  for await (const c of req) body += c;
  const json = (status, data) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(data)); };

  if (req.method === 'POST' && url.pathname === '/v1/checkout/sessions') {
    const f = new URLSearchParams(body);
    const id = `cs_test_${randomBytes(12).toString('hex')}`;
    const s = { id, url: `http://127.0.0.1:${PORT}/pay/${id}`, pi: `pi_${randomBytes(8).toString('hex')}`, metadata: { purchase_id: f.get('metadata[purchase_id]') }, success: f.get('success_url').replace('{CHECKOUT_SESSION_ID}', id), cancel: f.get('cancel_url'), form: Object.fromEntries(f), paid: false };
    sessions.set(id, s);
    return json(200, view(s));
  }
  const get = /^\/v1\/checkout\/sessions\/(\w+)$/.exec(url.pathname);
  if (get) return sessions.has(get[1]) ? json(200, view(sessions.get(get[1]))) : json(404, { error: { type: 'invalid_request_error' } });
  if (url.pathname === '/last') return json(200, [...sessions.values()].at(-1) || null);

  const act = /^\/(pay|confirm|refund|dispute)\/(\w+)$/.exec(url.pathname);
  const s = act && sessions.get(act[2]);
  if (!s) return json(404, { error: { type: 'not_found' } });
  if (act[1] === 'pay') {
    res.writeHead(200, { 'content-type': 'text/html' });
    return res.end(`<h1>Pretend Stripe</h1><a id="pay" href="/confirm/${s.id}">Pay ${s.form['line_items[0][price_data][unit_amount]']}</a> <a id="cancel" href="${s.cancel}">Back</a>`);
  }
  if (act[1] === 'confirm') {
    s.paid = true;
    if (!url.searchParams.has('quiet')) await send('checkout.session.completed', view(s));
    res.writeHead(303, { location: s.success });
    return res.end();
  }
  const charge = { payment_intent: s.pi, metadata: s.metadata, refunded: act[1] === 'refund' };
  return json(200, { webhook: await send(act[1] === 'refund' ? 'charge.refunded' : 'charge.dispute.created', charge) });
}).listen(PORT, '127.0.0.1', () => console.log(`Pretend Stripe on ${PORT}`));
