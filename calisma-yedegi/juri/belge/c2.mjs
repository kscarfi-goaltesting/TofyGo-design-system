import { launch, ctx, B, OUT, sleep } from './lib.mjs';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const [W, from, to] = process.argv.slice(2).map(Number);
const all = Object.values((await (await fetch(B + '/storybook/index.json')).json()).entries).filter((e) => e.type === 'docs').map((e) => e.id);
const f = `${OUT}/metin-${W}.json`;
const res = existsSync(f) ? JSON.parse(readFileSync(f)) : {};
const q = all.slice(from, to).filter((x) => !res[x]);
const b = await launch(); const T0 = Date.now();
try {
  const c = await ctx(b, W, W === 390 ? 844 : 800);
  const work = async () => {
    while (q.length && Date.now() - T0 < 52000) {
      const id = q.shift(); const p = await c.newPage(); const errs = [];
      p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 160))); p.on('pageerror', (e) => errs.push('PE ' + String(e).slice(0, 160)));
      p.on('response', (r) => r.status() >= 400 && errs.push(r.status() + ' ' + r.url()));
      try {
        await p.goto(`${B}/storybook/iframe.html?id=${id}&viewMode=docs`, { waitUntil: 'load' });
        await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 });
        await sleep(900);
        const H = await p.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < H; y += 1400) { await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await sleep(70); }
        await sleep(300);
        res[id] = { errs, ...(await p.evaluate(() => {
          const vis = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden';
          const root = document.querySelector('.doc') || document.body;
          const raw = [], small = {}, clip = [], over = [];
          const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
          while ((n = w.nextNode())) {
            const t = n.data.trim(); if (!t) continue; const e = n.parentElement; if (!vis(e)) continue;
            if (/`|\*\*|\]\(|undefined|NaN|\[object|TODO/.test(t) && !e.closest('pre,code')) raw.push(t.slice(0, 120));
            const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 14 && !e.closest('[class*="stage"],[class*="frame"],[class*="device"],[aria-hidden=true]')) small[fs] = (small[fs] || 0) + 1;
          }
          for (const e of root.querySelectorAll('*')) {
            if (!vis(e)) continue; const s = getComputedStyle(e);
            if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 0 && /hidden|clip/.test(s.overflowX) && e.textContent.trim() && !e.closest('.ds-hidden') && s.position !== 'absolute') clip.push(String(e.className.baseVal ?? e.className).slice(0, 60) + ' ' + e.scrollWidth + '>' + e.clientWidth + ' "' + e.textContent.trim().slice(0, 40) + '"');
            const r = e.getBoundingClientRect(); if (r.right > innerWidth + 1 && r.width > 0 && s.position !== 'fixed' && !e.closest('[class*="scroll"],pre,[class*="stage"]')) over.push(String(e.className.baseVal ?? e.className).slice(0, 50) + ' ' + Math.round(r.right));
          }
          return { H: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth, raw, small, clip: clip.slice(0, 12), over: over.slice(0, 6), text: root.innerText };
        })) };
      } catch (e) { res[id] = { hata: String(e).slice(0, 160), errs }; }
      await p.close();
    }
  };
  await Promise.all([1, 2, 3, 4, 5].map(work));
} finally { await b.close(); }
writeFileSync(f, JSON.stringify(res)); console.log(W, 'biten', Object.keys(res).length, '/', all.length, 'süre', Date.now() - T0);
