import { createRequire } from 'node:module';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage();
const A = '/home/user/tofygo-design-system/kitap/.gitbook/assets/';
const all = readdirSync(A, { recursive: true }).filter((f) => f.endsWith('.webp')).sort();
const pick = all.filter((_, i) => i % 40 === 0);
const sum = {};
for (const f of pick) {
  const r = await p.evaluate(async (data) => {
    const bm = await createImageBitmap(await (await fetch('data:image/webp;base64,' + data)).blob());
    const c = new OffscreenCanvas(bm.width, bm.height); const g = c.getContext('2d'); g.drawImage(bm, 0, 0);
    const out = {};
    for (const q of [0.5, 0.7]) out['q' + q] = (await c.convertToBlob({ type: 'image/webp', quality: q })).size;
    for (const n of [48, 96]) {
      const im = g.getImageData(0, 0, bm.width, bm.height); const px = new Uint32Array(im.data.buffer);
      const count = new Map(); for (const v of px) count.set(v, (count.get(v) ?? 0) + 1);
      const pal = [...count].sort((a, b) => b[1] - a[1]).slice(0, n).map(([v]) => v);
      const near = new Map(); const d = (a, b) => { let s = 0; for (const k of [0, 8, 16]) { const t = ((a >> k) & 255) - ((b >> k) & 255); s += t * t; } return s; };
      let err = 0;
      for (let i = 0; i < px.length; i++) { let v = near.get(px[i]); if (v === undefined) { let m = Infinity; for (const q of pal) { const t = d(px[i], q); if (t < m) { m = t; v = q; } } near.set(px[i], v); } err += v === px[i] ? 0 : d(px[i], v); px[i] = v; }
      const c2 = new OffscreenCanvas(bm.width, bm.height); c2.getContext('2d').putImageData(im, 0, 0);
      out['p' + n] = (await c2.convertToBlob({ type: 'image/webp', quality: 1 })).size; out['e' + n] = Math.sqrt(err / px.length);
    }
    return out;
  }, readFileSync(A + f).toString('base64'));
  const now = readFileSync(A + f).length;
  sum.now = (sum.now ?? 0) + now; for (const k in r) sum[k] = (sum[k] ?? 0) + r[k];
  sum.best = (sum.best ?? 0) + Math.min(now, r['q0.7'], r.e96 < 2 ? r.p96 : 1e9);
  console.log(f, now, JSON.stringify(r));
}
console.log(pick.length, JSON.stringify(sum));
await b.close();
