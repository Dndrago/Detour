import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, DAYS, ENDLESS, LAUNCH_DATE } from '../js/data/questions.js';

// Local copy of the normalisation rule so this test does not depend on js/game.
function normalize(str) {
  let s = String(str).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  s = s.replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  s = s.replace(/^(the|a|an) /, '');
  return s.replace(/\s+/g, ' ').trim();
}

// Light plural stripping, used to catch entries that only differ by a plural.
function singular(s) {
  if (s.length > 4 && s.endsWith('es')) return s.slice(0, -2);
  if (s.length > 3 && s.endsWith('s') && !s.endsWith('ss')) return s.slice(0, -1);
  return s;
}

const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
const entries = (q) => [...q.top3, ...q.used, ...q.secret];

test('there are exactly 70 questions with unique ids', () => {
  assert.equal(QUESTIONS.length, 70);
  assert.equal(byId.size, 70, 'question ids must be unique');
});

test('ENDLESS has 40 unique valid ids, disjoint from DAYS', () => {
  assert.equal(ENDLESS.length, 40);
  assert.equal(new Set(ENDLESS).size, 40, 'ENDLESS ids must be unique');
  const daily = new Set(DAYS.flat());
  for (const id of ENDLESS) {
    assert.ok(byId.has(id), `unknown endless id ${id}`);
    assert.ok(!daily.has(id), `${id} is in both ENDLESS and DAYS`);
  }
  for (const q of QUESTIONS) {
    assert.ok(daily.has(q.id) !== ENDLESS.includes(q.id), `${q.id} must be in exactly one of DAYS or ENDLESS`);
  }
});

test('endless questions span difficulty 1-4', () => {
  const diffs = ENDLESS.map((id) => byId.get(id).difficulty);
  for (const d of diffs) assert.ok(d >= 1 && d <= 4, `endless difficulty ${d}`);
  for (const d of [1, 2, 3, 4]) assert.ok(diffs.includes(d), `no endless question of difficulty ${d}`);
});

test('every question has 1-2 secret entries', () => {
  for (const q of QUESTIONS) {
    assert.ok(Array.isArray(q.secret), `${q.id}: secret is an array`);
    assert.ok(q.secret.length >= 1 && q.secret.length <= 2, `${q.id}: needs 1-2 secrets, has ${q.secret.length}`);
  }
});

test('launch date is the agreed run #1 date', () => {
  assert.equal(LAUNCH_DATE, '2026-12-27');
});

test('every question has the contract shape', () => {
  const topics = new Set(['food', 'brands', 'places', 'everyday', 'entertainment', 'sport', 'nature', 'people']);
  for (const q of QUESTIONS) {
    assert.match(q.id, /^[a-z0-9-]+$/, q.id);
    assert.equal(typeof q.prompt, 'string', q.id);
    assert.ok(q.prompt.length > 5, q.id);
    assert.equal(q.prompt[0], q.prompt[0].toUpperCase(), `${q.id}: prompt starts with a capital`);
    assert.ok(!/[.!]$/.test(q.prompt), `${q.id}: no trailing full stop`);
    assert.ok(topics.has(q.topic), `${q.id}: topic ${q.topic}`);
    assert.ok(Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5, q.id);
    assert.equal(q.top3.length, 3, `${q.id}: top3 has exactly 3`);
    for (const e of entries(q)) {
      assert.equal(typeof e.answer, 'string', q.id);
      assert.ok(normalize(e.answer).length > 0, `${q.id}: empty answer`);
      assert.ok(Array.isArray(e.aliases), `${q.id}: ${e.answer} aliases`);
      for (const a of e.aliases) assert.ok(normalize(a).length > 0, `${q.id}: empty alias on ${e.answer}`);
    }
  }
});

test('no normalised name or alias appears twice within a question', () => {
  for (const q of QUESTIONS) {
    const seen = new Map();
    for (const e of entries(q)) {
      for (const term of [e.answer, ...e.aliases]) {
        const n = normalize(term);
        assert.ok(!seen.has(n), `${q.id}: "${term}" duplicates "${seen.get(n)}"`);
        seen.set(n, term);
      }
    }
  }
});

test('different entries never collide after plural stripping', () => {
  for (const q of QUESTIONS) {
    const owner = new Map();
    entries(q).forEach((e, i) => {
      for (const term of [e.answer, ...e.aliases]) {
        const s = singular(normalize(term));
        if (owner.has(s)) {
          assert.equal(owner.get(s).i, i, `${q.id}: "${term}" collides with "${owner.get(s).term}"`);
        } else {
          owner.set(s, { i, term });
        }
      }
    });
  }
});

test('used list size matches difficulty', () => {
  for (const q of QUESTIONS) {
    const n = q.used.length;
    if (q.difficulty === 5) {
      assert.ok(n >= 6 && n <= 12, `${q.id}: brutal questions need 6-12 used answers, has ${n}`);
    } else {
      assert.ok(n >= 20 && n <= 40, `${q.id}: normal questions need 20-40 used answers, has ${n}`);
    }
  }
});

test('DAYS has 3 days of 10 valid ids, each daily question used exactly once', () => {
  assert.equal(DAYS.length, 3);
  const count = new Map();
  for (const day of DAYS) {
    assert.equal(day.length, 10);
    for (const id of day) {
      assert.ok(byId.has(id), `unknown id ${id}`);
      count.set(id, (count.get(id) || 0) + 1);
    }
  }
  for (const q of QUESTIONS) {
    if (ENDLESS.includes(q.id)) continue;
    assert.equal(count.get(q.id), 1, `${q.id} must appear exactly once`);
  }
  assert.equal(count.size, 30);
});

test('difficulty escalates within each day', () => {
  DAYS.forEach((day, d) => {
    const diffs = day.map((id) => byId.get(id).difficulty);
    for (let i = 1; i < diffs.length; i++) {
      assert.ok(diffs[i] >= diffs[i - 1], `day ${d + 1}: difficulty drops at question ${i + 1}`);
    }
    diffs.slice(0, 4).forEach((x, i) => assert.ok(x <= 2, `day ${d + 1} q${i + 1} should be easy`));
    diffs.slice(4, 8).forEach((x, i) => assert.ok(x >= 3 && x <= 4, `day ${d + 1} q${i + 5} should be medium`));
    diffs.slice(8).forEach((x, i) => assert.equal(x, 5, `day ${d + 1} q${i + 9} should be brutal`));
  });
});

test('each day mixes at least four topics', () => {
  DAYS.forEach((day, d) => {
    const topics = new Set(day.map((id) => byId.get(id).topic));
    assert.ok(topics.size >= 4, `day ${d + 1} has only ${topics.size} topics`);
  });
});
