import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const idx = await (await fetch(B + '/native/index.json')).json();
const first = (c) => Object.values(idx.entries).find((e) => e.type === 'story' && e.id.startsWith(c + '--'))?.id;
const b = await launch();
try {
  const c = await ctx(b, 390, 844); c.setDefaultTimeout(8000); const p = await c.newPage();
  for (const comp of ['alert-dialog', 'sheet', 'select', 'slider', 'carousel', 'journey-map', 'toast']) {
    const id = first(comp);
    await p.goto(`${B}/native/iframe.html?id=${id}&viewMode=story&globals=theme:light;locale:tr`, { waitUntil: 'load' }); await sleep(1300);
    const btn = p.locator('#storybook-root [role=button], #storybook-root button, #storybook-root [role=combobox]').first(); if (['alert-dialog', 'sheet', 'select'].includes(comp) && await btn.count()) { await btn.click().catch(() => {}); await sleep(900); }
    console.log(id, '|', (await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' '))).slice(0, 260), '|', await p.evaluate(() => [...document.querySelectorAll('[aria-label],[aria-valuetext]')].map((e) => e.getAttribute('aria-label') || e.getAttribute('aria-valuetext')).slice(0, 6).join(' / ')));
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
