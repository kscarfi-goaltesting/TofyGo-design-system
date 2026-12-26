// node koyu-b.mjs <önek> <tema> yol=seçici=ad…  → koyu temada kitaptan parçalar
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { serve } from '/home/user/tofygo-design-system/scripts/lib/serve.ts';
const [prefix, theme, ...parts] = process.argv.slice(2);
const served = await serve('kitap-ajan-b', 0, '/TofyGo-design-system');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const part of parts) {
  const [path, selector, name] = part.split('::');
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 }, colorScheme: theme, reducedMotion: 'reduce' });
  await page.goto(`${served.url}/${path}`, { waitUntil: 'load' });
  await page.addStyleTag({ content: '.atla{display:none!important}.ust{position:static!important}' });
  await page.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.race([Promise.all([...document.images].map((i) => i.decode().catch(() => 0))), new Promise((d) => setTimeout(d, 5000))]); });
  await page.waitForTimeout(250);
  const target = page.locator(selector).first();
  await target.scrollIntoViewIfNeeded();
  await target.screenshot({ path: `${prefix}-${name}.png` });
  await page.close();
}
await browser.close(); served.close(); process.exit(0);
