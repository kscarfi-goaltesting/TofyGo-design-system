import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
for (const id of ['baslangic--belge','button--belge','temel-renk--belge']) {
  await p.goto(`http://127.0.0.1:6008/iframe.html?id=${id}&viewMode=docs`, { waitUntil: 'load' });
  await p.waitForSelector('.doc-h1', { timeout: 60000 });
  await p.waitForTimeout(2500);
  await p.screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/kitap/sb-${id}.png` });
  await p.mouse.wheel(0, 2600); await p.waitForTimeout(1200);
  await p.screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/kitap/sb-${id}-2.png` });
}
await b.close();
