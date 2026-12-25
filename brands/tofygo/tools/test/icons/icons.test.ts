// TofyGo'nun kendi ikonları: marka kitindeki 19 çizim, iki mor ve pati diye aranan ikonlar. Ortak kurallar packages/icons/test içindedir.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { readBrand } from '../../../../../packages/brand/build/read.ts';
import { outputOf } from '../../../../../packages/brand/build/write.ts';

const brand = readBrand('tofygo');
const dir = outputOf(brand.id, 'icons');
const { iconMeta } = (await import(pathToFileURL(join(dir, 'meta.js')).href)) as typeof import('../../../../../packages/icons/generated/meta.js');

test('marka kitindeki 19 çizimin hepsi pakettedir; kitteki adı ve özeti yazılıdır', () => {
  const { icons } = JSON.parse(readFileSync(brand.path('icons/icons.json'), 'utf8')) as { icons: Record<string, { file?: string; sha256?: string }> };
  const drawn = readdirSync(brand.path('icons')).filter((file) => file.endsWith('.svg')).map((file) => file.slice(0, -4));
  assert.equal(drawn.length, 19);
  for (const name of drawn) {
    assert.match(icons[name]?.file ?? '', /^TofyGo-ikon-[a-z-]+\.svg$/, name);
    assert.match(icons[name]?.sha256 ?? '', /^[0-9a-f]{64}$/, name);
    assert.match(readFileSync(brand.path('icons', `${name}.svg`), 'utf8'), /viewBox="0 0 96 96"/, name);
  }
  // `not-yet`, `retry` ile aynı çizimdir.
  assert.deepEqual(iconMeta.filter((m) => m.source === 'brand').map((m) => m.name).sort(), [...drawn, 'not-yet'].sort());
});

test('tek başına açılan dosya koyu mordur, mürekkep damlası marka morudur', () => {
  const svg = (name: string) => readFileSync(join(dir, 'svg', `${name}.svg`), 'utf8');
  for (const name of ['home', 'emblem', 'bell']) assert.match(svg(name), /svg:root\{color:#3A2462\}/, name);
  assert.match(svg('ink'), / fill="#8350DA"/);
});

test('amblem ikonları "pati" ve "paw" diye aranınca bulunur', () => {
  const found = (word: string) => iconMeta.filter(({ tags }) => [...tags.tr, ...tags.en].some((tag) => tag.includes(word))).map((m) => m.name);
  for (const word of ['pati', 'paw']) for (const name of ['emblem', 'emblem-trail']) assert.ok(found(word).includes(name), `${word}: ${name}`);
});
