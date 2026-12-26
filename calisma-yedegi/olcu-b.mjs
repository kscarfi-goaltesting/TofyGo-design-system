import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const root = '/home/user/tofygo-design-system/kitap/.gitbook/assets/';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 800, height: 800 } });
for (const f of ['tofy/listen.svg', 'tofy/jump.svg', 'cizim/stamp/istanbul.svg', 'cizim/neighbour/child-on-bicycle.svg', 'kapak/flash-card--default-dar.webp', 'kapak/journey-map--default-dar.webp', 'kapak/passport-page--default-dar.webp', 'kapak/report-card--default-dar.webp', 'kapak/report-bars--default-dar.webp', 'kapak/grid--default-dar.webp', 'kapak/audio-player--default-dar.webp', 'kapak/word-card--default-dar.webp', 'kapak/stamp--default-dar.webp', 'kapak/calendar--default-dar.webp', 'kapak/city-window--default-dar.webp', 'kapak/day-done--default-dar.webp', 'kapak/celebration--default-dar.webp']) {
  const type = f.endsWith('.svg') ? 'image/svg+xml' : 'image/webp';
  const r = await p.evaluate(async (src) => {
    const i = new Image(); i.src = src; await i.decode();
    const w = i.naturalWidth > 800 ? 714 : (src.includes('svg') ? 512 : i.naturalWidth), h = Math.round(w * i.naturalHeight / i.naturalWidth);
    const c = new OffscreenCanvas(w, h).getContext('2d'); c.drawImage(i, 0, 0, w, h);
    const d = c.getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = 0, y1 = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 20) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return { w, h, sol: +(x0 / w).toFixed(3), sag: +(1 - (x1 + 1) / w).toFixed(3), ust: +(y0 / h).toFixed(3), alt: +(1 - (y1 + 1) / h).toFixed(3), px: [x0, y0, x1 + 1, y1 + 1] };
  }, `data:${type};base64,${readFileSync(root + f).toString('base64')}`).catch((e) => e.message.split('\n')[0]);
  console.log(f, JSON.stringify(r));
}
await b.close();
