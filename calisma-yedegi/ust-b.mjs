// node ust-b.mjs <çıktı> <ölçek> [hikâye]  → Cevap ekranının üst satırı: web/native × genişlik × tema, tek sayfada.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, scale = '3', story = 'ekranlar-cevap--default', text = '100'] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const cells = [];
for (const width of [320, 390]) for (const theme of ['light', 'dark']) for (const [name, base] of [['web', 'http://127.0.0.1:6006'], ['native', 'http://127.0.0.1:6107']]) {
  const page = await browser.newPage({ viewport: { width, height: 844 }, deviceScaleFactor: Number(scale), reducedMotion: 'reduce' });
  await page.goto(`${base}/iframe.html?id=${story}&viewMode=story&globals=theme:${theme};motion:reduce;text:${text}`, { waitUntil: 'load' });
  await page.getByRole('progressbar').waitFor();
  await page.waitForTimeout(500);
  const shot = await page.screenshot({ clip: { x: 0, y: 0, width, height: 190 } });
  cells.push(`<div>${name} ${width} ${theme}<br><img style="width:${width * 2}px" src="data:image/png;base64,${shot.toString('base64')}"></div>`);
  await page.close();
}
const sheet = await browser.newPage({ viewport: { width: 1660, height: 1000 } });
await sheet.setContent(`<body style="margin:10px;display:grid;grid-template-columns:auto auto;justify-content:start;gap:12px;background:#999;font:14px sans-serif">${cells.join('')}`);
await sheet.waitForTimeout(300);
await sheet.screenshot({ path: out, fullPage: true });
await browser.close();
