import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h);
    const p = await c.newPage();
    await p.goto(`${B}/storybook/?path=/docs/temel-tokenlar--belge#fill.primary.default`, { waitUntil: 'load' });
    await sleep(6000);
    await p.screenshot({ path: `${OUT}/tok-hash-${w}.png` });
    const f = p.frames().find((x) => /iframe\.html/.test(x.url()));
    console.log(w, await f.evaluate(() => ({ H: document.documentElement.scrollHeight, y: scrollY, h: [...document.querySelectorAll('h1,h2')].filter((x) => x.offsetParent).map((x) => x.textContent + '@' + Math.round(x.getBoundingClientRect().top + scrollY)) })));
    await p.close();
    const p2 = await c.newPage();
    await p2.goto(`${B}/storybook/iframe.html?id=temel-tokenlar--belge&viewMode=docs`, { waitUntil: 'load' });
    await p2.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 });
    await sleep(1500);
    await p2.screenshot({ path: `${OUT}/tok-ilk-${w}.png` });
    await c.close();
  }
} finally { await b.close(); }
