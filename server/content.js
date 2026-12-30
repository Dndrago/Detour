// Which questions belong to which run. This file and the question bank never reach the browser.
import { QUESTIONS, SCHEDULE, ENDLESS, LAUNCH_DATE } from '../js/data/questions.js';
import { BEYOND_QUESTIONS, BEYOND_SETS, BEYOND_LAUNCH } from '../js/data/beyond.js';
import { ApiError } from './http.js';

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;
const byId = new Map([...QUESTIONS, ...BEYOND_QUESTIONS].map((q) => [q.id, q]));

export function questionsFor(ids) {
  return ids.map((id) => {
    const q = byId.get(id);
    if (!q) throw new Error(`unknown question ${id}`);
    return q;
  });
}

const dayNumber = (key) => Math.round(Date.parse(`${key}T00:00:00Z`) / DAY);
const keyOf = (ms) => new Date(ms).toISOString().slice(0, 10);

/**
 * The run number for the player's own calendar date. Only dates that are "today" somewhere on Earth count,
 * so changing a phone's clock can't open next week's run.
 */
export function runNumberFor(date, now) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new ApiError(400, 'bad_date', 'Send your date as YYYY-MM-DD.');
  if (date < keyOf(now - 12 * HOUR) || date > keyOf(now + 14 * HOUR)) throw new ApiError(400, 'bad_date', "Your device's date looks wrong. Set it to today and try again.");
  return Math.max(1, dayNumber(date) - dayNumber(LAUNCH_DATE) + 1);
}

const wrap = (n) => ((n % SCHEDULE.length) + SCHEDULE.length) % SCHEDULE.length;
export const setIndex = (runNumber) => wrap(runNumber - 1);
export const dailyIds = (runNumber) => SCHEDULE[setIndex(runNumber)];

/**
 * True when a past run uses the same questions as today's run, or tomorrow's.
 * The schedule repeats until there is a bigger stock, and an old run must never be practice for one that counts.
 */
export function spoilsDaily(pastRun, todayRun) {
  return [todayRun, todayRun + 1].some((n) => setIndex(n) === setIndex(pastRun));
}

/** Past runs this player could open, newest first. Run 0 is the warm-up, offered only on day one. */
export function pastRuns(todayRun) {
  const out = [];
  for (let n = todayRun - 1; n >= 1; n--) if (n === todayRun - 1 || !spoilsDaily(n, todayRun)) out.push(n);
  return out;
}

export function shuffle(list) {
  const a = list.slice();
  const r = crypto.getRandomValues(new Uint32Array(a.length));
  for (let i = a.length - 1; i > 0; i--) {
    const j = r[i] % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Endless questions first, then sets already used. Never yesterday's, today's or tomorrow's. */
export function endlessIds(todayRun, variant) {
  const near = new Set([todayRun - 1, todayRun, todayRun + 1].map(setIndex));
  const past = [];
  for (let i = 0; i < Math.min(todayRun - 1, SCHEDULE.length); i++) if (!near.has(i)) past.push(...SCHEDULE[i]);
  let ids = [...shuffle(ENDLESS), ...shuffle(past)];
  // Rush Hour bans two more answers, so it skips questions with too few safe ones left.
  if (variant === 'rush') ids = ids.filter((id) => byId.get(id).used.length >= 6);
  return ids;
}

/** Rush Hour: the top five are banned. */
export function rushQuestion(q) {
  return { ...q, top3: [...q.top3, ...q.used.slice(0, 2)], used: q.used.slice(2) };
}

/** How many Beyond the City sets are out on this date: one more each week. */
export function beyondOut(date) {
  const weeks = Math.floor((dayNumber(date) - dayNumber(BEYOND_LAUNCH)) / 7);
  return Math.min(BEYOND_SETS.length, Math.max(1, weeks + 1));
}
export const beyondIds = (set) => BEYOND_SETS[set - 1];
