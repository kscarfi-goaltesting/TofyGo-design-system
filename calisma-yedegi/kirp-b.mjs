// node kirp-b.mjs <site klasörü> <genişlik> <ölçek> <tema> <önek> seçici=ad…  (seçici: css)
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { serve } from '/home/user/tofygo-design-system/scripts/lib/serve.ts';
const [site, width, scale, theme, prefix, ...parts] = process.argv.slice(2);
const served = await serve(site, 0, '/TofyGo-design-system');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: Number(width), height: 900 }, deviceScaleFactor: Number(scale), colorScheme: theme, reducedMotion: 'reduce' });
page.on('console', (m) => m.type() === 'error' && console.log('HATA', m.text().slice(0, 160)));
await page.goto(`${served.url}/`, { waitUntil: 'load' });
await page.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.race([Promise.all([...document.images].map((i) => i.decode().catch(() => 0))), new Promise((d) => setTimeout(d, 5000))]); });
await page.waitForTimeout(400);
for (const part of parts) {
  const at = part.lastIndexOf('=');
  const [selector, name] = [part.slice(0, at), part.slice(at + 1)];
  const target = page.locator(selector).first();
  await target.scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  await target.screenshot({ path: `${prefix}-${name}.png` });
}
console.log('taşma', await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]));
await browser.close(); served.close?.(); process.exit(0);
