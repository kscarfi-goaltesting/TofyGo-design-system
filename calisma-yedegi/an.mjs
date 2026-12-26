import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 900 } });
const D = '/tmp/claude-0/s/845220281294/scratchpad/kitap/an-';
for (const id of ['dialog', 'action-bar', 'accordion', 'table']) for (const w of [390, 700]) {
  await p.setViewportSize({ width: w, height: 900 });
  await p.goto(`http://127.0.0.1:6008/iframe.html?id=${id}--belge&viewMode=docs`); await p.waitForSelector('.doc-anatomy__stage'); await p.waitForTimeout(1500);
  const l = p.locator('.doc-anatomy__stage').first(); await l.scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
  const box = await l.boundingBox(); console.log(id, w, box.width, box.height);
  if (box.height < 3000) await l.screenshot({ path: `${D}${id}-${w}.png` });
}
await b.close();
