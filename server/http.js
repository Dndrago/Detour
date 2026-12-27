// Small HTTP helpers: JSON replies, typed errors, the device cookie and structured logs.

export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...headers },
  });
}

/** One line of JSON per event. Never pass codes, device ids or anything a player typed. */
export function log(event, fields = {}) {
  console.log(JSON.stringify({ event, ...fields }));
}

const MAX_BODY = 4096;

export async function readJson(request) {
  if (!(request.headers.get('content-type') || '').startsWith('application/json')) throw new ApiError(415, 'bad_request', 'Send JSON.');
  const text = await request.text();
  if (text.length > MAX_BODY) throw new ApiError(413, 'bad_request', 'Too much data.');
  let body;
  try { body = JSON.parse(text || '{}'); } catch { throw new ApiError(400, 'bad_request', 'That was not valid JSON.'); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new ApiError(400, 'bad_request', 'Send a JSON object.');
  return body;
}

/** Writes only from our own pages. The cookie is SameSite=Lax as well; this is the second lock. */
export function checkOrigin(request) {
  const origin = request.headers.get('origin');
  if (origin !== new URL(request.url).origin) throw new ApiError(403, 'bad_origin', 'That request came from another site.');
}

const COOKIE = 'device';
const YEAR = 60 * 60 * 24 * 365;

export function randomHex(bytes) {
  return [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** The random number that stands for this browser, or null. */
export function readDevice(request) {
  const m = /(?:^|;\s*)device=([0-9a-f]{32})(?:;|$)/.exec(request.headers.get('cookie') || '');
  return m ? m[1] : null;
}

export function deviceCookie(id) {
  return `${COOKIE}=${id}; Path=/; Max-Age=${YEAR}; HttpOnly; Secure; SameSite=Lax`;
}
