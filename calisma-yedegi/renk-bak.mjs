import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const [w, theme] of [[390, 'light'], [1280, 'light'], [1280, 'dark']]) {
  const p = await b.newPage({ viewport: { width: w, height: 1000 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await p.goto(`http://localhost:6006/iframe.html?viewMode=docs&id=temel-renk--belge&globals=theme:${theme}`, { waitUntil: 'load' });
  await p.waitForSelector('.doc-palette', { timeout: 45000 }); await p.waitForTimeout(900);
  if (w === 1280 && theme === 'light') { await p.locator('.doc-palette__color').nth(4).hover(); await p.waitForTimeout(500); }
  await p.locator('.doc-palette').screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/tasarim/renk-${w}-${theme}.png` });
  console.log(w, theme, await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, Math.max(...[...document.querySelectorAll('.doc-palette__ink > :first-child')].map((e) => Math.round(e.getBoundingClientRect().width - e.parentElement.getBoundingClientRect().width)))]));
  await p.close();
}
await b.close();
