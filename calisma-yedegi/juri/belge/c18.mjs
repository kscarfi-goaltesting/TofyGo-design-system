import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 390, 844); c.setDefaultTimeout(6000);
  const p = await c.newPage(); await p.goto(`${B}/storybook/?path=/docs/baslangic--belge`, { waitUntil: 'load' }); await sleep(3500);
  const f = p.frames().find((x) => /iframe\.html\?.*baslangic/.test(x.url()));
  const y = await f.evaluate(() => { const e = [...document.querySelectorAll('*')].find((x) => !x.children.length && /metro\.config\.js$/.test(x.textContent.trim())); return e.getBoundingClientRect().top + scrollY; });
  await f.evaluate((v) => scrollTo({ top: v - 260, behavior: 'instant' }), y); await sleep(500); await p.screenshot({ path: `${OUT}/kopyala-kirik-390.png` });
  console.log(await f.evaluate(() => [...document.querySelectorAll('button')].filter((x) => /Kopyala/.test(x.textContent)).map((x) => { const r = x.getBoundingClientRect(); return Math.round(r.width) + 'x' + Math.round(r.height); })));
  await c.close();
  // kitap bileşen dizini
  for (const [w, h] of [[1280, 800], [390, 844]]) { const c2 = await ctx(b, w, h); const q = await c2.newPage(); await q.goto(`${B}/bilesenler/`, { waitUntil: 'load' }); await sleep(1500); const H = await q.evaluate(() => document.documentElement.scrollHeight); console.log('bilesenler', w, H, await q.title()); for (let i = 0; i < 4; i++) { await q.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), i * (h - 60)); await sleep(600); await q.screenshot({ path: `${OUT}/kbil-${w}-${i}.png` }); } await c2.close(); }
} catch (e) { console.log('HATA', String(e).slice(0, 400)); } finally { await b.close(); }
