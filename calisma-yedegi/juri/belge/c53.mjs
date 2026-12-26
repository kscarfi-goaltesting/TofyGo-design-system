import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
const R = (e) => { const r = e.getBoundingClientRect(); return `${Math.round(r.left)}..${Math.round(r.right)} x ${Math.round(r.top + scrollY)}..${Math.round(r.bottom + scrollY)} (${Math.round(r.width)}x${Math.round(r.height)})`; };
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h); c.setDefaultTimeout(6000); const p = await c.newPage();
    await p.goto(`${B}/`, { waitUntil: 'load' }); await sleep(400);
    console.log(w, 'ana', JSON.stringify(await p.evaluate(() => {
      const R = (e) => { const r = e.getBoundingClientRect(); return `x ${Math.round(r.left)}-${Math.round(r.right)} y ${Math.round(r.top + scrollY)}-${Math.round(r.bottom + scrollY)} (${Math.round(r.width)}x${Math.round(r.height)})`; };
      const o = {}; for (const h of document.querySelectorAll('h2,h3')) { let e = h; for (let i = 0; i < 4 && e.parentElement; i++) { e = e.parentElement; const bg = getComputedStyle(e).backgroundColor; if (bg !== 'rgba(0, 0, 0, 0)') { o[h.textContent.trim().slice(0, 24)] = `${R(e)} ${bg}`; break; } } if (!o[h.textContent.trim().slice(0, 24)]) o[h.textContent.trim().slice(0, 24)] = 'baslik ' + R(h); }
      return o;
    }), null, 1));
    await c.close();
  }
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(8000); const p = await c.newPage();
  await p.goto(`${B}/temeller/token-listesi/`, { waitUntil: 'load' }); await sleep(300);
  console.log('özel adlar', JSON.stringify(await p.evaluate(() => { const out = new Set(); for (const s of document.styleSheets) { let rs; try { rs = s.cssRules; } catch { continue; } for (const r of rs) { if (r.style) for (const k of r.style) if (/^--/.test(k)) out.add(k); if (r.cssRules) for (const q of r.cssRules) if (q.style) for (const k of q.style) if (/^--/.test(k)) out.add(k); } } return [...out].filter((x) => /surface|text-|fill-primary|fill-accent|border/.test(x)).slice(0, 40); })));
  // yönetici: ekran sayfası
  await p.goto(`${B}/storybook/?path=/docs/ekranlar-soru--belge`, { waitUntil: 'load' });
  let f; for (let i = 0; i < 50 && !f; i++) { f = p.frames().find((x) => /iframe\.html/.test(x.url())); await sleep(100); }
  await f.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetHeight > 0 && /Soru/.test(x.textContent))); await sleep(2500);
  console.log('soru', JSON.stringify(await f.evaluate(() => {
    const R = (e) => { const r = e.getBoundingClientRect(); return `x ${Math.round(r.left)}-${Math.round(r.right)} y ${Math.round(r.top + scrollY)}-${Math.round(r.bottom + scrollY)} (${Math.round(r.width)}x${Math.round(r.height)})`; };
    const fr = document.querySelector('iframe'); const btn = [...document.querySelectorAll('button')].find((x) => /Baştan başlat/.test(x.textContent));
    let box = fr; for (let i = 0; i < 6 && box; i++) { box = box.parentElement; if (box && box.contains(btn)) break; }
    return { iframe: fr && R(fr), kutu: box && R(box), buton: btn && R(btn), src: fr && fr.src.slice(-110) };
  }), null, 1));
  await p.screenshot({ path: `${OUT}/yon-ekran-soru-0.png` });
  await f.evaluate(() => scrollTo({ top: 360, behavior: 'instant' })); await sleep(900); await p.screenshot({ path: `${OUT}/yon-ekran-soru-1.png` });
  console.log('süre', Date.now() - t0);
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
