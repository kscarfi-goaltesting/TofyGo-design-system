// Belgenin iki örnek sahnesi, markanın telefon resminden küçültülür (960 × 540).
import { readFileSync, writeFileSync } from 'node:fs';
import { fileUri, openBrowser } from '/home/user/tofygo-design-system/packages/brand/build/canvas.ts';
import { toWebp } from '/home/user/tofygo-design-system/packages/brand/build/webp.ts';
const root = '/home/user/tofygo-design-system/';
const { browser, pages: [page] } = await openBrowser();
for (const city of ['istanbul', 'london']) {
  const bytes = await toWebp(page!, fileUri(readFileSync(`${root}brands/tofygo/pictures/scene/${city}.webp`), 'image/webp'), 960, 540, 0.86);
  writeFileSync(`${root}apps/docs/src/media/scene-${city}.webp`, bytes);
  console.log(city, bytes.length);
}
await browser.close();
