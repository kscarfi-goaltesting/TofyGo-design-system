// node kitap-bak.mjs <çıktı> <site klasörü> <yol> <genişlik> <ölçek> [tema] [yükseklik]
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { serve } from '/home/user/tofygo-design-system/scripts/lib/serve.ts';
const [out, site, path, width, scale, theme = 'light', height] = process.argv.slice(2);
const served = await serve(site, 0, '/TofyGo-design-system');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: Number(width), height: 900 }, deviceScaleFactor: Number(scale), colorScheme: theme, reducedMotion: 'reduce' });
page.on('console', (m) => m.type() === 'error' && console.log('HATA', m.text().slice(0, 160)));
const answer = await page.goto(`${served.url}/${path}`, { waitUntil: 'load' });
await page.waitForTimeout(700);
const total = await page.evaluate(() => document.documentElement.scrollHeight);
await page.screenshot({ path: out, fullPage: true, clip: { x: 0, y: 0, width: Number(width), height: Math.min(total, Number(height ?? 2600)) } });
console.log(answer.status(), await page.title(), total, await page.evaluate(() => document.documentElement.scrollWidth));
await browser.close(); process.exit(0);
