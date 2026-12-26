import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  const sel = (f) => f.evaluate(() => { const h = [...document.querySelectorAll('a')].find((a) => a.closest('[class*="map"]') && a.querySelector('svg') || a.closest('h3')); return (document.querySelector('input[role=combobox]')?.value ?? '?'); });
  for (const [label, url] of [['yönetici + hash', '/storybook/?path=/docs/temel-harita--belge#Button'], ['yönetici, hash yok', '/storybook/?path=/docs/temel-harita--belge'], ['iframe', '/storybook/iframe.html?id=temel-harita--belge&viewMode=docs']]) {
    const p = await c.newPage();
    await p.goto(B + url, { waitUntil: 'load' }); await sleep(4000);
    const f = p.frames().find((x) => /iframe\.html/.test(x.url()));
    console.log(label, 'başta', await sel(f));
    for (const n of ['AudioButton', 'Celebration', 'Soru']) {
      await f.getByRole('button', { name: n, exact: true }).first().click();
      const o = []; for (const t of [300, 1000, 2500]) { await sleep(t === 300 ? 300 : t === 1000 ? 700 : 1500); o.push(await sel(f)); }
      console.log('   ', n, '→', o.join(' / '), p.url().split('#')[1]);
    }
    await p.screenshot({ path: `${OUT}/harita-secim-${label.slice(0, 6)}.png` });
    await p.close();
  }
} finally { await b.close(); }
