// "Not yet" anı: azaltılmış ve tam harekette 1,0 / 4,5 sn'de Tofy. Tek sayfada.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const cells = [];
for (const [name, base] of [['web', 'http://127.0.0.1:6006'], ['native', 'http://127.0.0.1:6107']]) for (const motion of ['reduce', 'full']) for (const wait of [1000, 4500]) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: motion === 'reduce' ? 'reduce' : 'no-preference' });
  await page.goto(`${base}/iframe.html?id=ekranlar-cevap--not-yet&viewMode=story&globals=theme:light;motion:${motion}`, { waitUntil: 'load' });
  await page.getByText('Not yet. Listen').first().waitFor();
  await page.waitForTimeout(wait);
  const shot = await page.screenshot({ clip: { x: 0, y: 610, width: 390, height: 234 } });
  cells.push(`<div>${name} ${motion} ${wait} ms<br><img src="data:image/png;base64,${shot.toString('base64')}"></div>`);
  await page.close();
}
const sheet = await browser.newPage({ viewport: { width: 1640, height: 540 } });
await sheet.setContent(`<body style="margin:10px;display:grid;grid-template-columns:repeat(4,auto);justify-content:start;gap:12px;background:#999;font:14px sans-serif">${cells.join('')}`);
await sheet.waitForTimeout(300);
await sheet.screenshot({ path: 'tasarim/b-poz.png' });
await browser.close();
