// Ne zaman ne iner? Giriş açılınca okunan dosyalar izlenir: çizim hiçbirinin içinde değildir. Her markanın paketi ayrı denetlenir.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { gzipSync } from 'node:zlib';
import { familiesOf } from '../../brand/build/art.ts';
import { loadersOf, packs } from './packs.ts';

/**
 * Yorumlar ve girintiler derlemede atılır; kalan metin sıkıştırılıp tartılır. Türler ve uzun adlar
 * içinde kaldığı için sonuç, sitenin yayın derlemesindekinden büyük çıkar.
 */
function shippedSize(files: Iterable<string>): number {
  const text = [...files].map((file) =>
    readFileSync(file, 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '')
      .replace(/^\s+/gm, ''),
  );
  return gzipSync(text.join(''), { level: 9 }).length;
}

for (const { name, brand, dir, web, native } of packs) {
  const first = [...web.files];

  test(`${name}: ilk yüklemeye çizim girmez`, () => {
    assert.deepEqual(first.filter((file) => file.startsWith(dir)).sort(), [join(dir, 'files.js'), join(dir, 'index.js')]);
    const size = shippedSize(first);
    assert.ok(size <= 9_000, `ilk yükleme ${size} bayt (gzip)`);
  });

  test(`${name}: native girişi hiçbir çizim parçasına bağlı değil`, () => {
    // Metro parça ayırmaz: buradan ulaşılan her dosya, `import()` ile istenen bile, uygulamanın içine girer.
    assert.deepEqual([...native.files].filter((file) => file.startsWith(dir)), [join(dir, 'index.js')]);
    for (const file of native.files) assert.doesNotMatch(readFileSync(file, 'utf8'), /\bimport\(/, file);
    assert.deepEqual(Object.keys(native.art), Object.keys(web.art).filter((item) => !item.startsWith('load')));
  });

  test(`${name}: her çizim kendi parçasıdır`, async () => {
    for (const { name: family, names, inline } of familiesOf(brand)) {
      for (const item of inline ? [] : names) {
        const before = web.files.size;
        await loadersOf(web.art)[family]!(item);
        assert.deepEqual([...web.files].slice(before), [join(dir, 'data', family, `${item}.js`)], `${family}/${item}`);
      }
    }
  });
}
