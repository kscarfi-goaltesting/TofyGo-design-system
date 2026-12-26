import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { existsSync } from 'node:fs';
const browser = await chromium.launch({ executablePath: existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined, args: ['--no-sandbox'] });
for (const id of ['ekranlar-ogretmen-paneli--default', 'badge--default']) {
  const page = await browser.newPage();
  page.on('response', (r) => r.status() === 404 && console.log(id, '404', r.url()));
  await page.goto(`http://localhost:6007/iframe.html?id=${id}&viewMode=story`, { waitUntil: 'networkidle' });
  await page.close();
}
await browser.close();
