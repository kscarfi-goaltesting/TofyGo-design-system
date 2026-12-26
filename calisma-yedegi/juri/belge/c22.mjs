import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(6000); const p = await c.newPage();
  const h2 = async (re, off, name) => { const y = await p.evaluate((r) => { const e = [...document.querySelectorAll('h2,h3')].find((x) => new RegExp(r).test(x.textContent) && x.getClientRects().length); return e ? e.getBoundingClientRect().top + scrollY : null; }, re); if (y === null) return console.log('yok', re); await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y + off); await sleep(700); await p.screenshot({ path: `${OUT}/${name}.png` }); };
  await p.goto(`${B}/storybook/?path=/docs/temel-cizimler--belge`, { waitUntil: 'load' }); await sleep(3500);
  const f = p.frames().find((x) => /iframe\.html\?.*cizimler/.test(x.url()));
  const y = await f.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /^Logo/.test(x.textContent)); return e.getBoundingClientRect().top + scrollY; });
  await f.evaluate((v) => scrollTo({ top: v - 60, behavior: 'instant' }), y); await sleep(900); await p.screenshot({ path: `${OUT}/logo-nokta-sb.png` });
  await p.goto(`${B}/temeller/cizimler/`, { waitUntil: 'load' }); await sleep(1500); await h2('^Logo', -100, 'logo-kitap');
  await p.goto(`${B}/temeller/renk/`, { waitUntil: 'load' }); await sleep(1500); await h2('^Dokuz rol', -100, 'rol-kitap');
  // ikon seçimi: aşağıdaki ikona bas, ayrıntı nerede
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c2 = await ctx(b, w, h); const q = await c2.newPage(); q.setDefaultTimeout(6000);
    await q.goto(`${B}/storybook/?path=/docs/temel-ikonlar--belge`, { waitUntil: 'load' }); await sleep(3500);
    const g = q.frames().find((x) => /iframe\.html\?.*ikonlar/.test(x.url()));
    const t = g.locator('button', { hasText: /^umbrella$|^ticket$/ }).first(); await t.scrollIntoViewIfNeeded(); await sleep(300); const y0 = await g.evaluate(() => scrollY); await t.click(); await sleep(900);
    console.log(w, 'kaydırma önce', y0, 'sonra', await g.evaluate(() => scrollY), await g.evaluate(() => { const e = [...document.querySelectorAll('h3,strong,p,code')].filter((x) => /^(ticket|umbrella)$/.test(x.textContent.trim())); return e.map((x) => x.tagName + ' ' + Math.round(x.getBoundingClientRect().top)); }));
    await q.screenshot({ path: `${OUT}/ikon-sec-${w}.png` }); await c2.close();
  }
} catch (e) { console.log('HATA', String(e).slice(0, 400)); } finally { await b.close(); }
