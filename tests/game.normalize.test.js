import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalize, singular } from '../js/game/normalize.js';

test('normalize lower-cases, trims and collapses spaces', () => {
  assert.equal(normalize('  Hot    DOG  '), 'hot dog');
});

test('normalize strips accents', () => {
  assert.equal(normalize('Jalapeño Crème'), 'jalapeno creme');
});

test('normalize removes apostrophes without splitting words', () => {
  assert.equal(normalize("McDonald's"), 'mcdonalds');
  assert.equal(normalize('McDonald’s'), 'mcdonalds');
});

test('normalize turns other punctuation into spaces', () => {
  assert.equal(normalize('coca-cola!!'), 'coca cola');
  assert.equal(normalize('Rock & Roll'), 'rock and roll');
});

test('normalize drops a leading article', () => {
  assert.equal(normalize('The Beatles'), 'beatles');
  assert.equal(normalize('an apple'), 'apple');
  assert.equal(normalize('a  banana'), 'banana');
});

test('normalize keeps an article that is the whole answer or mid-phrase', () => {
  assert.equal(normalize('The'), 'the');
  assert.equal(normalize('Gone with the wind'), 'gone with the wind');
});

test('normalize tolerates non-strings', () => {
  assert.equal(normalize(undefined), '');
  assert.equal(normalize(null), '');
  assert.equal(normalize(42), '42');
});

test('singular strips simple plurals per word', () => {
  assert.equal(singular('mushrooms'), 'mushroom');
  assert.equal(singular('cherries'), 'cherry');
  assert.equal(singular('boxes'), 'box');
  assert.equal(singular('peaches'), 'peach');
  assert.equal(singular('hot dogs'), 'hot dog');
});

test('singular leaves words that are not plurals alone', () => {
  assert.equal(singular('glass'), 'glass');
  assert.equal(singular('bus'), 'bus');
  assert.equal(singular('paris'), 'paris');
  assert.equal(singular('pie'), 'pie');
});
