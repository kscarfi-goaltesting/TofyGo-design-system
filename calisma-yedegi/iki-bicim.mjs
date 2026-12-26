// "İki biçim" bölümü: node iki-bicim.mjs  (SITE ortamı)
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const site = process.env.SITE.replace(/\/$/, ''), S = '/tmp/claude-0/s/845220281294/scratchpad/';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
await Promise.all([[390, 'light'], [390, 'dark'], [1280, 'light']].map(async ([w, theme]) => {
  const c = await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: theme, reducedMotion: 'reduce' }); const p = await c.newPage();
  await p.goto(`${site}/storybook/iframe.html?id=temel-bosluk--belge&viewMode=story&globals=theme:${theme}`, { waitUntil: 'load', timeout: 60000 });
  const h = p.getByText('İki biçim', { exact: true }).first(); await h.waitFor({ timeout: 60000 }); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
  await h.evaluate((e) => { const r = e.getBoundingClientRect(); window.scrollTo(0, r.top + scrollY - 340); }); await p.waitForTimeout(500);
  await p.screenshot({ path: `${S}iki-bicim-${w}-${theme}.png` }); await c.close();
}));
await b.close();
