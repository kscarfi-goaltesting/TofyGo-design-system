/**
 * Her dosya tarayıcıda açılır, beş anı markanın iskeletiyle aynı anda karşılaştırılır.
 * Bütün çeyrek kareler için: pnpm --filter @tofygo/motion compare
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import pixelmatch from 'pixelmatch';
import type { Browser, Page } from 'playwright';
import type { PNG } from 'pngjs';
import { type Cell, openBrowser, openPlayer, renderCells } from '../build/browser.ts';
import { referenceSvg } from '../build/reference.ts';
import type { MotionManifest } from '../src/types.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const text = (path: string): string => readFileSync(join(root, path), 'utf8');
const manifest = JSON.parse(text('manifest.json')) as MotionManifest;

const SIZE = 512;
/** Beş an: hareketin neresinde ve karenin hangi evresinde. Oynatıcı karenin tam başında çizmek zorunda değildir. */
const moments = [[0.08, 0.5], [0.27, 0.25], [0.45, 0.002], [0.63, 0.75], [0.86, 0.5]] as const;
const COLUMNS = moments.length;
/** Biçim farkı, kenar yumuşatması hariç: 512 × 512'de en çok 80 piksel (on binde üç). */
const SHAPE_LIMIT = 80;
/** Kenar yumuşatması dahil: en çok yüzde bir. */
const EDGE_LIMIT = SIZE * SIZE * 0.01;

const difference = (a: PNG, b: PNG, includeAA: boolean): number => pixelmatch(a.data, b.data, undefined, SIZE, SIZE, { threshold: 0.1, includeAA });

let browser: Browser;
let page: Page;
before(async () => {
  browser = await openBrowser();
  page = await openPlayer(browser, SIZE, COLUMNS, 3);
});
after(() => browser.close());

for (const entry of manifest.motions) {
  test(`${entry.name}: Lottie ve canlı SVG iskeletle aynı çiziyor`, async (t) => {
    const data = JSON.parse(text(`assets/${entry.files.lottie}`)) as object;
    const svg = text(`assets/${entry.files.svg}`);
    const frames = moments.map(([part, phase]) => Math.floor(part * entry.frames) + phase);
    const images = await renderCells(page, SIZE, COLUMNS, [
      ...frames.map((frame): Cell => ({ data, frame })),
      ...frames.map((frame): Cell => ({ svg, time: frame / entry.fps })),
      ...frames.map((frame): Cell => ({ svg: referenceSvg(entry, frame) })),
    ]);
    const compare = (offset: number): { shape: number; edge: number } => {
      const pairs = frames.map((_, i) => [images[offset + i]!, images[2 * COLUMNS + i]!] as const);
      return { shape: Math.max(...pairs.map(([a, b]) => difference(a, b, false))), edge: Math.max(...pairs.map(([a, b]) => difference(a, b, true))) };
    };
    const lottie = compare(0);
    const live = compare(COLUMNS);
    t.diagnostic(`kareler ${frames.join(', ')} · Lottie ${lottie.shape} px (kenarla ${lottie.edge}) · canlı SVG ${live.shape} px (kenarla ${live.edge})`);
    // Boş iki resim de birbirine eşittir: çizimin gerçekten görünür olduğu ayrıca sayılır.
    for (const image of images) assert.ok(image.data.some((v, i) => i % 4 === 3 && v > 0), 'boş kare');
    for (const [kind, found] of Object.entries({ lottie, live })) {
      assert.ok(found.shape <= SHAPE_LIMIT, `${kind}: ${found.shape} piksel biçim farkı`);
      assert.ok(found.edge <= EDGE_LIMIT, `${kind}: kenarla ${found.edge} piksel fark`);
    }
  });
}

test('azaltılmış harekette canlı SVG her an en anlamlı karede durur', async () => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
    for (const names of [manifest.motions.slice(0, 10), manifest.motions.slice(10)]) {
      const live = await renderCells(page, SIZE, COLUMNS, names.map((m) => ({ svg: text(`assets/${m.files.svg}`), time: (m.duration / 1000) * 0.7 })));
      const still = await renderCells(page, SIZE, COLUMNS, names.map((m) => ({ svg: text(`assets/${m.files.still}`) })));
      names.forEach((m, i) => assert.equal(difference(live[i]!, still[i]!, true), 0, m.name));
    }
  } finally {
    await page.emulateMedia({ reducedMotion: null });
  }
});
