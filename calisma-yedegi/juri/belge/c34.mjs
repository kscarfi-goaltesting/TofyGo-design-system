import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800, { extra: { permissions: ['clipboard-read', 'clipboard-write'] } }); c.setDefaultTimeout(6000); const p = await c.newPage();
  for (const u of ['/bilesenler/button/', '/baslangic/kurulum/', '/baslangic/ilk-ekran/']) {
    await p.goto(B + u, { waitUntil: 'load' }); await sleep(700);
    const n = await p.locator('button', { hasText: /^Kopyala$/ }).count(); const vis = await p.evaluate(() => [...document.querySelectorAll('button')].filter((x) => /Kopyala/.test(x.textContent) && x.getClientRects().length).length);
    const k = p.locator('button:visible', { hasText: 'Kopyala' }).first(); await k.scrollIntoViewIfNeeded(); await k.click(); await sleep(250);
    const label = await k.textContent(); const clip = await p.evaluate(() => navigator.clipboard.readText());
    console.log(u, 'buton', n, 'görünür', vis, 'etiket', label.trim(), 'pano', JSON.stringify(clip.slice(0, 200)));
    if (u.includes('button')) await p.screenshot({ path: `${OUT}/kitap-kopya.png` });
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
