// Marka klasöründeki çizim, simge, font ve sesler kitten çıktıkları gibi mi duruyor? Listesi: sources.json
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { brand, drawings, kitCommit, kitRepo, kitRepository, withoutKit } from '../../art/kit.ts';
import { byteLimits } from '../../art/limits.ts';
import { readSources, sha256 } from '../../art/sources.ts';

const { repository, commit, files } = readSources();
const filesIn = (folder: string): string[] =>
  readdirSync(brand.path(folder), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(brand.dir, join(entry.parentPath, entry.name)));

test('adlar sözleşmedeki gibi', () => {
  const { cities, firstCities, scenes, words, teachingSeries } = brand.pictures;
  assert.deepEqual(Object.keys(cities), ['cairo', 'istanbul', 'lisbon', 'london', 'new-york', 'rio', 'seoul', 'tokyo']);
  assert.deepEqual(firstCities, ['istanbul', 'london', 'new-york', 'tokyo']);
  assert.deepEqual(Object.keys(scenes), [...Object.keys(cities), 'night-train', 'world-map']);
  assert.equal(Object.keys(words).length, 24);
  assert.deepEqual(Object.keys(words), Object.keys(words).sort());
  assert.deepEqual(teachingSeries, { 'lake-van': ['lake-van-1', 'lake-van-2', 'lake-van-3', 'lake-van-4'] });
});

test('liste klasördeki dosyalarla aynı, hiçbiri elle değişmemiş', () => {
  assert.equal(repository, kitRepository);
  assert.ok(commit.startsWith(kitCommit));
  // JSON dosyaları elle yazılır, fonts.css üç fontun ortak dosyasıdır; tek bir kaynakları yoktur.
  const found = ['app-icon', 'character/pose', 'fonts', 'logo', 'music', 'pictures', 'sounds'].flatMap(filesIn).filter((file) => !/\.(?:json|css)$/.test(file));
  assert.deepEqual([...found, 'emblem/emblem.svg'].sort(), files.map(({ file }) => file).sort());
  for (const entry of files) {
    const bytes = readFileSync(brand.path(entry.file));
    assert.equal(sha256(bytes), entry.sha256, `${entry.file} elle değişmiş; çalıştır: pnpm --filter @brand/tofygo-tools generate:art`);
    assert.equal(bytes.length, entry.bytes, entry.file);
  }
});

test('kaynak dosyalar marka kitinde değişmemiş', { skip: withoutKit }, () => {
  for (const { source, sourceSha256 } of files) assert.equal(sha256(readFileSync(join(kitRepo, source))), sourceSha256, `${source} kitte değişmiş.`);
});

test('ağırlık bütçesi', () => {
  for (const { family, path } of drawings) {
    const { size } = statSync(brand.path(`${path}.svg`));
    assert.ok(size <= byteLimits[family], `${path}: ${size} bayt, en çok ${byteLimits[family]}`);
  }
});
