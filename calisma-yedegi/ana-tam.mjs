// node ana-tam.mjs <çıktı öneki> <yol> <genişlik> <tema>  — sayfayı sonuna kadar kaydırıp tembel görselleri yükler, bütününü çeker
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, path, width, theme] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: Number(width), height: 900 }, deviceScaleFactor: 1, colorScheme: theme, reducedMotion: 'reduce' });
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 160)));
page.on('requestfailed', (r) => errors.push('istek ' + r.url().slice(-80)));
await page.goto(`http://127.0.0.1:6056/TofyGo-design-system/${path}`, { waitUntil: 'load' });
const total = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < total; y += 600) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(120); }
await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(300);
const broken = await page.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.currentSrc.slice(-60)));
await page.screenshot({ path: out, fullPage: true });
console.log(width, theme, total, 'taşma', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'yüklenmeyen', broken.length, broken.slice(0, 3), errors.slice(0, 3));
await browser.close();
