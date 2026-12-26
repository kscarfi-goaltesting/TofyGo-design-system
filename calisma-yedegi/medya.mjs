// Örnek görseller: öğretim çizimleri 960×720, kelimeler 320×320 (saydam), sahneler 960×540 → WebP
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const A = '/home/user/tofygo-design-system/packages/art/assets/', O = '/home/user/tofygo-design-system/apps/docs/src/media/';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage();
async function make(file, out, w, h, fit, quality) {
  const raw = readFileSync(A + file);
  const type = file.endsWith('.svg') ? 'image/svg+xml' : file.endsWith('.webp') ? 'image/webp' : 'image/png';
  const url = await p.evaluate(async ([data, w, h, fit, q]) => {
    const i = new Image(); i.src = data; await i.decode();
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    const s = fit === 'cover' ? Math.max(w / i.naturalWidth, h / i.naturalHeight) : Math.min(w / i.naturalWidth, h / i.naturalHeight);
    x.drawImage(i, (w - i.naturalWidth * s) / 2, (h - i.naturalHeight * s) / 2, i.naturalWidth * s, i.naturalHeight * s);
    return c.toDataURL('image/webp', q);
  }, [`data:${type};base64,${raw.toString('base64')}`, w, h, fit, quality]);
  const buf = Buffer.from(url.split(',')[1], 'base64');
  writeFileSync(O + out, buf);
  console.log(out, buf.length);
}
for (const f of readdirSync(A + 'teaching')) await make('teaching/' + f, f.replace(/\.\w+$/, '.webp'), 960, 720, 'cover', 0.8);
for (const w of ['apple', 'umbrella', 'suitcase', 'bicycle', 'camera', 'key', 'map', 'bread', 'clock', 'orange', 'tea', 'hat']) await make(`word/${w}.svg`, `word-${w}.webp`, 320, 320, 'contain', 0.85);
for (const s of ['istanbul', 'london']) await make(`scene/${s}.svg`, `scene-${s}.webp`, 960, 540, 'cover', 0.8);
await b.close();
