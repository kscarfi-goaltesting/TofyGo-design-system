// Koyu temada: her sayfadaki ışıklı yerlerin yazı/zemin kontrastı, kartın odak halkası ve birkaç kesit
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { serve } from '/home/user/tofygo-design-system/scripts/lib/serve.ts';
import { read } from '/home/user/tofygo-design-system/apps/kitap/src/kitap.ts';
const served = await serve('kitap-ajan-b', 0, '/TofyGo-design-system');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 }, colorScheme: 'dark', reducedMotion: 'reduce' });
const { pages } = read();
let checked = 0, texts = 0; const low = []; const kinds = {};
for (const { slug } of pages) {
  await page.goto(`${served.url}/${slug}`, { waitUntil: 'domcontentloaded' });
  const found = await page.evaluate(() => {
    const lum = ([r, g, b]) => { const f = [r, g, b].map((c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2]; };
    const parse = (c) => (c.match(/[\d.]+/g) ?? []).map(Number);
    const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
    const backOf = (e) => { for (let n = e; n; n = n.parentElement) { const c = parse(getComputedStyle(n).backgroundColor); if (c.length && (c[3] ?? 1) > 0) return c; } return [255, 255, 255]; };
    const out = [];
    for (const lit of document.querySelectorAll('[data-lit]')) {
      if (lit.closest('svg')) continue;
      const kind = lit.className || lit.tagName;
      const walker = document.createTreeWalker(lit, NodeFilter.SHOW_TEXT);
      let worst = 99, count = 0, what = '';
      while (walker.nextNode()) { const t = walker.currentNode; if (!t.textContent.trim()) continue; const e = t.parentElement; const r = ratio(parse(getComputedStyle(e).color), backOf(e)); count++; if (r < worst) { worst = r; what = t.textContent.trim().slice(0, 40); } }
      out.push({ kind, ton: lit.dataset.ton ?? lit.dataset.tur ?? '', zemin: getComputedStyle(lit).backgroundColor, worst, count, what });
    }
    return out;
  });
  for (const f of found) { checked++; texts += f.count; const key = `${f.kind} ${f.ton} ${f.zemin}`; kinds[key] ??= [0, 99]; kinds[key][0]++; kinds[key][1] = Math.min(kinds[key][1], f.worst); if (f.worst < 4.5) low.push(`${slug} ${f.kind} ${f.ton} ${f.worst.toFixed(2)} "${f.what}"`); }
}
console.log({ sayfa: pages.length, isikliYer: checked, yazi: texts, dusuk: low.slice(0, 20) });
for (const [k, [c, w]] of Object.entries(kinds)) console.log(String(c).padStart(4), w === 99 ? '  -  ' : w.toFixed(2).padStart(5), k);
await page.goto(`${served.url}/bilesenler/`, { waitUntil: 'load' });
for (const tone of ['mint', 'paper']) {
  const card = page.locator(`.kart[data-ton="${tone}"]`).first();
  await page.keyboard.press('Tab'); await card.focus();
  console.log(tone, await card.evaluate((e) => { const s = getComputedStyle(e); return { odak: s.outlineColor, stil: s.outlineStyle, bosluk: s.outlineOffset, kalinlik: s.outlineWidth }; }));
}
const shot = await page.locator('.kart[data-ton="paper"]').first().boundingBox();
await page.screenshot({ path: 'tasarim/b-odak-koyu.png', clip: { x: shot.x - 16, y: shot.y - 16, width: shot.width * 2 + 48, height: shot.height + 32 } });
for (const [slug, selector, name] of [['temeller/hareket/', '.not[data-tur="warning"]', 'uyari'], ['metin/yasak-sozler/', '.not[data-tur="success"]', 'basari'], ['temeller/cizimler/', '.galeri', 'galeri'], ['temeller/ses/', '.git[data-lit]', 'git']]) {
  await page.goto(`${served.url}/${slug}`, { waitUntil: 'load' });
  const t = page.locator(selector).first();
  if (!(await t.count())) { console.log('yok', slug, selector); continue; }
  await t.scrollIntoViewIfNeeded(); await page.waitForTimeout(300); await t.screenshot({ path: `tasarim/b-isik-${name}.png` });
}
await browser.close(); served.close(); process.exit(0);
