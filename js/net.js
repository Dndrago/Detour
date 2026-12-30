// Talks to the game server. Every failure becomes a NetError with a message a player can read.
import { dateKey } from './game/daily.js';

export class NetError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

const OFFLINE = "Can't connect. Check your internet and try again.";

async function once(method, path, body) {
  let res;
  try {
    res = await fetch(`/api/${path}`, {
      method,
      signal: AbortSignal.timeout(12000),
      ...(body ? { headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}),
    });
  } catch { throw new NetError('offline', OFFLINE); }
  const data = await res.json().catch(() => null);
  if (!data) throw new NetError('offline', OFFLINE);
  if (!res.ok) throw new NetError(data.error || 'broken', data.message || OFFLINE);
  return data;
}

/** One quiet retry when the connection drops. Safe: the server ignores an answer to a question that has moved on. */
async function call(method, path, body) {
  try { return await once(method, path, body); } catch (e) {
    if (e.code !== 'offline') throw e;
    await new Promise((r) => setTimeout(r, 600));
    return once(method, path, body);
  }
}

export const getState = () => call('GET', `state?date=${dateKey()}`);
export const startRun = (opts) => call('POST', 'runs', { date: dateKey(), ...opts });
export const askQuestion = (id) => call('POST', `runs/${id}/question`, {});
export const sendAnswer = (id, body) => call('POST', `runs/${id}/answer`, body);
export const timeUp = (id) => call('POST', `runs/${id}/timeup`, {});
export const revealAnswers = (id) => call('POST', `runs/${id}/reveal`, {});

/** Take the Exit: leave with the stars (true) or drive on (false). */
export const chooseRoad = (id, body) => call('POST', `runs/${id}/choose`, body);
/** Set the Trap: the friend's word for this question. */
export const setTrap = (id, body) => call('POST', `runs/${id}/trap`, body);

/** Today's leaderboard, how scores are spread, and where this player stands. */
export const getScores = () => call('GET', `scores?date=${dateKey()}`);
/** `ok`: who agreed to show the name, 'self' or 'parent'. Not needed when changing a name that's already shown. */
export const showPlate = (plate, ok) => call('POST', 'plates', { plate, ok });
export const removePlate = () => call('POST', 'plates/remove', {});
export const reportPlate = (plate) => call('POST', 'plates/report', { plate });
/** The quick question on the results: the first thing that came to mind. */
export const sendThought = (id, input) => call('POST', 'thoughts', { date: dateKey(), id, input });

export const getShop = () => call('GET', 'shop');
/** Never retried on its own: the player decides whether to try a payment again. */
export const openCheckout = () => once('POST', 'shop/checkout', { confirmed: true });
export const claimPurchase = (session) => call('POST', 'shop/claim', { session });
export const redeemCode = (code) => call('POST', 'shop/redeem', { code });
