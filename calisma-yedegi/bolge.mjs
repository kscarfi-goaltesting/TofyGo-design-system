// node bolge.mjs <çıktı> <genişlik> <ölçek> <belge kimliği> <seçici> [yükseklik sınırı]
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, width, scale, id, selector, limit = '900', theme = 'light'] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: +width, height: 900 }, deviceScaleFactor: +scale });
await page.goto(`http://127.0.0.1:6006/iframe.html?viewMode=docs&id=${id}&globals=theme:${theme}`, { waitUntil: 'load' });
await page.waitForSelector('.doc-page', { timeout: 60000 });
await page.waitForTimeout(2500);
const el = page.locator(selector).first();
await el.scrollIntoViewIfNeeded();
await page.waitForTimeout(1200);
const box = await el.boundingBox();
const top = await page.evaluate(() => scrollY);
await page.screenshot({ path: out, fullPage: true, clip: { x: 0, y: Math.max(0, box.y + top - 40), width: +width, height: Math.min(+limit, box.height + 80) } });
await browser.close();
