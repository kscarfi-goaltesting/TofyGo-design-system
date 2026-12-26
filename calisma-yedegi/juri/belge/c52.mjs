import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h); c.setDefaultTimeout(6000); const p = await c.newPage();
    await p.goto(`${B}/bilesenler/grup-acilir-katman/`, { waitUntil: 'load' }); await sleep(500);
    const r = await p.evaluate(() => {
      const hs = [...document.querySelectorAll('h2')]; const a = hs.find((x) => /Hangisini/.test(x.textContent)), z = hs.find((x) => /Kim için/.test(x.textContent));
      const y = (e) => e.getBoundingClientRect().top + scrollY; const out = [];
      let n = a.nextElementSibling; while (n && n !== z) { out.push(`${n.tagName}.${n.className} h=${Math.round(n.getBoundingClientRect().height)} imgs=${n.querySelectorAll('img,svg,iframe').length} ${n.textContent.trim().replace(/\s+/g, ' ').slice(0, 160)}`); n = n.nextElementSibling; }
      return { top: Math.round(y(a)), end: Math.round(y(z)), H: document.documentElement.scrollHeight, out };
    });
    console.log(w, JSON.stringify(r, null, 1).slice(0, 3500));
    for (let k = 1; k <= 3; k++) { await p.evaluate(([t, d]) => scrollTo({ top: t - 90 + d, behavior: 'instant' }), [r.top, k * (h - 110)]); await sleep(350); await p.screenshot({ path: `${OUT}/hangisi-${w}-${k}.png` }); }
    await c.close();
  }
  console.log('süre', Date.now() - t0);
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
