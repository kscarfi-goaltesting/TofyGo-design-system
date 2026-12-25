// Fontlar: harfler tam mı, telif satırı duruyor mu, yazı inince satır kayar mı, ne kadar ağır? Her marka ayrı denetlenir.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference -- `subset-font` kendi türleriyle gelmez
/// <reference path="../../brand/build/subset-font.d.ts" />
import assert from 'node:assert/strict';
import { globSync, readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { europeanCharacters, extendedCharacters, fallbackFamily, lackingCharacters, neededCharacters } from '../../brand/build/fonts.ts';
import { brandIds, brandsDir, readBrand } from '../../brand/build/read.ts';
import { readFont, type SfntFont } from '../../brand/build/sfnt.ts';
import { outputOf } from '../../brand/build/write.ts';
import { openBrowser } from '../../brand/build/canvas.ts';

// Alt küme aracı font aracının bağımlılığıdır, onun yerinden alınır.
const subsetFont = createRequire(new URL('../../brand/build/fonts.ts', import.meta.url))('subset-font') as (typeof import('subset-font'))['default'];

test('hazır metinlerde geçen her harf, markanın fontundan istenenlerin içindedir', () => {
  const texts = [...globSync('packages/core/src/messages/{en,tr}.ts', { cwd: new URL('../../../', import.meta.url).pathname }).map((file) => new URL(`../../../${file}`, import.meta.url).pathname), ...globSync(join(brandsDir, '*/messages/*.json'))];
  assert.ok(texts.length > 2, 'metin dosyası bulunamadı');
  for (const file of texts) {
    const words = [...readFileSync(file, 'utf8').matchAll(/(['"`])((?:(?!\1)[^\\\n]|\\.)*)\1/g)].map((match) => match[2]!).join('');
    assert.deepEqual([...new Set(words)].filter((letter) => !neededCharacters.includes(letter)), [], file);
  }
});

const { browser, pages: [page] } = await openBrowser();
after(() => browser.close());

for (const id of brandIds()) {
  const { faces } = readBrand(id).fonts;
  const folder = join(outputOf(id, 'art'), 'assets/font');
  const css = readFileSync(join(folder, 'fonts.css'), 'utf8');
  /** WOFF2 dosyasını, harfleri okunabilsin diye TrueType'a çevirir. */
  const open = async (file: string): Promise<SfntFont> => readFont(await subsetFont(readFileSync(join(folder, file)), '', { targetFormat: 'sfnt', keepAllGlyphs: true }));

  test(`${id}: ilk inen dosyada Türkçe, İngilizce ve Batı Avrupa harfleri tam`, async () => {
    for (const { file } of faces) assert.deepEqual(lackingCharacters(await open(`${file}.woff2`), `${neededCharacters}éñß`), [], file);
  });

  test(`${id}: ek dosya öteki Latin harflerini taşır`, async () => {
    for (const { file } of faces) assert.deepEqual(lackingCharacters(await open(`${file}-ext.woff2`), europeanCharacters), [], file);
  });

  test(`${id}: native dosya TrueType'tır ve bütün Latin harfleri içindedir`, () => {
    for (const { file } of faces) {
      const bytes = readFileSync(join(folder, 'native', `${file}.ttf`));
      assert.equal(bytes.readUInt32BE(0), 0x00010000, `${file} TrueType değil`);
      assert.deepEqual(lackingCharacters(readFont(bytes), `${neededCharacters}éñß${europeanCharacters}`), [], file);
    }
  });

  test(`${id}: ağırlık bütçesi: ilk yükleme en çok 55 KB`, () => {
    const total = (nameOf: (file: string) => string): number => faces.reduce((sum, { file }) => sum + statSync(join(folder, nameOf(file))).size, 0);
    const first = total((file) => `${file}.woff2`);
    const extended = total((file) => `${file}-ext.woff2`);
    const native = total((file) => `native/${file}.ttf`);
    assert.ok(first <= 55_000, `ilk yükleme ${first} bayt`);
    assert.ok(first + extended <= 65_000, `ek harflerle ${first + extended} bayt`);
    assert.ok(native <= 200_000, `native ${native} bayt`);
  });

  test(`${id}: fonts.css: her yüz swap ile iner, dosyası yerindedir, harf aralıkları çakışmaz`, () => {
    const web = [...css.matchAll(/@font-face \{([^}]+)\}/g)].map(([, body]) => body!).filter((body) => body.includes('url('));
    const files = web.map((block) => /url\("\.\/([^"]+)"\)/.exec(block)?.[1]);
    assert.deepEqual(files, faces.flatMap(({ file }) => [`${file}.woff2`, `${file}-ext.woff2`]));
    for (const block of web) assert.match(block, /font-display: swap;/);
    const codes = (block: string): Set<number> => {
      const set = new Set<number>();
      for (const [, first, last = first] of block.matchAll(/U\+([0-9A-F]+)(?:-([0-9A-F]+))?/g)) for (let code = parseInt(first!, 16); code <= parseInt(last!, 16); code += 1) set.add(code);
      return set;
    };
    faces.forEach(({ file, family }, index) => {
      const [base, extended] = [codes(web[index * 2]!), codes(web[index * 2 + 1]!)];
      assert.ok([...neededCharacters].every((letter) => base.has(letter.codePointAt(0)!)), file);
      assert.deepEqual([...extended].filter((code) => base.has(code)), [], file);
      assert.ok(extended.size > 60 && extended.size <= [...extendedCharacters].length, `${file}: ek dosyada ${extended.size} harf`);
      for (const name of [family, fallbackFamily(family)]) assert.ok(css.includes(`font-family: "${name}";`), name);
    });
  });

  test(`${id}: font inince yazının genişliği en çok %4 değişir, satırlar yerinde kalır`, async (t) => {
    const sentences = [
      'Listen once more. Which one is the bus?',
      'Çocuğun bugün okuduğu ve dinlediği kelimeler burada durur. Hesabını dilediğin zaman silebilirsin.',
      'New word! Tap the picture and say it. Take your time.',
      'Ders yaklaşık on dakika sürer. Yeni bir şehir açıldığında sana haber veririz.',
    ];
    const site = `http://${id}.test/`;
    await page.route(`${site}**`, async (route) => {
      const path = new URL(route.request().url()).pathname;
      if (path === '/') return route.fulfill({ contentType: 'text/html', body: '<!doctype html><link rel="stylesheet" href="/fonts.css"><body></body>' });
      return route.fulfill({ body: readFileSync(join(folder, path)), contentType: path.endsWith('.css') ? 'text/css' : 'font/woff2' });
    });
    await page.goto(site);
    const rows = await page.evaluate(
      async ([list, texts]) => {
        const box = (family: string, weight: number, text: string): { width: number; line: number; lines: number[] } => {
          const [span, block] = [document.createElement('span'), document.createElement('p')];
          span.style.cssText = `font:${weight} 18px/normal "${family}";white-space:nowrap;display:inline-block`;
          block.style.cssText = `font:${weight} 18px/normal "${family}";margin:0`;
          for (const element of [span, block]) element.textContent = text;
          document.body.append(span, block);
          const { width, height: line } = span.getBoundingClientRect();
          // 240 ile 400 px arasındaki her sütunda kaç satır?
          const lines = Array.from({ length: 21 }, (_, step) => {
            block.style.width = `${240 + step * 8}px`;
            return Math.round(block.getBoundingClientRect().height / line);
          });
          span.remove();
          block.remove();
          return { width, line, lines };
        };
        const found = [];
        for (const { file, family, fallback, weight } of list) {
          const available = await document.fonts.load(`${weight} 18px "${fallback}"`).then((loaded) => loaded.length > 0, () => false);
          await document.fonts.load(`${weight} 18px "${family}"`, texts.join(''));
          for (const text of texts) found.push({ file, available, text, real: box(family, weight, text), instead: box(fallback, weight, text) });
        }
        return found;
      },
      [faces.map(({ file, family, weight }) => ({ file, family, weight, fallback: fallbackFamily(family) })), sentences] as const,
    );
    if (rows.some((row) => !row.available)) return t.skip('Bu makinede Arial ya da eş ölçülü bir font yok.');
    for (const { file, text, real, instead } of rows) {
      assert.ok(Math.abs(real.line - instead.line) <= 1, `${file}: satır ${real.line} / ${instead.line}`);
      assert.ok(Math.abs(real.width / instead.width - 1) <= 0.04, `${file}: "${text}" ${real.width} / ${instead.width}`);
    }
    // Yedek font makineden makineye değişir (Arial, Liberation Sans, Roboto). Satır sonuna tam denk gelen
    // cümle bir sütunda kayabilir; yirmide birden çoğu kayıyorsa ölçek yanlıştır.
    const moved = rows.map(({ file, text, real, instead }) => ({ file, text, count: real.lines.filter((lines, step) => lines !== instead.lines[step]).length }));
    const share = moved.reduce((sum, { count }) => sum + count, 0) / rows.reduce((sum, { real }) => sum + real.lines.length, 0);
    t.diagnostic(`satırı kayan sütun: %${(share * 100).toFixed(1)}`);
    assert.ok(share <= 0.05, `%${(share * 100).toFixed(1)}\n${moved.filter(({ count }) => count).map(({ file, text, count }) => `${count} sütun, ${file}: ${text}`).join('\n')}`);
  });
}
