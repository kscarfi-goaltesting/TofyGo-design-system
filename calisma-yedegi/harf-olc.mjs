import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 390, height: 800 } });
await p.goto('http://localhost:6006/iframe.html?viewMode=story&id=game-card--overview&globals=theme:light');
await p.waitForSelector('.tg-game-card__title');
const out = await p.evaluate(async () => {
  await document.fonts.ready;
  const title = getComputedStyle(document.querySelector('.tg-game-card__title'));
  const body = getComputedStyle(document.querySelector('.tg-game-card__description'));
  const context = document.createElement('canvas').getContext('2d');
  const letters = [...'abcçdefgğhıijklmnoöpqrsştuüvwxyzABCÇDEFGĞHIİJKLMNOÖPQRSŞTUÜVWXYZ0123456789’.,!?'];
  const fonts = { baloo: `${title.fontWeight} 100px ${title.fontFamily}`, atkinson: `700 100px ${body.fontFamily}` };
  await Promise.all(Object.values(fonts).map((font) => document.fonts.load(font, letters.join(''))));
  const result = {};
  for (const [name, font] of Object.entries(fonts)) { context.font = font; result[name] = letters.map((letter) => [letter, Math.round(context.measureText(letter).width) / 100]).sort((x, y) => x[1] - y[1]); }
  return { fonts, result };
});
console.log(out.fonts);
for (const [name, list] of Object.entries(out.result)) console.log(name, list.map(([l, w]) => l + w).join(' '));
await b.close();
