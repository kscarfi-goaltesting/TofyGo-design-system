// Ekran örneklerini verilen genişlikte çeker: node ekranlar.mjs taban klasör genişlik yükseklik tema id…
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [base, out, w, h, theme, ...ids] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
await Promise.all(ids.map(async (id) => {
  const page = await (await browser.newContext({ viewport: { width: +w, height: +h }, reducedMotion: 'reduce' })).newPage();
  await page.goto(`${base}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme};motion:reduce`);
  await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount);
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}/${id}-${theme}-${w}x${h}.png` });
}));
await browser.close();
