// Connects Stripe to the live site: node scripts/connect-stripe.mjs (test shop), or with --live (real payments).
// Asks for the secret key in this window without showing it, makes the webhook in Stripe, and stores the key and the
// webhook's signing secret in Cloudflare. Nothing secret is printed or written to a file.
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HOOK = 'https://swerved.uk/api/stripe/webhook';
const EVENTS = ['checkout.session.completed', 'checkout.session.async_payment_succeeded', 'charge.refunded', 'charge.dispute.created', 'charge.dispute.closed'];
const root = fileURLToPath(new URL('..', import.meta.url));

/** Reads one line, showing a star for each character. */
function askHidden(question) {
  const { stdin, stdout } = process;
  if (!stdin.isTTY) throw new Error('Run this in a normal terminal window.');
  stdout.write(question);
  stdin.setRawMode(true).setEncoding('utf8').resume();
  return new Promise((done) => {
    let text = '';
    const read = (chunk) => {
      for (const ch of chunk.replace(/\x1b\[20[01]~/g, '')) {
        if (ch === '\u0003') process.exit(1);
        if (ch === '\r' || ch === '\n') {
          stdin.off('data', read).setRawMode(false).pause();
          stdout.write('\n');
          return done(text.trim());
        }
        if (ch === '\b' || ch === '\x7f') { if (text) { text = text.slice(0, -1); stdout.write('\b \b'); } } else { text += ch; stdout.write('*'); }
      }
    };
    stdin.on('data', read);
  });
}

function storeSecrets(secrets) {
  const wrangler = fileURLToPath(new URL('../node_modules/wrangler/bin/wrangler.js', import.meta.url));
  const res = spawnSync(process.execPath, [wrangler, 'secret', 'bulk'], { cwd: root, input: JSON.stringify(secrets), encoding: 'utf8', env: { ...process.env, WRANGLER_HIDE_BANNER: 'true' } });
  if (res.status !== 0) throw new Error(`Cloudflare did not take the keys. ${(res.stderr || '').slice(0, 400)}`);
}

export async function connect(key, { base = 'https://api.stripe.com', store = storeSecrets } = {}) {
  const call = async (method, path, form) => {
    const res = await fetch(`${base}/v1/${path}`, { method, headers: { authorization: `Bearer ${key}` }, body: form && new URLSearchParams(form) });
    const body = await res.json();
    if (!res.ok) throw new Error(`Stripe said no: ${body.error?.code || body.error?.type || res.status}`);
    return body;
  };
  const old = (await call('GET', 'webhook_endpoints?limit=100')).data.filter((h) => h.url === HOOK);
  const hook = await call('POST', 'webhook_endpoints', [['url', HOOK], ...EVENTS.map((e) => ['enabled_events[]', e])]);
  try {
    await store({ STRIPE_SECRET_KEY: key, STRIPE_WEBHOOK_SECRET: hook.secret });
  } catch (e) {
    await call('DELETE', `webhook_endpoints/${hook.id}`);
    throw e;
  }
  // Stripe only shows a signing secret once, so an earlier webhook for this address is replaced.
  for (const h of old) await call('DELETE', `webhook_endpoints/${h.id}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const mode = process.argv.includes('--live') ? 'live' : 'test';
  try {
    console.log(`\n  Connect Stripe to Swerved (${mode === 'live' ? 'REAL PAYMENTS' : 'test shop, no real money'})\n`);
    console.log(`  In Stripe${mode === 'live' ? '' : ', in test mode'}: Developers, API keys, copy the secret key. It starts sk_${mode}_`);
    console.log('  Right-click here to paste it, then press Enter. You will only see stars.\n');
    let key;
    while (!new RegExp(`^(sk|rk)_${mode}_\\w+$`).test(key = await askHidden('  Secret key: '))) console.log(`  That isn't a secret key starting sk_${mode}_. Try again.`);
    console.log('  Connecting...');
    await connect(key);
    console.log('\n  Done. Stripe is connected. You can close this window.\n');
  } catch (e) {
    console.error(`\n  It didn't work: ${e.message}\n  Nothing secret was shown. Send Claude the line above.\n`);
    process.exitCode = 1;
  }
}
