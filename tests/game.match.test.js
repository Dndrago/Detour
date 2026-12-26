import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classifyAnswer } from '../js/game/match.js';

const Q = {
  id: 'pizza-topping',
  prompt: 'Name a pizza topping',
  top3: [
    { answer: 'Pepperoni', aliases: ['peperoni'] },
    { answer: 'Cheese', aliases: ['mozzarella', 'extra cheese'] },
    { answer: 'Mushroom', aliases: [] },
  ],
  used: [
    { answer: 'Pineapple', aliases: ['ananas'] },
    { answer: 'Ham', aliases: [] },
    { answer: 'Hot dog', aliases: [] },
    { answer: 'Tomato', aliases: [] },
    { answer: 'Jalapeño', aliases: [] },
    { answer: 'Anchovies', aliases: [] },
    { answer: 'Barbecue chicken', aliases: ['bbq chicken'] },
    { answer: 'Cheesecake', aliases: [] },
  ],
};

const c = (input, q = Q) => classifyAnswer(input, q);

test('empty and whitespace input is empty', () => {
  for (const s of ['', '   ', '\t\n', '!!!', undefined, null]) {
    assert.deepEqual(c(s), { result: 'empty', answer: null, rank: null });
  }
});

test('exact top-three answer is banned with its rank', () => {
  assert.deepEqual(c('Pepperoni'), { result: 'banned', answer: 'Pepperoni', rank: 1 });
  assert.deepEqual(c('mushroom'), { result: 'banned', answer: 'Mushroom', rank: 3 });
});

test('top-three alias is banned', () => {
  assert.deepEqual(c('Mozzarella'), { result: 'banned', answer: 'Cheese', rank: 2 });
});

test('plural of a top-three answer is banned', () => {
  assert.deepEqual(c('Mushrooms'), { result: 'banned', answer: 'Mushroom', rank: 3 });
});

test('exact used answer is safe with null rank', () => {
  assert.deepEqual(c('ham'), { result: 'safe', answer: 'Ham', rank: null });
});

test('used alias and accents match', () => {
  assert.equal(c('ANANAS').answer, 'Pineapple');
  assert.equal(c('jalapeno').answer, 'Jalapeño');
  assert.equal(c('BBQ chicken').result, 'safe');
});

test('plural forms match singular answers and vice versa', () => {
  assert.equal(c('tomatoes').answer, 'Tomato');
  assert.equal(c('hot dogs').answer, 'Hot dog');
  assert.equal(c('anchovy').answer, 'Anchovies');
  assert.equal(c('pineapples').answer, 'Pineapple');
});

test('multi-word answers match with spaces removed', () => {
  assert.equal(c('hotdog').answer, 'Hot dog');
  assert.equal(c('hotdogs').answer, 'Hot dog');
  assert.equal(c('barbecuechicken').answer, 'Barbecue chicken');
});

test('unknown answer is a dead end', () => {
  assert.deepEqual(c('Sardines'), { result: 'deadend', answer: null, rank: null });
});

test('fuzzy: 1 typo for 4-8 chars', () => {
  assert.deepEqual(c('chese'), { result: 'banned', answer: 'Cheese', rank: 2 });
  assert.equal(c('tomatto').answer, 'Tomato');
  assert.equal(c('toamto').answer, 'Tomato'); // adjacent transposition counts as one
  assert.equal(c('tomtt').result, 'deadend'); // two typos on 6 chars
});

test('fuzzy: 2 typos for 9+ chars', () => {
  assert.deepEqual(c('peperoini'), { result: 'banned', answer: 'Pepperoni', rank: 1 });
  assert.equal(c('pinappel').answer, 'Pineapple');
  assert.equal(c('pnapple').answer, 'Pineapple');
  assert.equal(c('pinaple').answer, 'Pineapple');
  assert.equal(c('pnaple').result, 'deadend'); // three typos
});

test('fuzzy: no typos under 4 chars', () => {
  assert.equal(c('hap').result, 'deadend');
  assert.equal(c('jam').result, 'deadend');
});

test('very short inputs never fuzzily match long answers', () => {
  assert.equal(c('pe').result, 'deadend');
  assert.equal(c('pep').result, 'deadend');
  assert.equal(c('chee').result, 'deadend');
});

test('fuzzy: nearest answer wins', () => {
  // "cheesecak" is 1 from Cheesecake (safe) and 3+ from Cheese
  assert.equal(c('cheesecak').answer, 'Cheesecake');
  // "cheeses" is exact plural of Cheese
  assert.equal(c('cheeses').result, 'banned');
});

test('fuzzy: ties prefer safe', () => {
  const q = {
    top3: [{ answer: 'Bake', aliases: [] }, { answer: 'x1', aliases: [] }, { answer: 'x2', aliases: [] }],
    used: [{ answer: 'Bike', aliases: [] }],
  };
  // "bkke" is one substitution from both Bake and Bike
  assert.deepEqual(classifyAnswer('bkke', q), { result: 'safe', answer: 'Bike', rank: null });
});

test('exact match beats a fuzzy match on the other list', () => {
  const q = {
    top3: [{ answer: 'Cats', aliases: [] }, { answer: 'x1', aliases: [] }, { answer: 'x2', aliases: [] }],
    used: [{ answer: 'Cars', aliases: [] }],
  };
  assert.equal(classifyAnswer('cars', q).result, 'safe');
  assert.equal(classifyAnswer('cat', q).result, 'banned');
});

test('question with missing aliases still works', () => {
  const q = { top3: [{ answer: 'Red' }], used: [{ answer: 'Purple' }] };
  assert.equal(classifyAnswer('red', q).result, 'banned');
  assert.equal(classifyAnswer('purpel', q).answer, 'Purple');
});

test('very long input is a dead end, not a crash', () => {
  assert.equal(c('x'.repeat(5000)).result, 'deadend');
});

test('fuzzy: ties within the top three go to the higher rank', () => {
  const q = {
    top3: [{ answer: 'Bake', aliases: [] }, { answer: 'Bike', aliases: [] }, { answer: 'x2', aliases: [] }],
    used: [{ answer: 'Purple', aliases: [] }],
  };
  assert.deepEqual(classifyAnswer('bkke', q), { result: 'banned', answer: 'Bake', rank: 1 });
});
