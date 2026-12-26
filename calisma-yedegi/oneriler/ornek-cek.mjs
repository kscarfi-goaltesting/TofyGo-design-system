import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const S = '/tmp/claude-0/s/845220281294/scratchpad/oneriler/';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
await Promise.all([[390, 'light'], [390, 'dark'], [1280, 'light']].map(async ([w, tema]) => {
  const p = await b.newPage({ viewport: { width: w, height: 1100 }, colorScheme: tema });
  p.on('pageerror', (e) => console.log('HATA', e.message.slice(0, 300)));
  await p.goto('http://127.0.0.1:6040/', { waitUntil: 'load', timeout: 90000 });
  const h = p.locator('#ornekler'); await h.waitFor({ timeout: 60000 }); await p.waitForTimeout(2500);
  await h.evaluate((e) => e.scrollIntoView()); await p.waitForTimeout(900);
  await p.screenshot({ path: `${S}ornek-${w}-${tema}.png` });
  console.log(w, tema, await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
}));
await b.close();
