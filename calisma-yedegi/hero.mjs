import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, theme, width, ...ids] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let i = 0;
for (const id of ids) {
  const page = await browser.newPage({ viewport: { width: Number(width), height: 760 }, reducedMotion: 'reduce' });
  await page.goto(`http://localhost:6006/iframe.html?viewMode=docs&id=${id}&globals=theme:${theme}`, { waitUntil: 'load' });
  await page.locator('.doc-hero, [class*=doc-hero]').first().waitFor({ timeout: 30000 });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}-${i++}.png` });
  await page.close();
}
await browser.close();
