import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 390, 844); c.setDefaultTimeout(6000); const p = await c.newPage();
  await p.goto(`${B}/storybook/iframe.html?id=swipe-actions--belge&viewMode=docs`, { waitUntil: 'load' });
  await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.getClientRects().length)); 
  for (const t of [600, 1500, 3000, 6000]) { await sleep(t === 600 ? 600 : t === 1500 ? 900 : t === 3000 ? 1500 : 3000); await p.screenshot({ path: `${OUT}/swipe-390-${t}.png` }); }
  await c.close();
  const c2 = await ctx(b, 1280, 800); const q = await c2.newPage(); q.setDefaultTimeout(8000);
  for (const id of ['audio-button', 'icon-button']) {
    await q.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs`, { waitUntil: 'load' });
    await q.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.getClientRects().length)); await sleep(1200);
    const y = await q.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /^Bağları/.test(x.textContent)); return e ? e.getBoundingClientRect().top + scrollY : -1; });
    await q.evaluate((v) => scrollTo({ top: v - 60, behavior: 'instant' }), y); await sleep(2500);
    console.log(id, y, await q.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /^Bağları/.test(x.textContent)); const s = e.closest('section') || e.parentElement.parentElement; return s.innerText.replace(/\s+/g, ' ').slice(0, 700); }), await q.evaluate(() => [...document.querySelectorAll('iframe')].length));
    await q.screenshot({ path: `${OUT}/bag2-${id}.png` });
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
