// İşletim sistemi açık, okur kitapta koyuyu seçiyor (ve tersi): görseller hangi dosyayı gösteriyor?
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { serve } from '/home/user/tofygo-design-system/scripts/lib/serve.ts';
const served = await serve('/tmp/claude-0/s/845220281294/scratchpad/site6', 0, '/TofyGo-design-system');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const scheme of ['light', 'dark']) {
  const p = await b.newPage({ viewport: { width: 1280, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
  await p.goto(`${served.url}/temeller/koyu-mod/`, { waitUntil: 'load' });
  const read = () => p.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await new Promise((d) => setTimeout(d, 900)); return { tema: document.documentElement.dataset.theme, zemin: getComputedStyle(document.body).backgroundColor, gorunen: [...document.images].filter((i) => /\.png/.test(i.src) && i.getBoundingClientRect().width > 0).map((i) => i.src.split('/').pop()).join(' ') }; });
  const before = await read();
  const button = p.locator('button[aria-label*="ema"], button[title*="ema"], [data-theme-toggle]').first();
  console.log(scheme, before, 'düğme', await button.count(), await button.getAttribute('aria-label').catch(() => ''));
  for (let n = 0; n < 2; n++) { await button.click(); await p.waitForTimeout(300); console.log('tık', n + 1, await read()); }
  const choice = p.getByRole('menuitemradio').or(p.getByRole('radio')).or(p.getByRole('menuitem'));
  console.log('seçenek', await choice.count());
  console.log('sonra', await read());
  await p.close();
}
await b.close(); process.exit(0);
