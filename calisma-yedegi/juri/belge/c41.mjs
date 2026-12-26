import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 820, 1180); c.setDefaultTimeout(8000); const p = await c.newPage();
  for (const [u, n] of [['/', 'ana'], ['/bilesenler/button/', 'button'], ['/baslangic/yeni-marka/', 'yenimarka'], ['/bilesenler/', 'bilesenler'], ['/ekranlar/', 'ekranlar']]) {
    await p.goto(B + u, { waitUntil: 'load' }); await sleep(1500);
    for (let i = 0; i < 3; i++) { await p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), i * 1100); await sleep(500); await p.screenshot({ path: `${OUT}/t820-${n}-${i}.png` }); }
    console.log(n, await p.evaluate(() => [document.documentElement.scrollHeight, document.documentElement.scrollWidth]));
  }
  for (const id of ['button', 'temel-harita', 'temel-tokenlar']) {
    await p.goto(`${B}/storybook/?path=/docs/${id}--belge`, { waitUntil: 'load' }); await sleep(4000); await p.screenshot({ path: `${OUT}/t820-sb-${id}.png` });
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
