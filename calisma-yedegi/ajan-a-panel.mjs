import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { existsSync } from 'node:fs';
const browser = await chromium.launch({ executablePath: existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined, args: ['--no-sandbox'] });
for (const [port, at] of [[6006, 'web'], [6007, 'native']]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(`http://localhost:${port}/iframe.html?id=ekranlar-ebeveyn-raporu--default&viewMode=story`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.getByText('The school trip', { exact: true }).first().click(); await page.waitForTimeout(700);
  console.log(at, 'panelde "8 of 10 words":', await page.getByText('8 of 10 words').count(), '| satırda "8 of 10":', await page.getByText('8 of 10', { exact: true }).count());
  await page.close();
}
await browser.close();
