// Çizimlerde yalnızca markanın renkleri var, her ailede kendi izinli renkleri. Renkler kit değerlerinin kopyasından okunur: tokens/source.json
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { brand, drawings, readKit, withoutKit, type Family } from '../../art/kit.ts';

type Values = { color: Record<string, { $value: string }> };
const { color } = JSON.parse(readFileSync(brand.path('tokens/source.json'), 'utf8')) as Values;

const [passport, nightTrain, streetLight, paper, dusk, reef, tofy, white] = ['passport', 'night-train', 'street-light', 'paper', 'dusk', 'reef', 'tofy', 'white'].map((name) => color[name]!.$value) as [string, string, string, string, string, string, string, string];
const calm = [passport, nightTrain, streetLight, paper, dusk];
/** Marka renklerinin dışındakiler kitteki çizimlerden gelir: komşuların ten tonları, simidin rengi, öğretim okunun mavisi. */
const skin = ['#F3D3AE', '#DDA574', '#B97A4B', '#8A5433'];
const [simit, arrowBlue] = ['#DE9236', '#293F6D'];

const allowed: Readonly<Record<Family, readonly string[]>> = {
  logo: [passport, nightTrain, dusk, white],
  lockup: [passport, nightTrain, dusk, white, paper, reef, tofy],
  stamp: [passport, nightTrain, streetLight, paper],
  'printed-stamp': [passport, nightTrain, streetLight, paper],
  scene: [...calm, reef],
  'city-view': [...calm, reef],
  word: [...calm, reef],
  neighbour: [...calm, reef, ...skin],
  pose: [passport, nightTrain, streetLight, paper, reef, tofy, white, simit],
  pattern: calm,
  arrow: [paper, arrowBlue],
};

const fullHex = (value: string): string => (value.length === 4 ? `#${[...value.slice(1)].map((digit) => digit + digit).join('')}` : value).toUpperCase();

test('her çizimde yalnızca ailesinin izinli renkleri var', () => {
  for (const { family, path } of drawings) {
    const used = [...readFileSync(brand.path(`${path}.svg`), 'utf8').matchAll(/(?:fill|stroke|color)="([^"]+)"/g)].map(([, value]) => value!);
    for (const value of used) assert.ok(value === 'none' || allowed[family].includes(fullHex(value)), `${path}: ${value} bu ailede yok`);
  }
});

test('marka renkleri kitteki değerlerle aynı', { skip: withoutKit }, () => {
  const kit = JSON.parse(readKit('degerler/TofyGo-degerler.json').toString('utf8')) as Values;
  for (const [name, { $value }] of Object.entries(kit.color)) assert.equal(color[name]?.$value, $value, name);
});
