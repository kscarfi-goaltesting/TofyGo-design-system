import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 190, height: 600 } });
await p.goto('http://localhost:6006/iframe.html?viewMode=story&id=game-card--large&globals=theme:light');
await p.waitForSelector('.tg-game-card__drawing svg, .tg-game-card svg');
await p.waitForTimeout(500);
console.log(await p.evaluate(() => {
  const r = (q) => { const e = document.querySelector(q); const x = e.getBoundingClientRect(); return [q, Math.round(x.left * 10) / 10, Math.round(x.top * 10) / 10, Math.round(x.width * 10) / 10, Math.round(x.height * 10) / 10].join(' '); };
  const paw = getComputedStyle(document.querySelector('.tg-game-card .tg-face-paw'));
  return [r('.tg-game-card'), r('.tg-game-card__stage'), r('.tg-game-card__art'), r('.tg-game-card .tg-face-paw'), r('.tg-game-card__title'), r('.tg-whole'), 'bottom ' + paw.bottom, 'font ' + getComputedStyle(document.querySelector('.tg-whole')).fontSize].join('\n');
}));
await b.close();
