import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { existsSync } from 'node:fs';
const browser = await chromium.launch({ executablePath: existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 360, height: 1400 } });
await page.goto('http://localhost:6006/iframe.html?id=ekranlar-ebeveyn-raporu--default&viewMode=story', { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
for (const title of process.argv.slice(2)) {
  const width = await page.$eval('.tg-list-item__title', (e, title) => { const s = document.createElement('span'); s.textContent = title; s.style.cssText = 'position:absolute;white-space:nowrap'; e.append(s); const w = s.getBoundingClientRect().width; s.remove(); return w; }, title);
  console.log(title, width.toFixed(1), width + 12 + 59.5 <= 192.1 ? "360'ta sığar" : 'sığmaz');
}
await browser.close();
