import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { serve } from '/home/user/tofygo-design-system/scripts/lib/serve.ts';
const axe = readFileSync(createRequire('/home/user/tofygo-design-system/packages/react/package.json').resolve('axe-core/axe.min.js'), 'utf8');
const served = await serve('/tmp/claude-0/s/845220281294/scratchpad/kitap-ajan-b', 0, '/TofyGo-design-system');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const theme of ['light', 'dark']) for (const width of [390, 1280]) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: theme, reducedMotion: 'reduce' });
  await page.goto(`${served.url}/olmayan-sayfa/`, { waitUntil: 'load' });
  await page.evaluate(axe);
  const found = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map((v) => `${v.id} ${v.nodes.length}`));
  console.log(theme, width, 'axe:', found.length ? found : 0, 'taşma:', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'zemin:', await page.evaluate(() => getComputedStyle(document.body).backgroundColor));
  if (width === 1280 && theme === 'dark') await page.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/tasarim/b-404.png' });
  await page.close();
}
await browser.close(); served.close(); process.exit(0);
