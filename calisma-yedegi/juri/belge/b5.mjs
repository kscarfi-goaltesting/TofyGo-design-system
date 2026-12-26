import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h);
    const p = await c.newPage();
    await p.goto(`${B}/storybook/iframe.html?id=temel-harita--belge&viewMode=docs`, { waitUntil: 'load' });
    await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 });
    await sleep(1800);
    await p.screenshot({ path: `${OUT}/harita-ilk-${w}.png` });
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    const n = Math.min(8, Math.ceil(H / (h - 60)));
    for (let i = 1; i < n; i++) { await p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), i * (h - 60)); await sleep(500); await p.screenshot({ path: `${OUT}/harita-${w}-${i}.png` }); }
    console.log(w, H, n, await p.evaluate(() => [...document.querySelectorAll('h1,h2,h3')].filter((x) => x.offsetParent).map((x) => x.textContent + '@' + Math.round(x.getBoundingClientRect().top + scrollY))));
    await c.close();
  }
} finally { await b.close(); }
