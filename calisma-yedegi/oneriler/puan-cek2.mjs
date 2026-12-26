import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const [w, h, tema] of [[390, 1400, 'light'], [1280, 1000, 'light'], [390, 1400, 'dark']]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, colorScheme: tema });
  page.on('pageerror', (e) => console.log('HATA', e.message.slice(0, 300)));
  await page.goto('http://127.0.0.1:6040/', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#puanlar', { timeout: 40000 });
  await page.waitForTimeout(1500);
  await page.locator('#puanlar button').first().click(); await page.waitForTimeout(500); const y = await page.evaluate(() => document.querySelector('#puanlar').getBoundingClientRect().top + scrollY - 20);
  await page.evaluate((top) => scrollTo(0, top), y);
  await page.waitForTimeout(700);
  await page.screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/oneriler/puan-${w}-${tema}.png` });
  console.log(w, tema, await page.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight]));
  await page.close();
}
await browser.close();
