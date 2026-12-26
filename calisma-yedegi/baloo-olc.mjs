import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 390, height: 800 } });
await p.goto('http://localhost:6006/iframe.html?id=heading--display&viewMode=story', { waitUntil: 'load' });
await p.waitForSelector('.tg-heading', { timeout: 40000 });
const r = await p.evaluate(async () => {
  await document.fonts.ready;
  const s = getComputedStyle(document.querySelector('.tg-heading'));
  const c = document.createElement('canvas').getContext('2d');
  c.font = `${s.fontWeight} 100px ${s.fontFamily}`;
  const w = 'passport Istanbul Barcelona Flashcards Memory Objects Words Match Sprint Tasks finished Summer swimming Women mammoth camera umbrella Vocabulary Listening Speaking Writing Reading Pasaport Yolculuk Kelimeler Öğrenciler Sınıfındaki Merhaba Deniz\u2019s week Journey tomorrow'.split(' ');
  return w.map((x) => [x, +(c.measureText(x).width / 100 / [...x].length).toFixed(3)]).sort((a, b) => b[1] - a[1]);
});
console.log(JSON.stringify(r));
await b.close();
