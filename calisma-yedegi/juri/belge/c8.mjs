// 390'da kayan parça çizimleri ve kesik doğru/yanlış; 1280'de kesik odak halkası
import { launch, ctx, B, OUT, sleep } from './lib.mjs';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const W = +process.argv[2];
const all = Object.values((await (await fetch(B + '/storybook/index.json')).json()).entries).filter((e) => e.type === 'docs' && !/^(temel|ekranlar|baslangic|katki)/.test(e.id)).map((e) => e.id);
const f = `${OUT}/cizim-${W}.json`; const res = existsSync(f) ? JSON.parse(readFileSync(f)) : {};
const q = all.filter((x) => !res[x]); const b = await launch(); const T0 = Date.now();
try {
  const c = await ctx(b, W, W === 390 ? 844 : 800);
  const work = async () => { while (q.length && Date.now() - T0 < 48000) {
    const id = q.shift(); const p = await c.newPage();
    try {
      await p.goto(`${B}/storybook/iframe.html?id=${id}&viewMode=docs`, { waitUntil: 'load' });
      await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 });
      await sleep(700);
      const H = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < Math.min(H, 9000); y += 700) { await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await sleep(70); }
      await sleep(400);
      res[id] = await p.evaluate(() => {
        const vis = (e) => e.getClientRects().length > 0;
        const sc = document.querySelector('.doc-anatomy__scroll'); const anat = sc ? { cw: sc.clientWidth, sw: sc.scrollWidth } : null;
        if (sc) { const r = sc.getBoundingClientRect(); const dots = [...sc.querySelectorAll('*')].filter((x) => /^[1-9]\d?$/.test(x.textContent.trim()) && !x.children.length && x.getBoundingClientRect().width <= 40); anat.dots = dots.length; anat.out = dots.filter((x) => x.getBoundingClientRect().left > r.right - 8).map((x) => x.textContent.trim()); }
        const rules = [...document.querySelectorAll('.doc-rule__side')].map((e, i) => { const bad = []; const box = e.getBoundingClientRect(); for (const x of e.querySelectorAll('*')) { if (!vis(x)) continue; const r = x.getBoundingClientRect(); if (r.right > box.right + 3 && r.width > 4 && r.left < box.right && !/hidden/.test(String(x.className))) { bad.push(String(x.className.baseVal ?? x.className).slice(0, 40) + '+' + Math.round(r.right - box.right)); } } return bad.length ? { i, t: e.innerText.slice(-60).replace(/\n/g, ' '), bad: bad.slice(0, 3) } : null; }).filter(Boolean);
        // odak halkası
        const rings = [];
        for (const st of document.querySelectorAll('.doc-state, .doc-glance *')) {
          const s = getComputedStyle(st); if (s.outlineStyle === 'none' || parseFloat(s.outlineWidth) < 2 || !vis(st)) continue;
          const r = st.getBoundingClientRect(); const g = parseFloat(s.outlineWidth) + parseFloat(s.outlineOffset); let e = st.parentElement;
          while (e && !e.classList.contains('doc-glance')) { const es = getComputedStyle(e); if (/hidden|clip|auto|scroll/.test(es.overflowX + es.overflowY)) { const b2 = e.getBoundingClientRect(); const cut = [b2.left - (r.left - g), b2.top - (r.top - g), r.right + g - b2.right, r.bottom + g - b2.bottom].map((v) => Math.round(v)); if (cut.some((v) => v > 1)) { rings.push({ el: String(st.className).slice(0, 40), kap: String(e.className).slice(0, 40), cut }); break; } } e = e.parentElement; }
        }
        return { anat, rules, rings: rings.slice(0, 4) };
      });
    } catch (e) { res[id] = { hata: String(e).slice(0, 120) }; }
    await p.close();
  } };
  await Promise.all([1, 2, 3, 4, 5].map(work));
} finally { await b.close(); }
writeFileSync(f, JSON.stringify(res)); console.log(W, Object.keys(res).length, '/', all.length, Date.now() - T0);
