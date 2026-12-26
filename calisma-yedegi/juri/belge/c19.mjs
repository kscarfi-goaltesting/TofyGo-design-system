import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h); const q = await c.newPage(); q.setDefaultTimeout(6000);
    await q.goto(`${B}/bilesenler/`, { waitUntil: 'load' }); await sleep(800);
    const hrefs = await q.evaluate(() => [...document.querySelectorAll('main a[href]')].slice(0, 16).map((a) => a.textContent.trim().slice(0, 30) + ' -> ' + a.getAttribute('href')));
    if (w === 1280) console.log(hrefs);
    const y = await q.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /Hepsi bir arada/.test(x.textContent)); return e.getBoundingClientRect().top + scrollY; });
    const H = await q.evaluate(() => document.documentElement.scrollHeight); console.log(w, 'liste başı', Math.round(y), 'sayfa', H, 'liste boyu', Math.round(H - y));
    await q.evaluate((v) => scrollTo({ top: v + 1200, behavior: 'instant' }), y); await sleep(500); await q.screenshot({ path: `${OUT}/kbil-liste-${w}.png` });
    await q.goto(`${B}/bilesenler/form/`, { waitUntil: 'load' }).catch(() => {}); await sleep(900); console.log(q.url().replace(B, ''), await q.title(), await q.evaluate(() => document.documentElement.scrollHeight));
    for (let i = 0; i < 3; i++) { await q.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), i * (h - 60)); await sleep(500); await q.screenshot({ path: `${OUT}/kform-${w}-${i}.png` }); }
    await c.close();
  }
} catch (e) { console.log('HATA', String(e).slice(0, 400)); } finally { await b.close(); }
