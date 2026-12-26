import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { existsSync } from 'node:fs';
const browser = await chromium.launch({ executablePath: existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined, args: ['--no-sandbox'] });
const pairs = { 'This week': [['The school trip', '8 of 10'], ['The blue boat', 'Finished'], ['At the market', 'Finished']], 'Last week': [['In the house', 'Finished'], ['A letter home', 'Finished']] };
for (const [port, at] of [[6006, 'web'], [6007, 'native']]) for (const width of [320, 360, 390]) {
  const page = await browser.newPage({ viewport: { width, height: 1600 } });
  await page.goto(`http://localhost:${port}/iframe.html?id=ekranlar-ebeveyn-raporu--default&viewMode=story`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  for (const week of Object.keys(pairs)) {
    await page.getByRole('radio', { name: week }).click({ force: true }); await page.waitForTimeout(400);
    const rows = await page.evaluate((list) => {
      const boxes = (text) => [...document.querySelectorAll('*')].filter((e) => e.childElementCount === 0 && e.textContent === text).map((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); }).filter((b) => b.width);
      return list.map(([title, result]) => {
        const a = boxes(title)[0]; if (!a) return `${title}: yok`;
        const b = boxes(result).filter((x) => x.bottom > a.top).sort((x, y) => x.top - y.top)[0];
        return `${title}: ${b.top < a.bottom + 12 && b.left > a.right ? 'sağda, ara ' + Math.round(b.left - a.right) : 'altta'}`;
      });
    }, pairs[week]);
    console.log(at, width, week, rows.join(' | '), '| taşma', await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth));
  }
  await page.close();
}
await browser.close();
