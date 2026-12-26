import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800, { dark: true }); c.setDefaultTimeout(8000); const p = await c.newPage();
  for (const [u, n, ys] of [['/bilesenler/button/', 'button', [0, 1400]], ['/baslangic/yeni-marka/', 'yenimarka', [300]], ['/bilesenler/', 'bilesenler', [600]], ['/temeller/renk/', 'renk', [900]]]) {
    await p.goto(B + u, { waitUntil: 'load' }); await sleep(1000);
    for (const y of ys) { await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await sleep(500); await p.screenshot({ path: `${OUT}/koyu-${n}-${y}.png` }); }
  }
  for (const [id, ys] of [['button', [0, 1500, 3200]], ['temel-harita', [0]], ['temel-tokenlar', [600]], ['table', [2600]]]) {
    await p.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs&globals=theme:dark`, { waitUntil: 'load' }); await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.getClientRects().length)); await sleep(1500);
    for (const y of ys) { await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await sleep(700); await p.screenshot({ path: `${OUT}/koyu-sb-${id}-${y}.png` }); }
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
