import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h); const q = await c.newPage(); q.setDefaultTimeout(6000);
    await q.goto(`${B}/bilesenler/grup-form/`, { waitUntil: 'load' }); await sleep(1200); console.log(q.url().replace(B, ''), await q.title(), await q.evaluate(() => document.documentElement.scrollHeight));
    for (let i = 0; i < 3; i++) { await q.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), i * (h - 60)); await sleep(700); await q.screenshot({ path: `${OUT}/kgrup-${w}-${i}.png` }); }
    await c.close();
  }
} catch (e) { console.log('HATA', String(e).slice(0, 400)); } finally { await b.close(); }
