import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 390, 844); c.setDefaultTimeout(8000); const p = await c.newPage();
  for (const base of ['storybook', 'native']) for (const g of ['locale:en', 'locale:tr']) {
    await p.goto(`${B}/${base}/iframe.html?id=ekranlar-soru--default&viewMode=story&globals=theme:light;audience:child;${g}`, { waitUntil: 'load' }); await sleep(3000);
    console.log(base, g, (await p.evaluate(() => { const r = document.querySelector('#storybook-root'); const out = []; for (const e of r.querySelectorAll('h1,h2,[role=heading],[aria-label],button,[role=progressbar],[aria-valuetext]')) out.push((e.getAttribute('role') || e.tagName) + ':' + (e.getAttribute('aria-label') || e.getAttribute('aria-valuetext') || e.textContent).slice(0, 80)); return out.join(' | '); })).slice(0, 900));
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
