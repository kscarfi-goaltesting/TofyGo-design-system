import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
for (const w of [390, 820, 1280]) {
  await p.setViewportSize({ width: w, height: 800 });
  await p.goto('http://127.0.0.1:6006/iframe.html?id=ekranlar-ogretmen-paneli--default&viewMode=story', { waitUntil: 'load' });
  await p.waitForSelector('.ds-table'); await p.waitForTimeout(400);
  console.log(w, JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('.ds-table__select')].slice(0, 3).map((cell) => {
    const press = cell.querySelector('.ds-choice'); const r = press.getBoundingClientRect(); const s = getComputedStyle(press, '::before');
    const next = cell.nextElementSibling ?? cell.parentElement.nextElementSibling; const range = document.createRange(); const text = document.createTreeWalker(next, 4).nextNode(); range.selectNodeContents(text);
    const cr = cell.getBoundingClientRect();
    return { hücre: [cr.left, cr.right], kutu: [r.left, r.right, r.top, r.bottom], önce: [s.left, s.right, s.width], yazı: range.getBoundingClientRect().left, metin: text.data, mark: cell.querySelector('.ds-choice__box, .ds-choice__mark, [class*=box]')?.getBoundingClientRect().toJSON() };
  }))));
}
await b.close();
