import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
for (const path of ['bilesenler/celebration/', 'bilesenler/button/', 'temeller/renk/', 'bilesenler/']) {
  await p.goto(`http://localhost:6051/TofyGo-design-system/${path}`, { waitUntil: 'load' });
  const before = await p.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).length);
  const height = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 600) { await p.mouse.wheel(0, 600); await p.waitForTimeout(60); }
  await p.waitForTimeout(400);
  const after = await p.evaluate(() => [...document.images].filter((i) => i.getClientRects().length && (!i.complete || !i.naturalWidth)).map((i) => i.currentSrc || i.src));
  console.log(path, 'görsel', await p.evaluate(() => document.images.length), 'ilk ekranda bekleyen', before, 'kaydırınca açılmayan', after.length, after.slice(0, 3));
}
await b.close();
