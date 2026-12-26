// Uzun kolajı okunur parçalara böler: node dilimle.mjs çıktıKlasörü parçaBoyu ölçek dosya…
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync, mkdirSync } from 'node:fs';
import { basename } from 'node:path';
const [out, tall, scale, ...files] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const f of files) {
  const p = await b.newPage({ viewport: { width: Math.round(1600 * scale), height: 1000 } });
  await p.setContent(`<body style="margin:0"><img style="width:${1600 * scale}px;display:block" src="data:image/jpeg;base64,${readFileSync(f).toString('base64')}"></body>`);
  await p.waitForFunction(() => document.images[0].complete);
  const h = await p.evaluate(() => document.images[0].getBoundingClientRect().height);
  const step = tall * scale;
  let i = 0;
  for (let y = 0; y < h; y += step) {
    const height = Math.min(step, h - y);
    await p.screenshot({ path: `${out}/${basename(f, '.jpg')}-${++i}.jpg`, type: 'jpeg', quality: 82, clip: { x: 0, y, width: 1600 * scale, height }, fullPage: true });
  }
  console.log(basename(f), i);
  await p.close();
}
await b.close();
