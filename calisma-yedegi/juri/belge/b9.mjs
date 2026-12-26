import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  const head = (f) => f.evaluate(() => [...document.querySelectorAll('h3')].filter((x) => x.offsetParent).map((x) => x.textContent).slice(0, 4));
  for (const [ad, url] of [['iframe', '/storybook/iframe.html?id=temel-tokenlar--belge&viewMode=docs'], ['yönetici', '/storybook/?path=/docs/temel-tokenlar--belge']]) {
    const p = await c.newPage();
    await p.goto(B + url, { waitUntil: 'load' }); await sleep(4500);
    const f = p.frames().find((x) => /iframe\.html/.test(x.url()));
    for (const n of ['fill.accent.default', 'fill.danger.default']) {
      const r = f.locator('button', { hasText: n }).first();
      await r.scrollIntoViewIfNeeded(); await r.click();
      for (const t of [500, 2500]) { await sleep(t); console.log(ad, n, t, await head(f), p.url().split('#')[1]); }
    }
    await p.screenshot({ path: `${OUT}/token-secim-${ad === 'iframe' ? 'iframe' : 'yonetici'}.png` });
    await p.close();
  }
} finally { await b.close(); }
