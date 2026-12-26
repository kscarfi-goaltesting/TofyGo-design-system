// node sema-b.mjs <önek> <tema> <genişlik> yol::şema::ad …  → yeni çizimi derlenmiş sayfanın içine koyup çeker
import { readFileSync } from 'node:fs';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { serve } from '/home/user/tofygo-design-system/scripts/lib/serve.ts';
import { drawAll } from '/home/user/tofygo-design-system/apps/kitap/src/sema.ts';
const [prefix, theme, width, ...parts] = process.argv.slice(2);
const files = drawAll();
const served = await serve('kitap-ajan-b', 0, '/TofyGo-design-system');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const part of parts) {
  const [path, name, as] = part.split('::');
  const page = await browser.newPage({ viewport: { width: Number(width), height: 1000 }, colorScheme: theme, reducedMotion: 'reduce' });
  await page.goto(`${served.url}/${path}`, { waitUntil: 'load' });
  const md = { '': 'README.md', 'surumler/': 'surumler.md' }[path] ?? `${path.slice(0, -1)}.md`;
  const alt = new RegExp(`sema/${name}\\.svg" alt="([^"]*)"`).exec(readFileSync(`/home/user/tofygo-design-system/kitap/${md}`, 'utf8'))[1];
  const wide = files.get(`sema/${name}.svg`).replace(/<title>.*?<\/title>/s, '').replace(' role="img"', ' class="sema__genis" aria-hidden="true"');
  const narrow = files.get(`sema/${name}-dar.svg`).replace(/<title>.*?<\/title>/s, '').replace(' role="img"', ' class="sema__dar" aria-hidden="true"').replace(/(id="|url\(#|href="#)([\w-]+)/g, '$1dar-$2');
  const found = await page.evaluate(([alt, html]) => {
    const text = document.createElement('textarea'); text.innerHTML = alt;
    const box = [...document.querySelectorAll('.sema__cizim')].find((b) => b.getAttribute('aria-label') === text.value) ?? null;
    if (!box) return false;
    box.innerHTML = html; box.id = 'deneme'; return true;
  }, [alt, wide + narrow]);
  if (!found) { console.log('bulunamadı', part); continue; }
  await page.waitForTimeout(200);
  await page.locator('#deneme').screenshot({ path: `${prefix}-${as}.png` });
  await page.close();
}
await browser.close(); served.close(); process.exit(0);
