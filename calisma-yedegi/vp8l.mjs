import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage();
await page.goto('about:blank');
for (const id of ['button--overview', 'ekranlar-soru--default', 'ekranlar-pasaport--default', 'game-card--overview', 'word-card--overview', 'learning-image--overview']) {
  const png = readFileSync(`tasarim/k-${id}.png`);
  const out = await page.evaluate(async (data) => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
    const result = {};
    for (const [name, quality] of [['q1', 1], ['q0.99', 0.99]]) {
      const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
      const context = canvas.getContext('2d', { alpha: name !== 'opak' });
      context.drawImage(bitmap, 0, 0);
      const blob = await canvas.convertToBlob({ type: 'image/webp', quality });
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const view = new DataView(bytes.buffer);
      const parts = [];
      for (let at = 12; at < bytes.length; ) { const length = view.getUint32(at + 4, true); parts.push(`${String.fromCharCode(...bytes.subarray(at, at + 4))}:${length}`); at += 8 + length + (length & 1); }
      result[name] = parts.join(' ');
    }
    return result;
  }, png.toString('base64'));
  console.log(id.padEnd(30), 'png8', png.length, JSON.stringify(out));
}
await browser.close();
