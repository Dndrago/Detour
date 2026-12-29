import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeDb } from './helpers/d1.js';
import { startRun, askQuestion, answer } from '../server/runs.js';
import { propose, tidyLearned, learnedFor, withLearned, decide, cleanWord } from '../server/learned.js';
import { questionsFor, dailyIds } from '../server/content.js';
import { matchAnswer } from '../js/game/match.js';

console.log = () => {};
const DAY = 24 * 60 * 60 * 1000;
const T0 = Date.UTC(2027, 0, 22, 12);
const DATE = '2027-01-22';
const ONE = 'a'.repeat(32);
const TWO = 'b'.repeat(32);
const [PIZZA] = questionsFor(['pizza-topping']);
const envFor = (db, limit = '200') => ({ DB: db, AI_DAILY_LIMIT: limit });
const rows = (db) => db.sql.prepare('SELECT word, status, answer FROM learned_answers ORDER BY word').all().map((r) => ({ ...r }));
/** A stand-in for the AI: says what it's told to and remembers what it was asked. */
function stub(opinion) {
  const asked = [];
  const judge = async (q, typed) => { asked.push(typed); const o = typeof opinion === 'function' ? opinion(typed, q) : opinion; if (o instanceof Error) throw o; return o; };
  return { judge, asked };
}
const word = (typed) => cleanWord(typed);

test('a crash teaches the game: the next driver gets through, the one who crashed does not', async () => {
  const db = makeDb();
  const [q] = questionsFor(dailyIds(25));
  const ai = stub((typed) => ({ verdict: 'new', answer: typed }));
  const begin = async (dev, now) => { const { run } = await startRun(db, dev, { date: DATE, mode: 'daily' }, now); await askQuestion(db, dev, run.id, now); return run.id; };
  const first = await begin(ONE, T0);
  const heard = [];
  const say = (dev, id, input, now, more) => answer(db, dev, id, { input, index: 0, ...more }, now, { onNew: (w) => heard.push(w) });

  assert.equal((await say(ONE, first, 'Zanzibar quokka', T0 + 1000)).result, 'deadend');
  assert.deepEqual(heard, [{ questionId: q.id, input: 'Zanzibar quokka' }]);
  await propose(envFor(db), ai.judge, heard[0], T0 + 1000);
  assert.equal((await say(ONE, first, 'zanzibar quokka', T0 + 5000)).result, 'deadend', 'not on the same question');

  const second = await begin(TWO, T0 + 60_000);
  const res = await say(TWO, second, 'zanzibar quokkas', T0 + 61_000);
  assert.equal(res.result, 'safe');
  assert.equal(res.road, 'alley');
  assert.equal(res.answer, 'Zanzibar quokka');
  assert.equal(res.run.stars + res.run.goldStars, 0);
});

test('"No" to "Did you mean" costs nothing and still puts the word forward', async () => {
  const db = makeDb();
  const [q] = questionsFor(dailyIds(25));
  const { run } = await startRun(db, ONE, { date: DATE, mode: 'daily' }, T0);
  await askQuestion(db, ONE, run.id, T0);
  const long = [...q.used, ...q.top3].map((e) => e.answer).find((w) => /^[A-Za-z]{7,}$/.test(w));
  const typo = long.slice(0, 3) + long[4] + long[3] + long.slice(5);
  const heard = [];
  const res = await answer(db, ONE, run.id, { input: typo, index: 0, none: true }, T0 + 500, { onNew: (w) => heard.push(w) });
  assert.deepEqual(res, { result: 'noted' });
  assert.equal(heard.length, 1);
  assert.equal(JSON.parse(db.sql.prepare('SELECT state FROM runs').get().state).answers.length, 0);
  await answer(db, ONE, run.id, { input: q.used[0].answer, index: 0, none: true }, T0 + 600, { onNew: (w) => heard.push(w) });
  assert.equal(heard.length, 1, 'only for words that really were unclear');
});

test('each word is paid for once, whatever the verdict', async () => {
  const db = makeDb();
  const ai = stub((typed) => (typed === 'Beefsteak tomato' ? { verdict: 'new', answer: 'Beefsteak tomato' } : { verdict: 'no', answer: '' }));
  for (let i = 0; i < 3; i++) {
    await propose(envFor(db), ai.judge, { questionId: PIZZA.id, input: 'chairs' }, T0 + i * DAY / 4);
    await propose(envFor(db), ai.judge, { questionId: PIZZA.id, input: 'Beefsteak tomato' }, T0 + i * DAY / 4);
  }
  assert.equal(ai.asked.length, 2);
  assert.deepEqual(rows(db).map((r) => r.status), ['new', 'no']);
  await Promise.all([1, 2].map(() => propose(envFor(db), ai.judge, { questionId: PIZZA.id, input: 'stools' }, T0)));
  assert.equal(ai.asked.length, 3, 'two crashes at once ask once');
});

test('rude, empty and endless words never reach the AI', async () => {
  const db = makeDb();
  const ai = stub({ verdict: 'new', answer: 'x' });
  for (const input of ['shit', 'sh1t pizza', '!!!', 'a', '🍕🍕', 'x'.repeat(41)]) await propose(envFor(db), ai.judge, { questionId: PIZZA.id, input }, T0);
  assert.equal(ai.asked.length, 0);
  assert.equal(rows(db).length, 0);
});

test('the AI cannot open a top-three answer, swap the word or put something rude on a sign', () => {
  const d = (typed, opinion) => decide(PIZZA, word(typed), opinion);
  assert.equal(d('fromage', { verdict: 'new', answer: 'Mozzarella' }).answer, 'Fromage', 'a different word is ignored');
  assert.equal(d('mozarela', { verdict: 'new', answer: 'Mozzarella' }).status, 'no');
  assert.equal(d('pepperony', { verdict: 'new', answer: 'Pepperony' }).status, 'no', 'bad spelling is no way round the ban');
  assert.equal(d('fromage', { verdict: 'same', answer: 'Cheese' }).status, 'no');
  assert.equal(d('fromage', { verdict: 'same', answer: 'Not on the list at all' }).status, 'no');
  assert.deepEqual(d('jambon', { verdict: 'same', answer: 'Ham' }), { status: 'same', answer: 'Ham' });
  assert.equal(d('nonsense', { verdict: 'yes please' }).status, 'no');
  assert.equal(d('nonsense', null).status, 'no');
  assert.equal(d('shirt', { verdict: 'new', answer: 'Shit' }).status, 'no');
  assert.deepEqual(d('kangeroo', { verdict: 'new', answer: 'Kangaroo' }), { status: 'new', answer: 'Kangaroo' });
});

test('added answers never change how the written ones are read', () => {
  const q = withLearned(PIZZA, [
    { word: 'kangeroo', status: 'new', answer: 'Kangaroo' }, { word: 'kangaroo', status: 'new', answer: 'Kangaroo' },
    { word: 'jambon', status: 'same', answer: 'Ham' }, { word: 'roo', status: 'same', answer: 'Kangaroo' },
  ]);
  assert.equal(q.found.length, 1);
  assert.equal(matchAnswer('jambon', q).answer, 'Ham');
  assert.equal(matchAnswer('roo', q).answer, 'Kangaroo');
  assert.equal(matchAnswer('kangeroo', q).answer, 'Kangaroo');
  for (const e of [...PIZZA.top3, ...PIZZA.used, ...PIZZA.secret]) for (const name of [e.answer, ...e.aliases]) {
    assert.deepEqual(matchAnswer(name, q), matchAnswer(name, PIZZA), name);
  }
});

test('the daily limit is a lid, and leftovers are checked when there is room', async () => {
  const db = makeDb();
  const ai = stub((typed) => ({ verdict: 'new', answer: typed }));
  const env = envFor(db, '2');
  for (const input of ['kangaroo', 'crocodile', 'ostrich']) await propose(env, ai.judge, { questionId: PIZZA.id, input }, T0);
  assert.equal(ai.asked.length, 2);
  await tidyLearned(env, ai.judge, T0 + 1000);
  assert.equal(ai.asked.length, 2);
  await tidyLearned(env, ai.judge, T0 + DAY + 1000);
  assert.equal(ai.asked.length, 3);
  await propose(envFor(db, 'lots'), ai.judge, { questionId: PIZZA.id, input: 'emu' }, T0);
  assert.equal(ai.asked.length, 3, 'a broken limit means none');
});

test('a failed check leaves the word waiting for another go', async () => {
  const db = makeDb();
  let down = true;
  const ai = stub((typed) => (down ? new Error('down') : { verdict: 'new', answer: typed }));
  const say = (now) => propose(envFor(db), ai.judge, { questionId: PIZZA.id, input: 'kangaroo' }, now);
  await say(T0);
  assert.equal(rows(db)[0].status, 'waiting');
  down = false;
  await say(T0 + 60_000);
  assert.equal(ai.asked.length, 1, 'not straight away');
  await say(T0 + 11 * 60_000);
  assert.equal(rows(db)[0].status, 'new');
});

test('unused words are forgotten after 30 days, added answers stay', async () => {
  const db = makeDb();
  const ai = stub((typed) => ({ verdict: typed === 'kangaroo' ? 'new' : 'no', answer: 'Kangaroo' }));
  for (const input of ['kangaroo', 'chairs']) await propose(envFor(db), ai.judge, { questionId: PIZZA.id, input }, T0);
  await tidyLearned(envFor(db), null, T0 + 29 * DAY);
  assert.equal(rows(db).length, 2);
  await tidyLearned(envFor(db), null, T0 + 31 * DAY);
  assert.deepEqual(rows(db).map((r) => r.word), ['kangaroo']);
  assert.equal((await learnedFor(db, PIZZA, T0 + 31 * DAY)).found.length, 1);
});
