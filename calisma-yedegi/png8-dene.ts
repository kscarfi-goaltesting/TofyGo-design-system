import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { writeFileSync } from 'node:fs';
import { png8 } from '/home/user/tofygo-design-system/apps/kitap/src/png8.ts';
const ids = ['ekranlar-soru--default', 'ekranlar-pasaport--default', 'game-card--overview', 'word-card--overview', 'button--overview', 'learning-image--overview'];
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const context = await browser.newContext({ viewport: { width: 390, height: 760 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
for (const id of ids) {
  const page = await context.newPage();
  await page.goto(`http://localhost:6006/iframe.html?viewMode=story&id=${id}&globals=theme:light`, { waitUntil: 'load' });
  await page.waitForTimeout(1800);
  const png = await page.screenshot({ animations: 'disabled' });
  const [raw, w, h, lossy] = await page.evaluate(async (data) => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
    const canvas = document.createElement('canvas'); canvas.width = bitmap.width; canvas.height = bitmap.height;
    const c = canvas.getContext('2d')!; c.drawImage(bitmap, 0, 0);
    const text = (bytes: Uint8Array) => { let out = ''; for (let i = 0; i < bytes.length; i += 32768) out += String.fromCharCode(...bytes.subarray(i, i + 32768)); return btoa(out); };
    const blob: Blob = await new Promise((done) => canvas.toBlob((b) => done(b!), 'image/webp', 0.2));
    return [text(new Uint8Array(c.getImageData(0, 0, bitmap.width, bitmap.height).data.buffer)), bitmap.width, bitmap.height, text(new Uint8Array(await blob.arrayBuffer()))] as const;
  }, png.toString('base64'));
  const buffer = Buffer.from(raw, 'base64');
  const start = Date.now();
  const { file, error } = png8(new Uint32Array(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.length)), w, h);
  writeFileSync(`tasarim/k-${id}.png`, file); writeFileSync(`tasarim/k-${id}.webp`, Buffer.from(lossy, 'base64')); writeFileSync(`tasarim/k-${id}-asil.png`, png);
  console.log(id.padEnd(30), 'png8', file.length, 'sapma', error.toFixed(2), 'webp 0.2', Buffer.from(lossy, 'base64').length, `${Date.now() - start} ms`);
  await page.close();
}
// Yakından: kayıplı, paletli, asıl
const page = await context.newPage();
await page.setViewportSize({ width: 1260, height: 1250 });
const { readFileSync } = await import('node:fs');
const cell = (path: string, type: string, x: number, y: number) => `<div style="width:410px;height:300px;overflow:hidden;position:relative;margin:4px"><img style="position:absolute;image-rendering:pixelated;width:1560px;left:${-x}px;top:${-y}px" src="data:image/${type};base64,${readFileSync(path).toString('base64')}"></div>`;
const rows = [['ekranlar-soru--default', 40, 420], ['ekranlar-pasaport--default', 60, 480], ['game-card--overview', 60, 60], ['button--overview', 40, 40]].map(([id, x, y]) => `<div style="display:flex">${cell(`tasarim/k-${id}.webp`, 'webp', x as number, y as number)}${cell(`tasarim/k-${id}.png`, 'png', x as number, y as number)}${cell(`tasarim/k-${id}-asil.png`, 'png', x as number, y as number)}</div>`);
await page.setContent(`<body style="margin:0;background:#888">${rows.join('')}</body>`);
await page.waitForTimeout(500);
await page.screenshot({ path: 'tasarim/kiyas.png' });
await browser.close();
