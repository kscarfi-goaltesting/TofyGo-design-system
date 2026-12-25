// Çizimler tarayıcıda: her SVG okunuyor mu, telefon resmi web çizimiyle aynı mı? Her marka ayrı denetlenir.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { pathToFileURL } from 'node:url';
import { familiesOf, webpSize } from '../../brand/build/art.ts';
import { brandIds, readBrand } from '../../brand/build/read.ts';
import { outputOf } from '../../brand/build/write.ts';
import { compareDrawings, each, fileUri, openBrowser, sizeOf, svgUri } from '../../brand/build/canvas.ts';
import { drawingsOf } from './drawings.ts';

const { browser, pages } = await openBrowser(3);
after(() => browser.close());

for (const id of brandIds()) {
  const brand = readBrand(id);
  const drawings = drawingsOf(brand);

  test(`${id}: her SVG geçerli XML`, async () => {
    const errors = await pages[0].evaluate(
      (texts) => texts.map((text) => new DOMParser().parseFromString(text, 'image/svg+xml').querySelector('parsererror')?.textContent ?? null),
      drawings.map(({ svg }) => svg),
    );
    errors.forEach((error, index) => assert.equal(error, null, drawings[index]!.name));
  });

  test(`${id}: telefon resmi web çizimiyle aynı görünüyor`, async () => {
    await each(pages, drawings, async (page, { family, name, svg, webp }) => {
      if (!webp) return;
      const { width, height } = webpSize(webp);
      assert.ok(width % 3 === 0 && height % 3 === 0, `${name}: ${width} × ${height} üçe bölünmüyor, uygulamada boyu tam sayı çıkmaz`);
      const { lost, mean } = await compareDrawings(page, svgUri(svg), fileUri(webp, 'image/webp'), width, height);
      // Baskı dokusunun taneleri boya göre yeniden çizilir; küçük bir kayma beklenir.
      const limit = family === 'printed-stamp' ? { lost: 0.02, mean: 3 } : { lost: 0.002, mean: 2 };
      assert.ok(lost <= limit.lost, `${name}: kayıp %${(lost * 100).toFixed(3)}`);
      assert.ok(mean <= limit.mean, `${name}: ortalama fark ${mean.toFixed(2)}`);
    });
  });

  test(`${id}: damganın dış çizgisi çizimin kenarını izler`, async () => {
    const { stampOutline } = (await import(pathToFileURL(join(outputOf(id, 'art'), 'index.js')).href)) as { stampOutline: string };
    assert.match(stampOutline, /^M.+Z$/i, 'dış çizgi kapalı bir yol değil');
    const outline = svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><path d="${stampOutline}"/></svg>`);
    await each(pages, drawings.filter(({ family }) => family === 'stamp'), async (page, { name, svg }) => {
      // Damganın gölgesi: içindeki her renk siyaha boyanır, yalnızca dış biçimi kalır.
      const shape = await page.evaluate(async (uri) => {
        const context = await art.draw(uri, 400, 400);
        context.globalCompositeOperation = 'source-in';
        context.fillRect(0, 0, 400, 400);
        return context.canvas.toDataURL();
      }, svgUri(svg));
      const { lost } = await compareDrawings(page, outline, shape, 400, 400);
      assert.ok(lost <= 0.002, `${name}: kenarın %${(lost * 100).toFixed(2)} kadarı çizginin dışında`);
    });
  });

  test(`${id}: resmin yazılan boyu, tarayıcının gördüğü boydur`, async () => {
    const pictures = familiesOf(brand).filter(({ webOnly }) => !webOnly).flatMap(({ from, names, files }) => names.map((name) => `${from}/${files?.[name] ?? name}.webp`));
    await each(pages, pictures, async (page, file) => {
      const bytes = readFileSync(brand.path(file));
      assert.deepEqual(webpSize(bytes), await sizeOf(page, fileUri(bytes, 'image/webp')), file);
    });
  });

  test(`${id}: JSON içinde yazılan oran çizimin oranıdır`, () => {
    const same = (name: string, written: number): void => {
      const { svg } = drawings.find((drawing) => drawing.name === name)!;
      const [, , width, height] = /viewBox="([^"]+)"/.exec(svg)![1]!.split(' ').map(Number);
      // Binde beş: tam ekranda bir iki piksel, gözle görülmez.
      assert.ok(Math.abs(width! / height! / written - 1) < 0.005, `${name}: çizim ${width! / height!}, yazılan ${written}`);
    };
    for (const name of Object.keys(brand.pictures.scenes)) same(`scene/${name}`, brand.pictures.sceneAspectRatio);
    for (const [name, { file = name, aspectRatio }] of Object.entries(brand.character?.poses ?? {})) same(`pose/${file}`, aspectRatio);
  });
}
