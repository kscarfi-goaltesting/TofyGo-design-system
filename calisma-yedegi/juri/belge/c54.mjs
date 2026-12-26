import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
try {
  // bento kartlarının yeri
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h); c.setDefaultTimeout(6000); const p = await c.newPage();
    await p.goto(`${B}/`, { waitUntil: 'load' }); await sleep(400);
    console.log(w, JSON.stringify(await p.evaluate(() => {
      const R = (e) => { const r = e.getBoundingClientRect(); return `x ${Math.round(r.left)}-${Math.round(r.right)} y ${Math.round(r.top + scrollY)}-${Math.round(r.bottom + scrollY)} (${Math.round(r.width)}x${Math.round(r.height)})`; };
      const o = []; for (const a of document.querySelectorAll('main a')) { const r = a.getBoundingClientRect(); if (r.width > 250 && r.height > 180) o.push(`${a.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)} -> ${a.getAttribute('href')} ${R(a)}`); }
      const v = [...document.querySelectorAll('main img')].slice(0, 6).map((i) => `${(i.currentSrc || i.src).split('/').pop()} ${R(i)}`);
      return { o, v };
    }), null, 1));
    await c.close();
  }
  // üç kitap sayfasının ilk ekranı: kapaklar
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h); c.setDefaultTimeout(6000); const p = await c.newPage();
    for (const id of ['flash-card', 'table', 'speak-button', 'stamp']) {
      await p.goto(`${B}/bilesenler/${id}/`, { waitUntil: 'load' }); await sleep(500);
      const r = await p.evaluate(() => [...document.querySelectorAll('h2')].slice(0, 3).map((x) => `${x.textContent.replace('#', '').trim()}@${Math.round(x.getBoundingClientRect().top)}`).join(' | '));
      console.log(w, id, r); await p.screenshot({ path: `${OUT}/kapak-${id}-${w}.png` });
    }
    await c.close();
  }
  console.log('süre', Date.now() - t0);
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
