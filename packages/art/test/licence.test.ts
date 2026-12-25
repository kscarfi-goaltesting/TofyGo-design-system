// Fontların lisansı fontla birlikte dağıtılıyor mu? Telif satırı fontun içinden okunur, lisans dosyasında aranır. Her marka ayrı denetlenir.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { brandIds, readBrand } from '../../brand/build/read.ts';
import { outputOf } from '../../brand/build/write.ts';

/** Fontun `name` tablosundaki kayıt: 0 telif, 13 lisans, 14 lisansın adresi. */
function recordOf(font: Buffer, id: number): string {
  const entry = Array.from({ length: font.readUInt16BE(4) }, (_, index) => 12 + index * 16).find((at) => font.toString('latin1', at, at + 4) === 'name')!;
  const table = font.readUInt32BE(entry + 8);
  const texts = table + font.readUInt16BE(table + 4);
  for (let at = table + 6; at < texts; at += 12) {
    if (font.readUInt16BE(at + 6) !== id) continue;
    const start = texts + font.readUInt16BE(at + 10);
    const text = Buffer.from(font.subarray(start, start + font.readUInt16BE(at + 8)));
    return font.readUInt16BE(at) === 1 ? text.toString('latin1') : text.swap16().toString('utf16le');
  }
  return '';
}

for (const id of brandIds()) {
  const brand = readBrand(id);
  const dir = outputOf(id, 'art');

  test(`${id}: lisans dosyası her fontun telif satırını ve lisansını taşır`, () => {
    const licence = readFileSync(brand.path('LICENSE-THIRD-PARTY.md'), 'utf8');
    for (const { file } of brand.fonts.faces) {
      const font = readFileSync(join(dir, 'assets/font/native', `${file}.ttf`));
      const [copyright, terms, address] = [recordOf(font, 0), recordOf(font, 13), recordOf(font, 14)];
      assert.match(copyright, /Copyright|©|\(c\)/i, `${file}: fontun içinde telif satırı kalmamış`);
      assert.ok(terms || address, `${file}: fontun içinde lisans satırı kalmamış`);
      assert.ok(licence.includes(copyright), `${file}: LICENSE-THIRD-PARTY.md içinde şu satır yok: ${copyright}`);
      // SIL lisansı kendi metninin de dağıtılmasını ister.
      if (/Open Font License/i.test(terms)) assert.match(licence.slice(licence.lastIndexOf(copyright)), /SIL OPEN FONT LICENSE Version 1\.1[\s\S]+PERMISSION & CONDITIONS[\s\S]+DISCLAIMER/, `${file}: SIL lisansının metni yok`);
      else assert.ok([terms, address].some((line) => line && licence.includes(line)), `${file}: lisansı dosyada geçmiyor: ${terms || address}`);
    }
  });

  test(`${id}: lisans dosyası pakete girer`, () => {
    assert.equal(readFileSync(join(dir, 'LICENSE-THIRD-PARTY.md'), 'utf8'), readFileSync(brand.path('LICENSE-THIRD-PARTY.md'), 'utf8'));
    const { files } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as { files: string[] };
    assert.ok(files.includes('generated'));
  });
}
