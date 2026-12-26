// One daily run: a state machine over the day's questions. Pure, clock injected.
import { classifyAnswer } from './match.js';
import { districtFor, timeLimitFor } from './districts.js';

const ENDED = new Set(['gridlocked', 'outoffuel', 'escaped']);

export function createRun({ questions, now = () => Date.now() } = {}) {
  if (!Array.isArray(questions) || questions.length === 0) throw new Error('createRun: questions must be a non-empty array');
  const total = questions.length;
  const s = { index: 0, safeCount: 0, status: 'ready', answers: [] };
  let questionStartedAt = null;
  let endedOn = null;

  const copyState = () => ({ ...s, answers: s.answers.map((a) => ({ ...a })) });
  const current = () => (s.index < total ? questions[s.index] : null);
  const noop = () => ({ result: null, answer: null, rank: null, status: s.status, districtChanged: false, district: districtFor(s.safeCount) });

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
      const { result, answer, rank } = classifyAnswer(input, q);
      const before = districtFor(s.safeCount);
      if (result === 'empty') return { result, answer, rank, status: s.status, districtChanged: false, district: before };

      const t = now();
      s.answers.push({ questionIndex: s.index, questionId: q.id, prompt: q.prompt, input: String(input), result, answer, rank, ms: t - questionStartedAt });

      if (result === 'banned') {
        s.status = 'gridlocked';
        endedOn = { prompt: q.prompt, input: String(input), answer, rank };
      } else if (result === 'safe') {
        s.safeCount += 1;
        s.index += 1;
        questionStartedAt = t;
        if (s.index >= total) s.status = 'escaped';
      }
      const district = districtFor(s.safeCount);
      return { result, answer, rank, status: s.status, districtChanged: district.id !== before.id, district };
    },
    timeout() {
      if (s.status !== 'playing') return s.status;
      s.status = 'outoffuel';
      endedOn = { prompt: current().prompt, input: null, answer: null, rank: null };
      return s.status;
    },
    timeLimit() { return timeLimitFor(s.index); },
    summary() {
      return {
        safeCount: s.safeCount,
        total,
        status: s.status,
        district: districtFor(s.safeCount),
        endedOn: endedOn ? { ...endedOn } : null,
        answers: copyState().answers,
      };
    },
    get ended() { return ENDED.has(s.status); },
  };
}
