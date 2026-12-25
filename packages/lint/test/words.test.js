import assert from 'node:assert/strict';
import test from 'node:test';
import { language } from '../src/brand.js';
import { brandSpelling, checkCopy } from '../src/words.js';

const rules = (/** @type {string} */ text, /** @type {import('../src/words.js').Audience} */ audience = 'child') => checkCopy(text, { audience }).map(({ rule }) => rule);

test('çocuğa denmeyen söz yalnızca çocukta aranır', () => {
  for (const text of ['That is wrong.', 'You lost a stamp.', 'Hurry up!', 'Last chance', 'We miss you', 'You are a genius', 'Perfect!', 'Incorrect', 'Oops', 'Yanlış cevap']) assert.deepEqual(rules(text), ['word'], text);
  assert.deepEqual(rules('The lesson ended because of a connection error.', 'parent'), []);
  assert.deepEqual(rules('Not yet. Listen once more.'), []);
  // Kelimenin içi sayılmaz: "closet" içinde "lose" yoktur.
  assert.deepEqual(rules('The closet is open.'), []);
});

test('uzun çizgi, ünlem, emoji ve "Are you sure" her kitlede aranır', () => {
  /** @type {[string, string][]} */
  const texts = [['Reading — two tasks', 'dash'], ['Done! Next!', 'exclamation'], ['Done 🎉', 'emoji'], ['Are you sure?', 'sure']];
  for (const audience of /** @type {const} */ (['child', 'parent', 'teacher'])) for (const [text, rule] of texts) assert.deepEqual(rules(text, audience), [rule], text);
  assert.deepEqual(rules(`${language.name}! © 2026`), []);
});

test('cümle uzunluğu kitleye göre değişir', () => {
  const words = (/** @type {number} */ count) => `${Array(count).fill('word').join(' ')}.`;
  for (const [audience, limit] of /** @type {const} */ ([['child', 8], ['parent', 18], ['teacher', 22]])) {
    assert.deepEqual(rules(words(limit), audience), []);
    assert.deepEqual(rules(words(limit + 1), audience), ['length']);
  }
  // Sınır cümle başınadır, metnin tamamına değil.
  assert.deepEqual(rules('Listen to the word first. Then choose the picture.'), []);
});

test('adın yanlış yazılışı marka söylemişse aranır', () => {
  assert.equal(brandSpelling === null, language.spelling === undefined);
  assert.ok(!brandSpelling?.test(language.name));
  // Tamamı büyük harf hiçbir markada adın yazılışı değildir.
  if (brandSpelling && language.name !== language.name.toUpperCase()) assert.deepEqual(rules(`${language.name.toUpperCase()} report`, 'parent'), ['name']);
});
