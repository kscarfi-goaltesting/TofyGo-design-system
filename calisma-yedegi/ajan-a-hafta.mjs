import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { existsSync } from 'node:fs';
const browser = await chromium.launch({ executablePath: existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined, args: ['--no-sandbox'] });
const texts = process.argv.slice(2);
for (const width of [360, 375, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 1400 } });
  await page.goto('http://localhost:6006/iframe.html?id=ekranlar-ebeveyn-raporu--default&viewMode=story', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  const read = () => page.$$eval('.tg-list-item', (all) => all.map((row) => {
    const t = row.querySelector('.tg-list-item__title'), r = row.querySelector('.tg-list-item__trailing');
    const range = document.createRange(); range.selectNodeContents(t); const a = range.getBoundingClientRect(), b = r.getBoundingClientRect();
    return `${t.textContent} (${a.width.toFixed(1)}) + ${r.textContent} (${b.width.toFixed(1)}): ${b.top < a.bottom ? 'sağda, ara ' + (b.left - a.right).toFixed(1) : 'altta'}`;
  }));
  console.log(width, await read());
  for (const text of texts) {
    await page.$eval('.tg-list-item__trailing', (e, text) => { (e.querySelector('*:not(:has(*))') ?? e).textContent = text; }, text);
    console.log(width, 'aday', (await read())[0]);
  }
  await page.getByRole('radio', { name: 'Last week' }).check({ force: true }); await page.waitForTimeout(400);
  console.log(width, 'geçen hafta', await read());
  await page.close();
}
await browser.close();
