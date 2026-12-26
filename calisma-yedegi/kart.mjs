// node kart.mjs <çıktı> <site klasörü> <yol> <genişlik> <başlık> [tema]
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { serve } from '/home/user/tofygo-design-system/scripts/lib/serve.ts';
const [out, site, path, width, title, theme = 'light'] = process.argv.slice(2);
const served = await serve(site, 0, '/TofyGo-design-system');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: Number(width), height: 900 }, colorScheme: theme, reducedMotion: 'reduce' });
await page.goto(`${served.url}/${path}`, { waitUntil: 'load' });
await page.evaluate(async () => { for (const i of document.images) { i.loading = 'eager'; await i.decode().catch(() => {}); } });
const at = await page.evaluate((t) => { const h = [...document.querySelectorAll('h2,h3')].find((x) => x.textContent.includes(t)); return h ? h.getBoundingClientRect().top + scrollY : -1; }, title);
console.log(at);
await page.screenshot({ path: out, fullPage: true, clip: { x: 0, y: Math.max(0, at - 20), width: Number(width), height: 620 } });
await browser.close(); process.exit(0);
