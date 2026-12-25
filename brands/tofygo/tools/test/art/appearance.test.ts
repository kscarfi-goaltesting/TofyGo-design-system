// Küçültülmüş çizim marka kitindeki özgünüyle aynı mı görünüyor? Tarayıcıda piksel piksel ölçülür.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, test } from 'node:test';
import { compareDrawings, each, fileUri, openBrowser, svgUri, type Difference } from '../../../../../packages/brand/build/canvas.ts';
import { brand, drawings, readKit, withoutKit, type Drawing } from '../../art/kit.ts';
import { appearanceLimits, compareGround } from '../../art/limits.ts';
import { readSources } from '../../art/sources.ts';
import { referenceSvg } from '../../art/svg.ts';
import { windowSvg } from '../../art/window.ts';

const { browser, pages } = await openBrowser(3);
after(() => browser.close());

const svgOf = (path: string): string => svgUri(readFileSync(brand.path(`${path}.svg`), 'utf8'));
const recorded = new Map(readSources().files.map(({ file, difference }) => [file, difference]));

function assertClose({ family, path }: Drawing, { lost, mean }: Difference): void {
  const limit = appearanceLimits[family];
  assert.ok(lost <= limit.lost, `${path}: piksellerin %${(lost * 100).toFixed(3)} kadarı kaymış`);
  assert.ok(mean <= limit.mean, `${path}: ortalama fark ${mean.toFixed(2)}`);
}

test('küçültülürken ölçülen fark sınırın altında', () => {
  for (const drawing of drawings) {
    const difference = recorded.get(`${drawing.path}.svg`);
    assert.ok(difference, `${drawing.path} ölçülmemiş`);
    assertClose(drawing, difference);
  }
});

test('küçültülmüş çizim kitteki özgünüyle aynı görünüyor', { skip: withoutKit }, async () => {
  await each(pages, drawings, async (page, drawing) => {
    const original = referenceSvg(readKit(drawing.source).toString('utf8'), drawing);
    const { width, height } = recorded.get(`${drawing.path}.svg`)!;
    assertClose(drawing, await compareDrawings(page, svgUri(original), svgOf(drawing.path), width, height, compareGround));
  });
});

test('parçalardan kurulan pati penceresi kitteki onaylı pencereyle aynı', async () => {
  const approved = fileUri(readFileSync(brand.path('pictures/emblem-window/empty.webp')), 'image/webp');
  const built = svgUri(windowSvg(['istanbul', 'london', 'new-york', 'tokyo']));
  const { lost, mean } = await compareDrawings(pages[0], built, approved, 960, 808, '#FFF4E0');
  assert.ok(lost <= 0.005, `piksellerin %${(lost * 100).toFixed(3)} kadarı başka yerde`);
  assert.ok(mean <= 2.5, `ortalama fark ${mean.toFixed(2)}`);
});

test('haritadaki şehir noktaları karaya düşüyor', async () => {
  const cities = Object.entries(brand.pictures.cities).map(([name, city]) => ({ name, ...(city as unknown as { map: { x: number; y: number } }).map }));
  const inSea = await pages[0].evaluate(
    async ([map, points]) => {
      const [width, height] = [2000, Math.round((2000 * 2823) / 5016)];
      const context = await art.draw(map, width, height);
      // Noktanın çevresindeki 9 × 9 pikselde deniz (Passport #8350DA) aranır.
      const sea = (data: Uint8ClampedArray, i: number): boolean => Math.abs(data[i]! - 0x83) + Math.abs(data[i + 1]! - 0x50) + Math.abs(data[i + 2]! - 0xda) < 30;
      return points.filter(({ x, y }) => {
        const { data } = context.getImageData(Math.round(x * width) - 4, Math.round(y * height) - 4, 9, 9);
        return Array.from({ length: 81 }, (_, pixel) => pixel * 4).some((i) => sea(data, i));
      });
    },
    [svgOf('pictures/scene/world-map'), cities] as const,
  );
  assert.deepEqual(inSea, []);
});
