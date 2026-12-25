// Fontların kitle ilgili denetimleri. Harfler, ağırlık ve lisansın pakete girmesi: packages/art/test
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { readFont } from '../../../../../packages/brand/build/sfnt.ts';
import { brand, fontSource, kitRepo, readKit, withoutKit } from '../../art/kit.ts';

test('yazı lisans metinleri marka kitindekiyle aynı', { skip: withoutKit }, () => {
  const licence = readFileSync(brand.path('LICENSE-THIRD-PARTY.md'), 'utf8');
  for (const file of ['font/OFL-Baloo2.txt', 'font/OFL-AtkinsonHyperlegibleNext.txt']) {
    const text = readKit(file).toString('utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n').trim();
    assert.ok(licence.includes(text), file);
  }
  const lines = readFileSync(join(kitRepo, 'LISANSLAR.md'), 'utf8').split('\n').filter((line) => /^(?:Bu depoda|Openly)/.test(line));
  assert.ok(lines.length > 0);
  for (const line of lines) assert.ok(licence.includes(line), line);
});

/** Fontun özgün dosyasında hiç bulunmayan işaretler. Ok yerine ikon kullanılır; ₺ sistem yazısıyla çıkar. */
const missing: Readonly<Record<string, string>> = { 'Baloo 2': '↔✓', 'Atkinson Hyperlegible Next': '→←↑↓↔✓₺′″' };

test('özgün fontta olmayan işaretlerin listesi güncel', { skip: withoutKit }, () => {
  for (const { file, family } of brand.fonts.faces) {
    const { codepoints } = readFont(readKit(fontSource(file)));
    assert.deepEqual([...missing[family]!].filter((letter) => codepoints.has(letter.codePointAt(0)!)), [], `${family} güncellenmiş; belgeyi de güncelle.`);
  }
});
