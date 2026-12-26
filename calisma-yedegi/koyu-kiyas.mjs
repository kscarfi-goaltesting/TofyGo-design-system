import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const w of [390, 1280, 320]) {
  const p = await b.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await p.goto('http://localhost:6006/iframe.html?viewMode=docs&id=temel-koyu-mod--belge&globals=theme:light', { waitUntil: 'load' });
  await p.waitForSelector('.doc-compare', { timeout: 45000 }); await p.waitForTimeout(1200);
  await p.locator('.doc-compare').screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/tasarim/kiyas-${w}.png` });
  console.log(w, await p.evaluate(() => { const c = document.querySelector('.doc-compare').getBoundingClientRect(); return [Math.round(c.width), Math.round(c.height), document.documentElement.scrollWidth - innerWidth]; }));
  await p.close();
}
await b.close();
