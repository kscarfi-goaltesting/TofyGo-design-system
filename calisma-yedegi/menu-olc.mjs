import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 390, height: 800 } });
await p.goto('http://localhost:6006/iframe.html?id=navigation-bar--default&viewMode=story', { waitUntil: 'load' });
await p.waitForTimeout(2500);
const r = await p.evaluate(async () => {
  await document.fonts.ready;
  const s = getComputedStyle(document.querySelector('.tg-navigation__label'));
  const c = document.createElement('canvas').getContext('2d');
  c.font = `${s.fontWeight} 16px ${s.fontFamily}`;
  const w = 'Yolculuk Oyunlar Pasaport Kelime Kelimeler Ben sayfa Dersler Ayarlar Profil Journey Games Passport Words Me Home Lessons Rapor Sınıflar Öğrenciler Raporlar Çocuklar'.split(' ');
  return { weight: s.fontWeight, size: s.fontSize, list: Object.fromEntries(w.map((x) => [x, +c.measureText(x).width.toFixed(1)])) };
});
console.log(JSON.stringify(r));
await b.close();
