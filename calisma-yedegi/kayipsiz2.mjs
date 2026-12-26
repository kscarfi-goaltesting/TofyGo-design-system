import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
const ids = ['button--overview', 'ekranlar-soru--default', 'ekranlar-pasaport--default', 'ekranlar-karsilama--default', 'game-card--overview', 'word-card--overview', 'calendar--overview', 'text-field--overview', 'city-window--overview', 'report-bars--overview', 'learning-image--overview'];
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc = (b) => { let c = ~0; for (const x of b) c = crcTable[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };
const chunk = (type, data) => { const out = Buffer.alloc(12 + data.length); out.writeUInt32BE(data.length); out.write(type, 4, 'latin1'); data.copy(out, 8); out.writeUInt32BE(crc(out.subarray(4, 8 + data.length)), 8 + data.length); return out; };
function png8(pixels, width, height, size) {
  const count = new Map();
  for (const p of pixels) count.set(p, (count.get(p) ?? 0) + 1);
  const all = [...count].sort((a, b) => b[1] - a[1]);
  const rgb = (p) => [p & 255, (p >> 8) & 255, (p >> 16) & 255];
  const far = (a, b) => (a[0] - b[0]) ** 2 * 2 + (a[1] - b[1]) ** 2 * 4 + (a[2] - b[2]) ** 2 * 3;
  // Sık geçen renk önce girer; pay, zaten yakın bir rengi varsa azalır.
  const colors = [];
  let gap = 24 ** 2;
  while (colors.length < size && gap > 1) {
    for (const [p] of all) { if (colors.length >= size) break; const c = rgb(p); if (colors.every((o) => far(o, c) > gap)) colors.push(c); }
    gap /= 4;
  }
  const at = new Map();
  let worst = 0; let sum = 0;
  for (const [p, n] of all) { const c = rgb(p); let best = 0; let d = Infinity; colors.forEach((o, i) => { const f = far(o, c); if (f < d) { d = f; best = i; } }); at.set(p, best); worst = Math.max(worst, d); sum += d * n; }
  const raw = Buffer.alloc((width + 1) * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) raw[y * (width + 1) + 1 + x] = at.get(pixels[y * width + x]);
  const head = Buffer.alloc(13); head.writeUInt32BE(width); head.writeUInt32BE(height, 4); head.set([8, 3, 0, 0, 0], 8);
  const file = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('PLTE', Buffer.from(colors.flat())), chunk('IDAT', deflateSync(raw, { level: 9, memLevel: 9 })), chunk('IEND', Buffer.alloc(0))]);
  return { file, unique: all.length, worst: Math.sqrt(worst / 9).toFixed(1), mean: Math.sqrt(sum / pixels.length / 9).toFixed(2) };
}
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const context = await browser.newContext({ viewport: { width: 390, height: 760 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
for (const id of ids) {
  const page = await context.newPage();
  await page.goto(`http://localhost:6006/iframe.html?viewMode=story&id=${id}&globals=theme:light`, { waitUntil: 'load' });
  await page.waitForTimeout(1800);
  const png = await page.screenshot({ animations: 'disabled' });
  const [raw, w, h, head, size] = await page.evaluate(async (data) => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
    const canvas = document.createElement('canvas'); canvas.width = bitmap.width; canvas.height = bitmap.height;
    const c = canvas.getContext('2d'); c.drawImage(bitmap, 0, 0);
    const bytes = new Uint8Array(c.getImageData(0, 0, bitmap.width, bitmap.height).data.buffer);
    const blob = await new Promise((done) => canvas.toBlob(done, 'image/webp', 1));
    const start = new Uint8Array(await blob.arrayBuffer()).slice(12, 16);
    let text = ''; for (let i = 0; i < bytes.length; i += 32768) text += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return [btoa(text), bitmap.width, bitmap.height, String.fromCharCode(...start), blob.size];
  }, png.toString('base64'));
  const buffer = Buffer.from(raw, 'base64');
  const pixels = new Uint32Array(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.length));
  const small = png8(pixels, w, h, 64); const big = png8(pixels, w, h, 128);
  writeFileSync(`tasarim/p64-${id}.png`, small.file); writeFileSync(`tasarim/p128-${id}.png`, big.file);
  console.log(id.padEnd(32), 'png', png.length, head, size, '| 64:', small.file.length, small.mean, small.worst, '| 128:', big.file.length, big.mean, big.worst, '| renk', big.unique);
  await page.close();
}
await browser.close();
