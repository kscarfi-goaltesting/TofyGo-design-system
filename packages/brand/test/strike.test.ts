// Görüntünün vurduğu an: eğriden hesaplanır, token'larla ve kılavuzla aynıdır; sesi uymayan marka derlenmez.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { timing } from '../../core/src/logic/timing.ts';
import { checkBrand } from '../build/check.ts';
import { brandIds, readBrand, root } from '../build/read.ts';
import { settleTouchOf, strikesOf, touchOf } from '../build/strike.ts';

test('sekerek oturan eğri erken, düz duran eğri geç değer', () => {
  const [springy, calm, straight] = [touchOf([0.2, 1.4, 0.4, 1]), touchOf([0.2, 0, 0, 1]), touchOf([0, 0, 1, 1])];
  assert.ok(springy < 0.35 && calm > 0.8 && straight > 0.99, [springy, calm, straight].join(', '));
});

test('vuruş yerleri token süreleriyle aynıdır', () => {
  const strikes = strikesOf(1);
  assert.deepEqual(strikes['correct'], [timing.answerColor]);
  assert.deepEqual(strikes['task-done'], [timing.beatTask]);
  assert.deepEqual(strikes['city-done'], [timing.beatCity, timing.beatCityRise, timing.beatCityLand]);
  assert.equal(strikes['object-found']![0], timing.place);
  assert.deepEqual(strikes['switch-on'], [timing.toggle]);
  assert.deepEqual(strikes['app-open'], [timing.launchPress, timing.launchWord, timing.launchEnd]);
});

test('yeni marka kılavuzu aynı yerleri yazar', () => {
  const guide = readFileSync(join(root, 'kitap/baslangic/yeni-marka.md'), 'utf8');
  const strikes = strikesOf(1);
  for (const name of ['correct', 'ink', 'skill-reading', 'task-done', 'city-done', 'app-open'] as const) {
    const [last, ...before] = [...strikes[name]!].reverse();
    const text = before.length ? `${before.reverse().join(', ')} ve ${last} ms` : `${last} ms`;
    assert.ok(guide.includes(`| ${text} |`), `${name}: ${text}`);
  }
});

test('sesi görüntüye uymayan marka derlenmez, beklenen milisaniye söylenir', () => {
  const id = brandIds().find((name) => readBrand(name).sounds?.['ink']?.beats)!;
  const brand = readBrand(id);
  assert.ok(settleTouchOf(brand) < 1);
  const sounds = { ...brand.sounds, ink: { ...brand.sounds!['ink']!, beats: [0, 120] } };
  assert.match(checkBrand(id, { ...brand, sounds }).map(({ message }) => message).join('\n'), /görüntü 168 ms'de vuruyor, sesin vuruşları 0, 120 ms/);
});
