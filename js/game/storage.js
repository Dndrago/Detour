// Local profile: daily results, streak, tutorial flag, settings, secrets found and endless best under one JSON key.
import { DISTRICTS } from './districts.js';
import { validateUsername } from './plate.js';
import { readGarage } from './garage.js';

export const STORAGE_KEY = 'detour:v1';
const DEFAULT_SETTINGS = Object.freeze({ sound: true, colorblind: false, scares: true });

function memoryBackend() {
  const data = new Map();
  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => { data.set(k, String(v)); } };
}

function defaultBackend() {
  try { return globalThis.localStorage || null; } catch { return null; }
}

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isKey = (v) => typeof v === 'string' && v.length > 0;
const clone = (v) => (v === undefined ? v : JSON.parse(JSON.stringify(v)));

function sanitize(raw) {
  const p = isObj(raw) ? raw : {};
  const settings = { ...DEFAULT_SETTINGS };
  if (isObj(p.settings)) for (const k of Object.keys(DEFAULT_SETTINGS)) if (typeof p.settings[k] === 'boolean') settings[k] = p.settings[k];
  const results = {};
  if (isObj(p.results)) for (const [k, v] of Object.entries(p.results)) if (isObj(v) && /^\d+$/.test(k)) results[k] = v;
  const secrets = Array.isArray(p.secrets) ? [...new Set(p.secrets.filter(isKey))] : [];
  const endlessBest = Number.isFinite(p.endlessBest) && p.endlessBest > 0 ? Math.floor(p.endlessBest) : 0;
  const bests = isObj(p.endlessBests) ? p.endlessBests : {};
  const best = (k) => (Number.isFinite(bests[k]) && bests[k] > 0 ? Math.floor(bests[k]) : 0);
  const endlessBests = { calm: best('calm'), rush: best('rush') };
  const byRun = (v) => {
    const o = {};
    if (isObj(v)) for (const [k, e] of Object.entries(v)) if (/^\d+$/.test(k) && isObj(e) && (e.declined === true || isObj(e.summary))) o[k] = e;
    return o;
  };
  const ids = (v) => (Array.isArray(v) ? [...new Set(v.filter(isKey))] : []);
  const u = isObj(p.unlocks) ? p.unlocks : {};
  const unlocks = { cars: ids(u.cars), badges: ids(u.badges), car: isKey(u.car) ? u.car : 'light' };
  const supporter = p.supporter === true;
  if (!supporter && unlocks.car === 'supporter') unlocks.car = 'light';
  const username = typeof p.username === 'string' && validateUsername(p.username).ok ? p.username : null;
  return { garage: readGarage(p.garage), results, redemption: byRun(p.redemption), yesterday: byRun(p.yesterday), tutorialSeen: p.tutorialSeen === true, settings, secrets, endlessBest, endlessBests, username, usernameAsked: p.usernameAsked === true, unlocks, supporter };
}

export function createStore(backend = defaultBackend()) {
  let store = backend && typeof backend.getItem === 'function' && typeof backend.setItem === 'function' ? backend : memoryBackend();
  const fallback = memoryBackend();

  function load() {
    let text = null;
    try { text = store.getItem(STORAGE_KEY); } catch { store = fallback; text = store.getItem(STORAGE_KEY); }
    if (!text) return sanitize(null);
    try { return sanitize(JSON.parse(text)); } catch { return sanitize(null); }
  }
  function save(profile) {
    const text = JSON.stringify(profile);
    try { store.setItem(STORAGE_KEY, text); } catch { store = fallback; store.setItem(STORAGE_KEY, text); }
  }

  const districtIndex = (summary) => {
    const id = summary?.district?.id;
    const found = DISTRICTS.find((d) => d.id === id);
    return found ? found.index : -1;
  };

  function putOnce(field, runNumber, entry) {
    const p = load();
    const key = String(runNumber);
    if (!p[field][key]) { p[field][key] = entry; save(p); }
    return clone(p[field][key]);
  }

  return {
    getProfile: () => load(),
    saveResult(runNumber, dateKey, summary) {
      const p = load();
      const key = String(runNumber);
      if (!p.results[key]) {
        p.results[key] = { runNumber, dateKey, summary: clone(summary), savedAt: Date.now() };
        save(p);
      }
      return clone(p.results[key]);
    },
    getResult(runNumber) {
      const r = load().results[String(runNumber)];
      return r ? clone(r) : null;
    },
    /** Consecutive run numbers played, ending at the latest. With `currentRun`, 0 if the streak was broken before it. */
    streak(currentRun) {
      const played = new Set(Object.keys(load().results).map(Number));
      if (played.size === 0) return 0;
      const latest = Math.max(...played);
      if (Number.isInteger(currentRun) && latest < currentRun - 1) return 0;
      let n = 0;
      while (played.has(latest - n)) n += 1;
      return n;
    },
    bestDistrict() {
      let best = -1;
      for (const r of Object.values(load().results)) best = Math.max(best, districtIndex(r.summary));
      return best >= 0 ? DISTRICTS[best] : null;
    },
    /** Cars and badges earned, and the car in use: { cars, badges, car }. */
    getUnlocks() {
      const p = load();
      return { ...clone(p.unlocks), cars: [...p.unlocks.cars, ...(p.supporter ? ['supporter'] : [])] };
    },
    /** Whether the server last said this player is a supporter. Only for looks: the server checks again before every game. */
    isSupporter: () => load().supporter,
    setSupporter(yes) {
      const p = load(); if (p.supporter === !!yes) return;
      p.supporter = !!yes; if (yes) p.unlocks.car = 'supporter'; // they've just got it, so they're in it
      save(p);
    },
    /** The Premium car's colours and sound: { paint, glow, flame, engine }. */
    getGarage: () => load().garage,
    setGarage(part) { const p = load(); p.garage = readGarage({ ...p.garage, ...part }); save(p); return { ...p.garage }; },
    /** Adds earned ids; returns only the new ones: { cars, badges }. */
    addUnlocks({ cars = [], badges = [] } = {}) {
      const p = load();
      const fresh = { cars: cars.filter((c) => isKey(c) && !p.unlocks.cars.includes(c)), badges: badges.filter((b) => isKey(b) && !p.unlocks.badges.includes(b)) };
      if (fresh.cars.length || fresh.badges.length) {
        p.unlocks.cars.push(...fresh.cars);
        p.unlocks.badges.push(...fresh.badges);
        save(p);
      }
      return fresh;
    },
    /** Picks the car to drive (must be earned, or the starter). */
    setCar(id) {
      const p = load();
      if (id !== 'light' && !p.unlocks.cars.includes(id) && !(id === 'supporter' && p.supporter)) return p.unlocks.car;
      p.unlocks.car = id; save(p);
      return id;
    },
    /** The plate name, or null. */
    getUsername: () => load().username,
    /** Saves a valid name (or null to clear it). Returns { ok, name } or { ok: false, reason }. */
    setUsername(name) {
      const p = load();
      if (name === null) { p.username = null; p.usernameAsked = true; save(p); return { ok: true, name: null }; }
      const v = validateUsername(name);
      if (!v.ok) return v;
      p.username = v.name; p.usernameAsked = true; save(p);
      return v;
    },
    usernameAsked: () => load().usernameAsked,
    markUsernameAsked() { const p = load(); if (!p.usernameAsked) { p.usernameAsked = true; save(p); } },
    /** For the plate: furthest area on a daily or redemption run, and the date of the first escape. */
    plateInfo() {
      const p = load();
      let best = -1;
      let escapedOn = null;
      for (const [k, r] of Object.entries(p.results)) {
        const runs = [r.summary, p.redemption[k]?.summary].filter(Boolean);
        for (const sm of runs) {
          best = Math.max(best, districtIndex(sm));
          if (sm.status === 'escaped' && r.dateKey && (!escapedOn || r.dateKey < escapedOn)) escapedOn = r.dateKey;
        }
      }
      return { bestDistrictId: best >= 0 ? DISTRICTS[best].id : null, escapedOn, supporter: p.supporter };
    },
    /** Record secret roads found ('questionId:Answer'). Returns how many were new. */
    addSecrets(keys) {
      if (!Array.isArray(keys)) return 0;
      const p = load();
      const have = new Set(p.secrets);
      let added = 0;
      for (const k of keys) if (isKey(k) && !have.has(k)) { have.add(k); p.secrets.push(k); added += 1; }
      if (added) save(p);
      return added;
    },
    /** Redemption for today's run number: { summary } or { declined: true }. First save wins. */
    getRedemption(runNumber) {
      const r = load().redemption[String(runNumber)];
      return r ? clone(r) : null;
    },
    saveRedemption(runNumber, summary) { return putOnce('redemption', runNumber, { summary: clone(summary) }); },
    declineRedemption(runNumber) { return putOnce('redemption', runNumber, { declined: true }); },
    /** Yesterday's run, keyed by today's run number: { summary }. First save wins. */
    getYesterday(runNumber) {
      const r = load().yesterday[String(runNumber)];
      return r ? clone(r) : null;
    },
    saveYesterday(runNumber, summary) { return putOnce('yesterday', runNumber, { summary: clone(summary) }); },
    secretsFound: () => [...load().secrets],
    /** Best safe streak for a kind of Endless: 'normal', 'calm' (no timer) or 'rush'. */
    endlessBest: (kind = 'normal') => (kind === 'normal' ? load().endlessBest : load().endlessBests[kind] || 0),
    /** Keeps the maximum. Never touches daily results or the streak. Returns the best. */
    saveEndlessBest(n, kind = 'normal') {
      const p = load();
      const v = Number.isFinite(n) ? Math.floor(n) : 0;
      if (kind !== 'normal') {
        if (v > (p.endlessBests[kind] || 0)) { p.endlessBests[kind] = v; save(p); }
        return p.endlessBests[kind] || 0;
      }
      if (v > p.endlessBest) { p.endlessBest = v; save(p); }
      return p.endlessBest;
    },
    markTutorialSeen() { const p = load(); p.tutorialSeen = true; save(p); },
    tutorialSeen: () => load().tutorialSeen,
    getSettings: () => ({ ...load().settings }),
    setSettings(patch) {
      const p = load();
      if (isObj(patch)) for (const k of Object.keys(DEFAULT_SETTINGS)) if (typeof patch[k] === 'boolean') p.settings[k] = patch[k];
      save(p);
      return { ...p.settings };
    },
  };
}
