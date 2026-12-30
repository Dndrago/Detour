// One run (daily or endless): a state machine over a question list. Pure, clock injected.
import { matchAnswer, answerByName } from './match.js';
import { normalize } from './normalize.js';
import { districtFor, timeLimitFor, ENDLESS_DISTRICT, beyondFor } from './districts.js';

/** Redemption is offered only when the daily run ended on this 1-based question number or earlier. */
export const REDEMPTION_MAX_QUESTION = Infinity;

const CAUGHT = new Set(['gridlocked', 'outoffuel']);
const MODES = new Set(['daily', 'endless', 'redemption', 'yesterday', 'beyond', 'exit', 'satnav', 'same', 'mirror', 'trap', 'flat']);
/** Modes with no last question to aim for. Reaching the end of the list is 'cleared', not 'escaped'. */
const OPEN_ENDED = new Set(['endless', 'exit', 'same', 'mirror']);

/** True when the daily run was caught (gridlock or out of fuel) within the cut-off and redemption is not declined or used. */
export function redemptionAvailable(dailySummary, { declined = false, used = false, maxQuestion = REDEMPTION_MAX_QUESTION } = {}) {
  if (!dailySummary || !CAUGHT.has(dailySummary.status) || declined || used) return false;
  const endedOnQuestion = (Number(dailySummary.safeCount) || 0) + 1;
  return endedOnQuestion <= maxQuestion;
}

/** `{ [questionId]: [keys] }`: normalized canonical answer for safe/banned answers, normalized input for dead ends. */
export function blockedFromSummary(dailySummary) {
  const out = {};
  for (const a of dailySummary?.answers || []) {
    if (!a || !a.questionId) continue;
    const key = normalize(a.result === 'deadend' || !a.answer ? a.input : a.answer);
    if (!key) continue;
    const list = out[a.questionId] || (out[a.questionId] = []);
    if (!list.includes(key)) list.push(key);
  }
  return out;
}

const ENDED = new Set(['gridlocked', 'outoffuel', 'escaped', 'cleared', 'banked']);

/**
 * mode 'daily' (default): escaped after every question is answered safely.
 * mode 'endless': goes until gridlock or out of fuel; 'cleared' if the question list runs out.
 * mode 'redemption': like daily, but answers in `blocked[questionId]` return result 'blocked' (no advance, not recorded).
 * mode 'yesterday': exactly like daily, reported as 'yesterday'.
 * mode 'beyond': like daily, through the areas outside the city. Blocked answers work as in redemption.
 * `timeLimit(index)` gives the seconds for a question (null for no timer).
 * `resume: { state, questionStartedAt }` carries on a run saved earlier (the server does this on every answer).
 */
export function createRun({ questions, mode = 'daily', blocked = {}, now = () => Date.now(), timeLimit = timeLimitFor, resume = null } = {}) {
  if (!Array.isArray(questions) || questions.length === 0) throw new Error('createRun: questions must be a non-empty array');
  const total = questions.length;
  const runMode = MODES.has(mode) ? mode : 'daily';
  const districtOf = OPEN_ENDED.has(runMode) ? ENDLESS_DISTRICT : runMode === 'beyond' ? beyondFor : districtFor;
  const s = resume?.state ? structuredClone(resume.state) : { index: 0, safeCount: 0, status: 'ready', answers: [] };
  let questionStartedAt = resume?.questionStartedAt ?? null;
  let endedOn = null;
  if (s.status === 'outoffuel') endedOn = { prompt: questions[s.index].prompt, input: null, answer: null, rank: null };
  if (s.status === 'gridlocked') {
    const last = s.answers[s.answers.length - 1];
    endedOn = { prompt: last.prompt, input: last.input, answer: last.answer, rank: last.rank };
  }

  const copyState = () => ({ ...s, answers: s.answers.map((a) => ({ ...a })) });
  const current = () => (s.index < total ? questions[s.index] : null);
  const noop = () => ({ result: null, answer: null, rank: null, road: null, status: s.status, districtChanged: false, district: districtOf(s.safeCount) });

  return {
    get state() { return copyState(); },
    current,
    start() {
      if (s.status !== 'ready') return s.status;
      s.status = 'playing';
      questionStartedAt = now();
      return s.status;
    },
    /**
     * `as`: the canonical answer the player picked from "Did you mean…?".
     * An unclear answer changes nothing: the player is asked first.
     */
    submit(input, { as } = {}) {
      if (s.status !== 'playing') return noop();
      const q = current();
      const m = as ? { ...answerByName(as, q), via: 'confirmed' } : matchAnswer(input, q);
      const { result, answer, rank, road, via } = m;
      const before = districtOf(s.safeCount);
      if (result === 'empty') return { result, answer, rank, road, status: s.status, districtChanged: false, district: before };
      if (result === 'unclear') return { result, answer: null, rank: null, road: null, via, candidates: m.candidates, status: s.status, districtChanged: false, district: before };
      if (runMode === 'redemption' || runMode === 'beyond') {
        const keys = Array.isArray(blocked?.[q.id]) ? blocked[q.id] : [];
        if (keys.includes(normalize(input)) || (answer && keys.includes(normalize(answer)))) {
          return { result: 'blocked', answer, rank: null, road: null, status: s.status, districtChanged: false, district: before };
        }
      }

      const t = now();
      s.answers.push({ questionIndex: s.index, questionId: q.id, prompt: q.prompt, input: String(input), result, answer, rank, road, ms: t - questionStartedAt });

      if (result === 'banned') {
        s.status = 'gridlocked';
        endedOn = { prompt: q.prompt, input: String(input), answer, rank };
      } else if (result === 'safe') {
        s.safeCount += 1;
        s.index += 1;
        questionStartedAt = t;
        if (s.index >= total) s.status = OPEN_ENDED.has(runMode) ? 'cleared' : 'escaped';
      }
      const district = districtOf(s.safeCount);
      return { result, answer, rank, road, via, status: s.status, districtChanged: district.id !== before.id, district };
    },
    /** A game mode's own way to lose: `result` says how ('trapped', 'missed'). The run is over. */
    fail(input, { result, answer = null }) {
      if (s.status !== 'playing') return s.status;
      const q = current();
      s.answers.push({ questionIndex: s.index, questionId: q.id, prompt: q.prompt, input: String(input), result, answer, rank: null, road: null, ms: now() - questionStartedAt });
      s.status = 'gridlocked';
      endedOn = { prompt: q.prompt, input: String(input), answer, rank: null };
      return s.status;
    },
    /** A question lost without ending the run. */
    skip(input, { result, answer = null }) {
      this.fail(input, { result, answer });
      s.status = 'playing';
      endedOn = null;
      s.index += 1;
      questionStartedAt = now();
      if (s.index >= total) s.status = 'cleared';
      return s.status;
    },
    /** Leaves with what's been won. */
    bank() {
      if (s.status === 'playing') s.status = 'banked';
      return s.status;
    },
    timeout() {
      if (s.status !== 'playing') return s.status;
      s.status = 'outoffuel';
      endedOn = { prompt: current().prompt, input: null, answer: null, rank: null };
      return s.status;
    },
    timeLimit() { return timeLimit(Math.min(s.index, 9)); },
    summary() {
      const safe = s.answers.filter((a) => a.result === 'safe');
      const roads = safe.map((a) => a.road);
      return {
        mode: runMode,
        stars: roads.filter((r) => r === 'close').length,
        goldStars: roads.filter((r) => r === 'secret').length,
        roads,
        secrets: safe.filter((a) => a.road === 'secret').map((a) => `${a.questionId}:${a.answer}`),
        safeCount: s.safeCount,
        total,
        status: s.status,
        district: districtOf(s.safeCount),
        endedOn: endedOn ? { ...endedOn } : null,
        answers: copyState().answers,
      };
    },
    get ended() { return ENDED.has(s.status); },
  };
}
