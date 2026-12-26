// Belge sayfasında "Biçim" bölümünün görüntüsü.  node bicim.mjs klasör sayfa… 
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, ...pages] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
await Promise.all(pages.flatMap((id) => [[390, 'light'], [1280, 'light'], [1280, 'dark']].map(async ([w, theme]) => {
  const p = await b.newPage({ viewport: { width: w, height: 1000 } });
  await p.goto(`http://127.0.0.1:6022/TofyGo-design-system/storybook/iframe.html?id=${id}&viewMode=docs&globals=theme:${theme};motion:reduce`);
  const h = p.locator('.doc-states', { has: p.getByRole('heading', { name: 'Biçim' }) }).first();
  await h.waitFor({ timeout: 15000 });
  await h.scrollIntoViewIfNeeded();
  await p.waitForTimeout(900);
  await h.screenshot({ path: `${out}/${id}-${w}-${theme}.png` });
  await p.close();
})));
await b.close();
