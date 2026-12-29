// The Worker: everything under /api, plus /ads.txt. All other addresses are plain files from dist/.
import { ApiError, json, log, readJson, checkOrigin, readDevice, deviceCookie, randomHex } from './http.js';
import { startRun, askQuestion, answer, timeUp, revealAnswers, chooseRoad, setTrap, stateFor, tidy } from './runs.js';
import { propose, tidyLearned } from './learned.js';
import { scoresFor, giveThought, countAnswers } from './scores.js';
import { showPlate, removePlate, reportPlate, tidyPlates } from './plates.js';
import { judgeFor } from './judge.js';
import { checkout, claim, redeem, shopFor, webhook, shopState, modeLimit, tipUrl } from './shop.js';

function adsFor(env, supporter) {
  const mode = env.ADS_MODE;
  if (supporter || (mode !== 'placeholder' && mode !== 'live')) return null;
  if (mode === 'placeholder') return { mode };
  if (!/^ca-pub-\d{10,20}$/.test(env.ADSENSE_CLIENT || '')) return null;
  return { mode, client: env.ADSENSE_CLIENT, slot: /^\d+$/.test(env.ADSENSE_RESULTS_SLOT || '') ? env.ADSENSE_RESULTS_SLOT : null, breaks: env.ADSENSE_GAME_BREAKS === 'yes' };
}

async function limit(binding, request) {
  if (!binding) return;
  const { success } = await binding.limit({ key: request.headers.get('cf-connecting-ip') || 'local' });
  if (!success) throw new ApiError(429, 'slow_down', 'Too many tries. Wait a minute and try again.');
}

/** After a crash: check the new word once the player has their reply. Trouble here never reaches them. */
async function learn(request, env, word, now) {
  try {
    const judge = judgeFor(env);
    if (!judge) return;
    await limit(env.LIMIT_LEARN, request);
    await propose(env, judge, word, now);
  } catch (e) {
    if (e instanceof ApiError) return; // too many from one place
    log('learn_failed', { name: e.name, message: e.message });
  }
}

async function api(request, env, ctx, url, now) {
  const { pathname } = url;
  const db = env.DB;

  if (request.method === 'GET') {
    const device = readDevice(request);
    if (pathname === '/api/health') { await db.prepare('SELECT 1').first(); return json({ ok: true }); }
    if (pathname === '/api/state') {
      const state = await stateFor(db, device, url.searchParams.get('date'), now, { modeLimit: modeLimit(env) });
      return json({ ...state, ads: adsFor(env, state.supporter), shop: shopState(env), tips: tipUrl(env) });
    }
    if (pathname === '/api/scores') return json(await scoresFor(db, device, url.searchParams.get('date'), now));
    if (pathname === '/api/shop') return json(await shopFor(env, device));
    throw new ApiError(404, 'not_found', 'Nothing here.');
  }
  if (request.method !== 'POST') throw new ApiError(405, 'bad_method', 'Use GET or POST.');

  // Stripe is the only caller from outside, and it proves itself with a signature.
  if (pathname === '/api/stripe/webhook') return json(await webhook(env, request, now));

  checkOrigin(request);
  const shop = pathname.startsWith('/api/shop/');
  const names = pathname.startsWith('/api/plates');
  await limit(shop ? env.LIMIT_SHOP : names ? env.LIMIT_NAMES : env.LIMIT_PLAY, request);
  const body = await readJson(request);
  let device = readDevice(request);
  const headers = {};
  if (!device) { device = randomHex(16); headers['set-cookie'] = deviceCookie(device); }

  // Sent every time, so the year starts again whenever someone plays.
  if (pathname === '/api/runs') return json(await startRun(db, device, body, now, { modeLimit: modeLimit(env) }), 200, { 'set-cookie': deviceCookie(device) });
  const m = /^\/api\/runs\/([0-9a-f]{32})\/(question|answer|timeup|reveal|choose|trap)$/.exec(pathname);
  if (m) {
    const [, id, verb] = m;
    if (verb === 'question') return json(await askQuestion(db, device, id, now));
    if (verb === 'answer') return json(await answer(db, device, id, body, now, { onNew: (word) => ctx.waitUntil(learn(request, env, word, now)) }));
    if (verb === 'timeup') return json(await timeUp(db, device, id, now));
    if (verb === 'choose') return json(await chooseRoad(db, device, id, body, now));
    if (verb === 'trap') return json(await setTrap(db, device, id, body, now));
    return json(await revealAnswers(db, device, id, now));
  }
  if (pathname === '/api/thoughts') return json(await giveThought(db, device, body, now, { onNew: (word) => ctx.waitUntil(learn(request, env, word, now)) }), 200, headers);
  if (pathname === '/api/plates') return json(await showPlate(db, device, body, now), 200, headers);
  if (pathname === '/api/plates/remove') return json(await removePlate(db, device), 200, headers);
  if (pathname === '/api/plates/report') return json(await reportPlate(db, device, body, now), 200, headers);
  if (pathname === '/api/shop/checkout') return json(await checkout(env, device, body, url.origin, now), 200, headers);
  if (pathname === '/api/shop/claim') return json(await claim(env, device, body, now));
  if (pathname === '/api/shop/redeem') return json(await redeem(env, device, body, now), 200, headers);
  throw new ApiError(404, 'not_found', 'Nothing here.');
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const started = Date.now();
    if (url.pathname === '/ads.txt') {
      const id = /^ca-(pub-\d{10,20})$/.exec(env.ADSENSE_CLIENT || '')?.[1];
      return id ? new Response(`google.com, ${id}, DIRECT, f08c47fec0942fa0\n`, { headers: { 'content-type': 'text/plain' } }) : new Response('Not found', { status: 404 });
    }
    try {
      return await api(request, env, ctx, url, started);
    } catch (e) {
      const route = url.pathname.replace(/[0-9a-f]{32}/, ':id');
      if (e instanceof ApiError) {
        if (e.status >= 500) log('request_failed', { route, status: e.status, code: e.code });
        return json({ error: e.code, message: e.message }, e.status);
      }
      const ref = randomHex(4);
      log('request_crashed', { route, ref, name: e.name, message: e.message, stack: String(e.stack).slice(0, 800) });
      return json({ error: 'broken', message: `Something broke on our side. Try again. (${ref})` }, 500);
    }
  },
  async scheduled(event, env) {
    const now = Date.now();
    // Each job stands alone: one failing mustn't stop the others, above all the deleting we promise players.
    for (const job of [countAnswers, tidy, tidyPlates]) {
      try { await job(env.DB, now); } catch (e) { log('nightly_failed', { job: job.name, message: e.message }); }
    }
    await tidyLearned(env, judgeFor(env), Date.now());
  },
};
