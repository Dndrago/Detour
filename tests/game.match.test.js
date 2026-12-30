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
    assert.deepEqual(c(s), { result: 'empty', answer: null, rank: null, road: null });
  }
});

test('exact top-three answer is banned with its rank', () => {
  assert.deepEqual(c('Pepperoni'), { result: 'banned', answer: 'Pepperoni', rank: 1, road: null });
  assert.deepEqual(c('mushroom'), { result: 'banned', answer: 'Mushroom', rank: 3, road: null });
});

test('top-three alias is banned', () => {
  assert.deepEqual(c('Mozzarella'), { result: 'banned', answer: 'Cheese', rank: 2, road: null });
});

test('plural of a top-three answer is banned', () => {
  assert.deepEqual(c('Mushrooms'), { result: 'banned', answer: 'Mushroom', rank: 3, road: null });
});

test('exact used answer is safe with null rank', () => {
  assert.deepEqual(c('ham'), { result: 'safe', answer: 'Ham', rank: null, road: 'close' });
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
  assert.deepEqual(c('Sardines'), { result: 'deadend', answer: null, rank: null, road: null });
});

test('fuzzy: 1 typo for 4-8 chars', () => {
  assert.deepEqual(c('chese'), { result: 'banned', answer: 'Cheese', rank: 2, road: null });
  assert.equal(c('tomatto').answer, 'Tomato');
  assert.equal(c('toamto').answer, 'Tomato'); // adjacent transposition counts as one
  assert.equal(c('tomtt').result, 'deadend'); // two typos on 6 chars
});

test('fuzzy: 2 typos for 9+ chars', () => {
  assert.deepEqual(c('peperoini'), { result: 'banned', answer: 'Pepperoni', rank: 1, road: null });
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
  assert.deepEqual(classifyAnswer('bkke', q), { result: 'safe', answer: 'Bike', rank: null, road: 'close' });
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
  assert.deepEqual(classifyAnswer('bkke', q), { result: 'banned', answer: 'Bake', rank: 1, road: null });
});

// --- Road kinds (Update 2) ---

const road = (input, q = Q) => classifyAnswer(input, q).road;

test('road: first three used answers are close calls', () => {
  assert.deepEqual(['pineapple', 'ham', 'hot dog'].map((s) => road(s)), ['close', 'close', 'close']);
});

test('road: middle of used is a side street', () => {
  assert.deepEqual(['tomato', 'jalapeno', 'anchovies'].map((s) => road(s)), ['side', 'side', 'side']);
});

test('road: last third of used (6+ entries) is a back alley', () => {
  // 8 entries: floor(8/3) = 2 alleys
  assert.deepEqual(['barbecue chicken', 'cheesecake'].map((s) => road(s)), ['alley', 'alley']);
});

test('road: exactly 6 used entries gives 3 close, 1 side, 2 alley', () => {
  const q = { top3: [{ answer: 'zzz1' }], used: ['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echoes', 'Foxtrot'].map((answer) => ({ answer })) };
  assert.deepEqual(['alpha', 'bravo', 'charlie', 'delta', 'echoes', 'foxtrot'].map((s) => road(s, q)),
    ['close', 'close', 'close', 'side', 'alley', 'alley']);
});

test('road: short used lists (under 6) have no alley and only two close calls', () => {
  const q = { top3: [{ answer: 'zzz1' }], used: ['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echoes'].map((answer) => ({ answer })) };
  assert.deepEqual(['alpha', 'bravo', 'charlie', 'delta', 'echoes'].map((s) => road(s, q)),
    ['close', 'close', 'side', 'side', 'side']);
  const tiny = { top3: [{ answer: 'zzz1' }], used: [{ answer: 'Alpha' }] };
  assert.equal(road('alpha', tiny), 'close');
});

test('road: fuzzy safe matches carry their road', () => {
  assert.equal(road('cheesecak'), 'alley');
  assert.equal(road('pinappel'), 'close');
});

test('road is null for banned, dead end and empty', () => {
  assert.equal(road('pepperoni'), null);
  assert.equal(road('sardines'), null);
  assert.equal(road(''), null);
});

const QS = {
  ...Q,
  secret: [{ answer: 'Haggis', aliases: ['scottish haggis'] }, { answer: 'Chese curds', aliases: [] }],
};

test('secret answer is safe on the secret road', () => {
  assert.deepEqual(classifyAnswer('Haggis', QS), { result: 'safe', answer: 'Haggis', rank: null, road: 'secret' });
  assert.equal(classifyAnswer('scottish haggis', QS).road, 'secret');
});

test('secret answers match fuzzily like any other', () => {
  assert.deepEqual(classifyAnswer('hagis', QS), { result: 'safe', answer: 'Haggis', rank: null, road: 'secret' });
});

test('exact secret beats a fuzzy match on the other lists', () => {
  const q = {
    top3: [{ answer: 'Cats' }, { answer: 'x1' }, { answer: 'x2' }],
    used: [{ answer: 'Bats' }],
    secret: [{ answer: 'Cars' }],
  };
  assert.equal(classifyAnswer('cars', q).road, 'secret');
  assert.equal(classifyAnswer('cars', q).answer, 'Cars');
});

test('exact match in top3 or used beats a fuzzy secret', () => {
  const q = {
    top3: [{ answer: 'Cats' }, { answer: 'x1' }, { answer: 'x2' }],
    used: [{ answer: 'Bats' }],
    secret: [{ answer: 'Cast' }, { answer: 'Bat' }],
  };
  assert.equal(classifyAnswer('cats', q).result, 'banned');
  assert.equal(classifyAnswer('bats', q).road, 'close');
});

test('fuzzy: nearest wins even when the nearer one is secret', () => {
  const q = { top3: [{ answer: 'Planets' }], used: [{ answer: 'Plankton' }], secret: [{ answer: 'Plantain' }] };
  // "plantan" is 1 from Plantain, 2+ from the others
  assert.equal(classifyAnswer('plantan', q).road, 'secret');
});

test('questions without a secret list still work', () => {
  const q = { top3: [{ answer: 'Red' }], used: [{ answer: 'Purple' }] };
  assert.equal(classifyAnswer('haggis', q).result, 'deadend');
  assert.equal(classifyAnswer('purple', q).road, 'close');
});
