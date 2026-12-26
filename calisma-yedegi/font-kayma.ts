import { readFileSync } from 'node:fs';
import { fallbackFamily } from '/home/user/tofygo-design-system/packages/brand/build/fonts.ts';
import { readBrand } from '/home/user/tofygo-design-system/packages/brand/build/read.ts';
import { openBrowser } from '/home/user/tofygo-design-system/packages/brand/build/canvas.ts';
const { browser, pages: [page] } = await openBrowser();
const texts = ['Listen once more. Which one is the bus?', 'Çocuğun bugün okuduğu ve dinlediği kelimeler burada durur. Hesabını dilediğin zaman silebilirsin.', 'New word! Tap the picture and say it. Take your time.', 'Ders yaklaşık on dakika sürer. Yeni bir şehir açıldığında sana haber veririz.'];
for (const id of ['tofygo', 'kerte', 'pirpir']) {
  const brand = readBrand(id), site = `http://${id}.test/`;
  await page.route(`${site}**`, async (route) => { const path = new URL(route.request().url()).pathname; if (path === '/') return route.fulfill({ contentType: 'text/html', body: '<!doctype html><link rel="stylesheet" href="/fonts.css"><body></body>' }); return route.fulfill({ body: readFileSync(brand.path('fonts', path.slice(1))), contentType: path.endsWith('.css') ? 'text/css' : 'font/woff2' }); });
  await page.goto(site);
  for (const face of brand.fonts.faces) {
    const rows = await page.evaluate(async ([family, fallback, weight, list]) => { await document.fonts.load(`${weight} 18px "${family}"`, list.join('')); await document.fonts.load(`${weight} 18px "${fallback}"`); const w = (f: string, t: string) => { const s = document.createElement('span'); s.style.cssText = `font:${weight} 18px/normal "${f}";white-space:nowrap;display:inline-block`; s.textContent = t; document.body.append(s); const r = s.getBoundingClientRect().width; s.remove(); return r; }; return list.map((t) => [w(family, t), w(fallback, t)] as const); }, [face.family, fallbackFamily(face.family), face.weight, texts] as const);
    console.log(id, face.file, rows.map(([a, b]) => `${a.toFixed(0)}/${b.toFixed(0)} (${((a / b - 1) * 100).toFixed(1)}%)`).join('  '));
  }
}
await browser.close();
