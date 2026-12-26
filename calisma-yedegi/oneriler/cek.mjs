// node cek.mjs çıktı-öneki "o=damga&tema=light" genişlik yükseklik [adım…]  adım: bekle:ms | bas:x,y | birak | yaz:ad | tus:ad | tik:yazı
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, query, w, h, ...steps] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.log('HATA', e.message.slice(0, 400)));
page.on('console', (m) => m.type() === 'error' && console.log('KONSOL', m.text().slice(0, 300)));
await page.goto(`${process.env.KOK ?? "http://127.0.0.1:6040"}/ekran.html?${query}`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1400);
let n = 0;
const shot = async (name) => { const file = `${out}-${String(++n).padStart(2, '0')}-${name}.png`; await page.screenshot({ path: file }); console.log(file); };
for (const step of steps) {
  const [verb, arg = ''] = step.split(/:(.*)/s);
  if (verb === 'bekle') await page.waitForTimeout(+arg);
  if (verb === 'bas') { const [x, y] = arg.split(',').map(Number); await page.mouse.move(x, y); await page.waitForTimeout(60); await page.mouse.down(); }
  if (verb === 'tasi') { const [x, y] = arg.split(',').map(Number); await page.mouse.move(x, y, { steps: 6 }); }
  if (verb === 'birak') await page.mouse.up();
  if (verb === 'tus') await page.keyboard.press(arg);
  if (verb === 'tusbas') await page.keyboard.down(arg);
  if (verb === 'tusbirak') await page.keyboard.up(arg);
  if (verb === 'tik') await page.getByRole('button', { name: arg }).first().click();
  if (verb === 'cek') await shot(arg);
}
await browser.close();
