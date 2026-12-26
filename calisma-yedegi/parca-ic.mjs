import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 560, height: 1000 } });
page.on('console', (m) => m.type() === 'error' && console.log('HATA', m.text().slice(0, 200)));
await page.goto(`http://127.0.0.1:6006/iframe.html?viewMode=docs&id=${process.argv[2]}--belge&globals=theme:light`, { waitUntil: 'load' });
await page.locator('.doc-anatomy__stage').scrollIntoViewIfNeeded(); await page.waitForTimeout(2500);
console.log(await page.evaluate(() => {
  const stage = document.querySelector('.doc-anatomy__stage');
  return JSON.stringify([...stage.querySelectorAll('img, svg:not(.doc-anatomy__lines), canvas')].map((el) => { const b = el.getBoundingClientRect(); const s = stage.getBoundingClientRect(); return [el.tagName, el.getAttribute('class') ?? el.getAttribute('src')?.slice(0, 60), el.complete, el.naturalWidth, Math.round(b.x - s.x), Math.round(b.y - s.y), Math.round(b.width), Math.round(b.height), el.parentElement.className]; }), null, 0) + '\n' + [...stage.querySelectorAll('.doc-anatomy__lines path')].map((p) => p.getAttribute('d')).join(' | ');
}));
await browser.close();
