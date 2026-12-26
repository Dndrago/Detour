// One run (daily or endless): a state machine over a question list. Pure, clock injected.
import { classifyAnswer } from './match.js';
import { districtFor, timeLimitFor, ENDLESS_DISTRICT } from './districts.js';

const ENDED = new Set(['gridlocked', 'outoffuel', 'escaped', 'cleared']);

/**
 * mode 'daily' (default): escaped after every question is answered safely.
 * mode 'endless': goes until gridlock or out of fuel; 'cleared' if the question list runs out.
 */
export function createRun({ questions, mode = 'daily', now = () => Date.now() } = {}) {
  if (!Array.isArray(questions) || questions.length === 0) throw new Error('createRun: questions must be a non-empty array');
  const total = questions.length;
  const runMode = mode === 'endless' ? 'endless' : 'daily';
  const districtOf = runMode === 'endless' ? ENDLESS_DISTRICT : districtFor;
  const s = { index: 0, safeCount: 0, status: 'ready', answers: [] };
  let questionStartedAt = null;
  let endedOn = null;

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
    submit(input) {
      if (s.status !== 'playing') return noop();
      const q = current();
      const { result, answer, rank, road } = classifyAnswer(input, q);
      const before = districtOf(s.safeCount);
      if (result === 'empty') return { result, answer, rank, road, status: s.status, districtChanged: false, district: before };

      const t = now();
      s.answers.push({ questionIndex: s.index, questionId: q.id, prompt: q.prompt, input: String(input), result, answer, rank, road, ms: t - questionStartedAt });

      if (result === 'banned') {
        s.status = 'gridlocked';
        endedOn = { prompt: q.prompt, input: String(input), answer, rank };
      } else if (result === 'safe') {
        s.safeCount += 1;
        s.index += 1;
        questionStartedAt = t;
        if (s.index >= total) s.status = runMode === 'endless' ? 'cleared' : 'escaped';
      }
      const district = districtOf(s.safeCount);
      return { result, answer, rank, road, status: s.status, districtChanged: district.id !== before.id, district };
    },
    timeout() {
      if (s.status !== 'playing') return s.status;
      s.status = 'outoffuel';
      endedOn = { prompt: current().prompt, input: null, answer: null, rank: null };
      return s.status;
    },
    timeLimit() { return timeLimitFor(Math.min(s.index, 9)); },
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
