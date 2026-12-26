// Ebeveyn raporu satırları, öğretmen paneli ve iki çubuk: gerçek tarayıcıda ölçüm.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { existsSync } from 'node:fs';
const executablePath = existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined;
const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });
const open = async (id, width, height, text) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(`http://localhost:6006/iframe.html?id=${id}&viewMode=story`, { waitUntil: 'networkidle' });
  if (text) await page.addStyleTag({ content: `html{font-size:${text}!important}` });
  await page.waitForTimeout(900);
  return page;
};
for (const width of [320, 360, 375, 390, 430]) {
  const page = await open('ekranlar-ebeveyn-raporu--default', width, 844);
  const rows = await page.$$eval('.tg-list-item__trailing', (all) => all.map((e) => {
    const t = e.closest('.tg-list-item').querySelector('.tg-list-item__title').getBoundingClientRect(); const b = e.getBoundingClientRect();
    return `${e.textContent}: ${b.top < t.bottom ? 'sağda' : 'altta'}`;
  }));
  const paw = await page.$$eval('.tg-report-bars__cell', (all) => all.map((c) => Math.round(c.querySelector('.tg-report-bars__value').getBoundingClientRect().left - c.querySelector('.tg-report-bars__print:last-child').getBoundingClientRect().right)));
  const heads = await page.$$eval('h2', (all) => all.map((h) => Math.round(h.getBoundingClientRect().left)));
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(width, 'rapor', JSON.stringify(rows), 'pati-sayı px', paw.join(), 'başlık x', heads.join(), 'taşma', over);
  await page.close();
}
for (const [width, height, text] of [[390, 844], [360, 740], [320, 568], [390, 844, '200%'], [320, 568, '200%'], [768, 1024], [840, 1000], [1280, 800]]) {
  const page = await open('ekranlar-ogretmen-paneli--default', width, height, text);
  const seen = await page.evaluate(() => {
    const box = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; };
    const give = [...document.querySelectorAll('button')].find((b) => b.textContent.startsWith('Give a task to'));
    const g = give.getBoundingClientRect();
    return { ilkSatır: box('.tg-table__card') ?? box('.tg-table__sheet tbody tr'), buton: [Math.round(g.left), Math.round(g.top), Math.round(g.right), Math.round(g.bottom)], eylem: box('.tg-action-bar'), menü: box('.tg-navigation-bar'), pay: document.documentElement.style.scrollPaddingBlockEnd, taşma: document.documentElement.scrollWidth - innerWidth };
  });
  console.log(width, 'x', height, text ?? '', JSON.stringify(seen));
  await page.close();
}
await browser.close();
