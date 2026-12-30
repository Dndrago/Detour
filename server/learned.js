// Answers players add. A word nobody had on a list crashes the first person to say it. Afterwards an AI checks
// whether it fits the question (judge.js), and if it does, everyone who meets the question from then on can use it.
// The AI only gives an opinion: decide() has the last word, and a top-three answer can never slip through here.
import { distance, matchAnswer } from '../js/game/match.js';
import { normalize } from '../js/game/normalize.js';
import { isRude } from '../js/game/plate.js';
import { questionsFor } from './content.js';
import { log } from './http.js';

const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;
const MAX_WORD = 40;
/** A check that failed or never came back can be tried again after this long. */
const TRY_AGAIN = 10 * MINUTE;
/** Words left over from a failed check or a full day, picked up by the nightly run. */
const NIGHTLY = 10;

const rude = (text) => isRude(normalize(text).replace(/ /g, '_'));

/** What a player typed, tidied, or null if it isn't worth asking about. */
export function cleanWord(input) {
  const typed = String(input).replace(/[\p{C}\s]+/gu, ' ').trim();
  const word = normalize(typed);
  if (typed.length > MAX_WORD || word.length < 2 || word.length > MAX_WORD || rude(typed)) return null;
  return { typed, word };
}

/** The question with these learned rows added: new answers in `found`, other names as aliases. */
export function withLearned(q, rows) {
  if (!rows.length) return q;
  const found = new Map();
  for (const r of rows) {
    if (r.status !== 'new') continue;
    const key = normalize(r.answer);
    if (!found.has(key)) found.set(key, { answer: r.answer, aliases: [] });
    if (r.word !== key) found.get(key).aliases.push(r.word);
  }
  const extra = new Map();
  for (const r of rows) if (r.status === 'same') extra.set(r.answer, [...(extra.get(r.answer) || []), r.word]);
  const add = (list) => list.map((e) => (extra.has(e.answer) ? { ...e, aliases: [...e.aliases, ...extra.get(e.answer)] } : e));
  return { ...q, used: add(q.used), secret: add(q.secret), found: add([...found.values()]) };
}

/**
 * Adds what's been learned about one question. Only words decided before `before` count: that's when the question
 * was put on screen, so the player who crashed can't say the same word again seconds later.
 */
export async function learnedFor(db, q, before) {
  const { results } = await db.prepare(
    `SELECT word, status, answer FROM learned_answers
     WHERE question_id = ? AND status IN ('new', 'same') AND decided_at < ? ORDER BY decided_at, word LIMIT 2000`,
  ).bind(q.id, before).all();
  return withLearned(q, results);
}

const titled = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Turns the AI's opinion into what we store. Anything odd is a no. */
export function decide(q, { typed, word }, opinion) {
  const no = { status: 'no', answer: null };
  const standsFor = (name) => {
    const m = matchAnswer(name, q);
    return m.result === 'safe' ? { status: 'same', answer: m.answer } : null;
  };
  if (opinion?.verdict === 'same') return standsFor(String(opinion.answer || '')) || no;
  if (opinion?.verdict !== 'new') return no;
  // The AI may fix the spelling, not swap the word for another one.
  const tidy = String(opinion.answer || '').replace(/[\p{C}\s]+/gu, ' ').trim();
  const close = tidy.length <= MAX_WORD && normalize(tidy).length > 1 && distance(normalize(tidy), word) <= Math.max(1, Math.floor(word.length / 4));
  const answer = titled(close ? tidy : typed);
  if (rude(answer)) return no;
  const m = matchAnswer(answer, q);
  // Neither a top-three answer nor a near miss of one ("Teso"), or bad spelling would become a way round the ban.
  if (m.result === 'banned' || (m.via === 'typo' && m.candidates.some((c) => c.banned && c.d <= m.tol))) return no;
  return standsFor(answer) || { status: 'new', answer };
}

const dailyLimit = (env) => {
  const n = Number(env.AI_DAILY_LIMIT);
  return Number.isInteger(n) && n >= 0 ? n : 0;
};

/** Checks one waiting word. Returns false if it was already decided, is being checked, or today's limit is used up. */
async function check(env, judge, questionId, word, now) {
  const db = env.DB;
  // One statement both claims the word and counts it, so two crashes at once never pay twice.
  const claimed = await db.prepare(
    `UPDATE learned_answers SET tried_at = ?1
     WHERE question_id = ?2 AND word = ?3 AND status = 'waiting' AND (tried_at IS NULL OR tried_at < ?4)
       AND (SELECT COUNT(*) FROM learned_answers WHERE tried_at > ?5) < ?6`,
  ).bind(now, questionId, word, now - TRY_AGAIN, now - DAY, dailyLimit(env)).run();
  if (claimed.meta.changes !== 1) return false;
  const row = await db.prepare('SELECT typed, word FROM learned_answers WHERE question_id = ? AND word = ?').bind(questionId, word).first();
  const [base] = questionsFor([questionId]);
  const started = Date.now();
  let opinion;
  try {
    opinion = await judge(await learnedFor(db, base, now + DAY), row.typed);
  } catch (e) {
    // Still waiting, so the next person to say it or the nightly run tries again.
    log('answer_check_failed', { question: questionId, name: e.name, status: e.status, ms: Date.now() - started });
    return true;
  }
  const q = await learnedFor(db, base, now + DAY);
  const { status, answer } = decide(q, row, opinion);
  await db.prepare("UPDATE learned_answers SET status = ?, answer = ?, decided_at = ? WHERE question_id = ? AND word = ? AND status = 'waiting'")
    .bind(status, answer, now + (Date.now() - started), questionId, word).run();
  log('answer_checked', { question: questionId, status, ms: Date.now() - started });
  return true;
}

/** A player crashed on this word. Runs after they've had their reply, so nobody waits for it. */
export async function propose(env, judge, { questionId, input }, now) {
  const clean = cleanWord(input);
  if (!clean) return;
  await env.DB.prepare('INSERT INTO learned_answers (question_id, word, typed, created_at) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING')
    .bind(questionId, clean.word, clean.typed, now).run();
  await check(env, judge, questionId, clean.word, now);
}

/** Nightly: a few leftovers, then forget old words. Turned-down ones go too, so a wrong no isn't for ever. */
export async function tidyLearned(env, judge, now) {
  const db = env.DB;
  if (judge) {
    const { results } = await db.prepare("SELECT question_id, word FROM learned_answers WHERE status = 'waiting' ORDER BY created_at LIMIT ?").bind(NIGHTLY).all();
    for (const r of results) await check(env, judge, r.question_id, r.word, now);
  }
  const gone = await db.prepare("DELETE FROM learned_answers WHERE status IN ('waiting', 'no') AND created_at < ?").bind(now - 30 * DAY).run();
  log('learned_tidied', { words: gone.meta.changes });
}
