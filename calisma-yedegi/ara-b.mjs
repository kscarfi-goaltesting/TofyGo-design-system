// Ara genişliklerde üç bölümün ölçüsü ve taşması; atlama bağlantısının gerçek yeri.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { serve } from '/home/user/tofygo-design-system/scripts/lib/serve.ts';
const served = await serve('kitap-ajan-b', 0, '/TofyGo-design-system');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const width of [320, 390, 640, 768, 1024, 1280, 1600]) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  await page.goto(`${served.url}/`, { waitUntil: 'load' });
  await page.evaluate(async () => { for (const i of document.images) i.loading = 'eager'; await Promise.race([Promise.all([...document.images].map((i) => i.decode().catch(() => 0))), new Promise((d) => setTimeout(d, 5000))]); });
  console.log(width, JSON.stringify(await page.evaluate(() => {
    const r = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top + scrollY), Math.round(b.width), Math.round(b.height)]; };
    const seen = (e) => e.getBoundingClientRect().width > 0;
    return {
      tasma: document.documentElement.scrollWidth - innerWidth,
      atla: Math.round(document.querySelector('.atla').getBoundingClientRect().bottom),
      parca: [...document.querySelectorAll('.govde--genis .kart__resim > span')].filter(seen).map(r),
      ekran: [...document.querySelectorAll('.govde--genis .sutunlar .canli__resim img')].filter(seen).map(r),
      baslik: [...document.querySelectorAll('.govde--genis .sutunlar:has(.canli) h3')].map((e) => r(e)[1]),
      soz: [...document.querySelectorAll('.govde--genis .sutunlar > div > .gorsel[data-tur]')].filter(seen).map(r),
    };
  })));
  if ([640, 768, 1024].includes(width)) await page.locator('.kartlar > li:nth-child(4)').screenshot({ path: `tasarim/b-3-bil-${width}.png` });
  await page.close();
}
await browser.close(); served.close(); process.exit(0);
