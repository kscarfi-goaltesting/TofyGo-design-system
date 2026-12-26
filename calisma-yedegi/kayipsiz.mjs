// Aynı ekranın kayıplı ve kayıpsız WebP boyu
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const ids = ['button--overview', 'ekranlar-soru--default', 'ekranlar-pasaport--default', 'ekranlar-karsilama--default', 'game-card--overview', 'word-card--overview', 'calendar--overview', 'text-field--overview', 'city-window--overview', 'report-bars--overview'];
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const context = await browser.newContext({ viewport: { width: 390, height: 760 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
let total = [0, 0, 0, 0, 0];
for (const id of ids) {
  const page = await context.newPage();
  await page.goto(`http://localhost:6006/iframe.html?viewMode=story&id=${id}&globals=theme:light`, { waitUntil: 'load' });
  await page.waitForTimeout(2500);
  const png = await page.screenshot({ animations: 'disabled' });
  const sizes = await page.evaluate(async (data) => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    canvas.getContext('2d').drawImage(bitmap, 0, 0);
    const out = [];
    for (const quality of [0.1, 0.2, 0.5, 0.8, 1]) out.push((await canvas.convertToBlob({ type: 'image/webp', quality })).size);
    return out;
  }, png.toString('base64'));
  sizes.forEach((size, i) => (total[i] += size));
  console.log(id.padEnd(34), png.length, sizes.join(' '));
  await page.close();
}
console.log('toplam', total.join(' '));
await browser.close();
