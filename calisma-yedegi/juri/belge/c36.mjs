import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(8000); const p = await c.newPage();
  for (const id of ['button', 'icon-button', 'toast', 'audio-button', 'error-summary', 'alert']) {
    await p.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs`, { waitUntil: 'load' });
    await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.getClientRects().length)); await sleep(900);
    const r = await p.evaluate(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); const out = []; while (w.nextNode()) { const n = w.currentNode; if (n.data.includes('`') && !n.parentElement.closest('pre,code') && n.parentElement.getClientRects().length) { const r = n.parentElement.getBoundingClientRect(); out.push([Math.round(r.top + scrollY), n.data.trim().slice(0, 140)]); } } return out; });
    console.log(id, r.length, JSON.stringify(r.slice(0, 5)));
    if (r.length && (id === 'button' || id === 'toast')) { await p.evaluate((y) => scrollTo({ top: y - 300, behavior: 'instant' }), r[0][0]); await sleep(600); await p.screenshot({ path: `${OUT}/ters-tirnak-${id}.png` }); }
  }
  const c3 = await ctx(b, 390, 844); const q = await c3.newPage(); q.setDefaultTimeout(8000);
  await q.goto(`${B}/storybook/iframe.html?id=temel-character--belge&viewMode=docs`, { waitUntil: 'load' }); await q.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.getClientRects().length)); await sleep(1000);
  console.log(await q.evaluate(() => [...document.querySelectorAll('ul')].filter((u) => u.getClientRects().length && u.querySelector('img,svg')).map((u) => { const s = getComputedStyle(u); const r = u.getBoundingClientRect(); const a = [...u.children].map((x) => x.getBoundingClientRect()); return [u.className, s.paddingLeft, s.listStyleType, Math.round(r.left), Math.round(r.right), Math.round(Math.min(...a.map((x) => x.left))), Math.round(Math.max(...a.map((x) => x.right)))]; })));
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
