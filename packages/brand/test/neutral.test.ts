// `packages/` hiçbir markayı bilmez: adı, öneki, kapsamı, maskotu ve logosu yalnızca marka klasöründedir.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { mentions } from '../build/leak.ts';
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
});

for (const id of brandIds()) {
  const { json, character } = readBrand(id);
  const words = [id, json.name, json.scope, `--${json.prefix}-`, `.${json.prefix}-`, ...(character ? [character.name] : [])].map((word) => [word, mentions(word)] as const);

  test(`ortak paketlerde ${json.name} adı geçmez, yorumlarda bile`, () => {
    const found = files.flatMap((file) =>
      [file, ...readFileSync(join(root, file), 'utf8').split('\n')].flatMap((line, index) => words.filter(([, found]) => found(line)).map(([word]) => `${file}${index ? `:${index}` : ''} "${word}"`)),
    );
    assert.deepEqual(found.slice(0, 20), [], `${found.length} yerde`);
  });
}
