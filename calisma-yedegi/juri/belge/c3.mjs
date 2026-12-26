import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const w of [1280, 390]) {
    const c = await ctx(b, w, 800); const p = await c.newPage();
    await p.goto(`${B}/storybook/iframe.html?id=temel-renk--belge&viewMode=docs`, { waitUntil: 'load' }); await sleep(2500);
    console.log(w, await p.evaluate(() => { const e = [...document.querySelectorAll('li,div')].filter((x) => /^Ana/.test(x.textContent) && /primary$/.test(x.textContent.trim()) && x.getBoundingClientRect().height < 120); const r = e[0].getBoundingClientRect(); const ul = e[0].closest('ul'); const pr = ul.parentElement.getBoundingClientRect(); return { sol: Math.round(r.left - pr.left), sag: Math.round(pr.right - r.right), ulPad: getComputedStyle(ul).paddingLeft, ulMar: getComputedStyle(ul).margin }; }));
    await c.close();
  }
} finally { await b.close(); }
