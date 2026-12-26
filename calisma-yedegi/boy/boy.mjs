// Android görüntüsündeki içeriğin boyunu, aynı hikâyenin tarayıcı önizlemesindeki boyuyla karşılaştırır.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const require = createRequire('/home/user/tofygo-design-system/packages/motion/package.json');
const { PNG } = require('pngjs');
const dir = process.argv[2];
const files = readdirSync(dir).filter((f) => f.endsWith('-light.png') && (!process.argv[3] || new RegExp(process.argv[3]).test(f)));
/** İçeriğin ilk ve son satırı (dp). Zemin, sol üst köşedeki renktir. */
function extent(png, perDp, top, bottom) {
  const { width, height, data } = png;
  const at = (x, y) => (y * width + x) * 4;
  const y0 = Math.round(top * perDp), y1 = height - Math.round(bottom * perDp);
  const g = at(2, Math.min(y0 + 2, height - 1));
  const differs = (y) => { let n = 0; for (let x = 0; x < width; x++) { const p = at(x, y); if (Math.abs(data[p] - data[g]) + Math.abs(data[p + 1] - data[g + 1]) + Math.abs(data[p + 2] - data[g + 2]) > 18) n++; if (n > 2) return true; } return false; };
  let first = -1, last = -1;
  for (let y = y0; y < y1; y++) if (differs(y)) { if (first < 0) first = y; last = y; }
  return first < 0 ? null : [first / perDp, last / perDp];
}
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const rows = [];
const queue = [...files];
const W = 411;
await Promise.all(Array.from({ length: 3 }, async () => {
  const page = await browser.newPage({ viewport: { width: W, height: 914 }, reducedMotion: 'reduce', deviceScaleFactor: 1 });
  for (let f = queue.shift(); f; f = queue.shift()) {
    const id = f.replace(/-light\.png$/, '');
    const png = PNG.sync.read(readFileSync(`${dir}/${f}`));
    const perDp = png.width / W;
    const a = extent(png, perDp, 50, 26);
    try {
      await page.goto(`http://127.0.0.1:6007/iframe.html?id=${id}&viewMode=story&globals=theme:light;motion:reduce`, { waitUntil: 'load' });
      await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount > 0, null, { timeout: 15000 });
      await page.waitForTimeout(450);
      const shot = PNG.sync.read(await page.screenshot({ fullPage: true, animations: 'disabled' }));
      const b = extent(shot, 1, 0, 0);
      rows.push({ id, tall: Math.round(png.height / perDp), a: a && a.map(Math.round), b: b && b.map(Math.round), ha: a ? Math.round(a[1] - a[0]) : 0, hb: b ? Math.round(b[1] - b[0]) : 0 });
    } catch (e) { rows.push({ id, error: String(e).slice(0, 120) }); }
  }
}));
await browser.close();
writeFileSync(`${dir}/../boy.json`, JSON.stringify(rows));
const bad = rows.filter((r) => !r.error && Math.abs(r.ha - r.hb) > Math.max(24, r.hb * 0.12)).sort((x, y) => Math.abs(y.ha - y.hb) - Math.abs(x.ha - x.hb));
console.log(rows.length, 'hikâye;', rows.filter((r) => r.error).length, 'açılmadı;', bad.length, 'fark');
for (const r of bad) console.log(r.id.padEnd(46), 'android', String(r.ha).padStart(5), 'önizleme', String(r.hb).padStart(5), JSON.stringify(r.a), JSON.stringify(r.b));
