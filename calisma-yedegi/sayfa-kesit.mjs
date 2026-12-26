// node sayfa-kesit.mjs <çıktı> <belge kimliği> <seçici> <genişlik> <tema> → belge sayfasının bir bölümü
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, id, selector, width, theme = 'light', text = '100', base = 'http://localhost:6006'] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: Number(width), height: 900 }, reducedMotion: 'reduce' });
await page.goto(`${base}/iframe.html?viewMode=docs&id=${id}&globals=theme:${theme}`, { waitUntil: 'load' });
if (text !== '100') await page.addStyleTag({ content: `html{font-size:${text}%}` });
const part = page.locator(selector).first();
await part.waitFor({ timeout: 30000 });
await part.scrollIntoViewIfNeeded();
await page.waitForTimeout(1500);
await part.screenshot({ path: out });
console.log(await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth].join('/')));
await browser.close();
