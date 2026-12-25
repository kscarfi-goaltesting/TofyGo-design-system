// `packages/` hiçbir markayı bilmez: adı, öneki, kapsamı, maskotu, amblemi, rengi ve logosu yalnızca marka klasöründedir.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { mentions, spells, tracesOf } from '../build/leak.ts';
import { brandIds, readBrand, root } from '../build/read.ts';

/** Depodaki kaynak dosyalar: üretilenler ve kurulan paketler `.gitignore` içindedir. */
const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', 'packages'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 })
  .split('\n')
  .filter((file) => file && existsSync(join(root, file)));

test('ad aranırken sözcük sınırına bakılır', () => {
  const acme = mentions('Acme');
  for (const text of ['Acme waves', 'useAcme()', 'AcmeStage', 'acme-hello', 'ACME']) assert.ok(acme(text), text);
  assert.ok(!mentions('Ertex')('PickerTexts'));
  assert.ok(mentions('.ac-')('div.ac-button') && !mentions('.ac-')('.mac-button'));
  for (const text of ['yelken', 'İki yelkenin arası', 'yelkenler']) assert.ok(spells('yelken')(text), text);
  for (const text of ['yelkenli', 'yelkenci']) assert.ok(!spells('yelken')(text), text);
});

for (const id of brandIds()) {
  const brand = readBrand(id);
  const { json, character } = brand;
  const { emblem, colors } = tracesOf(brand);
  const words = [
    ...[id, json.name, json.scope, `--${json.prefix}-`, `.${json.prefix}-`, ...(character ? [character.name] : [])].map((word) => [word, mentions(word)] as const),
    ...emblem.map((name) => [name, spells(name)] as const),
    ...colors.map((hex) => [hex, (line: string) => line.toLowerCase().includes(hex)] as const),
  ];

  test(`ortak paketlerde ${json.name} geçmez: adı, amblemi ve rengi yok, yorumlarda bile`, () => {
    const found = files.flatMap((file) =>
      [file, ...readFileSync(join(root, file), 'utf8').split('\n')].flatMap((line, index) => words.filter(([, found]) => found(line)).map(([word]) => `${file}${index ? `:${index}` : ''} "${word}"`)),
    );
    assert.deepEqual(found.slice(0, 20), [], `${found.length} yerde`);
  });
}
