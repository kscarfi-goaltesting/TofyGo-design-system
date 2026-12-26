// Kaynak sahnelerin kenarında kaç piksel farklı: tam boyda çizer, dört kenardan 6 piksel içeriye doğru komşu farkını yazar.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync, readdirSync } from 'node:fs';
const dir = '/home/user/tofygo-branding-website/site/kit/sahne/';
const files = readdirSync(dir).filter((f) => f.endsWith('.svg'));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
await Promise.all([0, 1, 2].map(async () => {
  const p = await b.newPage();
  for (let f; (f = files.shift()); ) {
    const uri = 'data:image/svg+xml;base64,' + readFileSync(dir + f).toString('base64');
    const out = await p.evaluate(async ([src, box]) => {
      const img = new Image(); img.src = src; await img.decode();
      const [w, h] = src.length > 0 && box;
      const c = new OffscreenCanvas(w, h); const g = c.getContext('2d'); g.drawImage(img, 0, 0, w, h);
      const line = (side, i) => (side === 'üst' ? g.getImageData(0, i, w, 1) : side === 'alt' ? g.getImageData(0, h - 1 - i, w, 1) : side === 'sol' ? g.getImageData(i, 0, 1, h) : g.getImageData(w - 1 - i, 0, 1, h)).data;
      const res = {};
      for (const side of ['üst', 'alt', 'sol', 'sağ']) { const rows = [...Array(8).keys()].map((i) => line(side, i)); res[side] = rows.slice(1).map((r, i) => { let d = 0; for (let k = 0; k < r.length; k++) d += Math.abs(r[k] - rows[i][k]); return +(d / r.length).toFixed(1); }).join(' '); }
      return { w, h, ...res };
    }, [uri, (() => { const [, , w, h] = readFileSync(dir + f, 'utf8').match(/viewBox="([^"]+)"/)[1].split(' ').map(Number); return [w, h]; })()]);
    console.log(f.padEnd(34), JSON.stringify(out));
  }
}));
await b.close();
