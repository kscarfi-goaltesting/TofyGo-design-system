import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h);
    const p = await c.newPage();
    await p.goto(`${B}/storybook/iframe.html?id=button--belge&viewMode=docs`, { waitUntil: 'load' });
    await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 });
    await sleep(1200);
    const sw = p.getByRole('switch', { name: /Token izi/ }).first();
    await sw.scrollIntoViewIfNeeded(); await sleep(300);
    await sw.click(); await sleep(600);
    await p.evaluate(() => document.querySelector('.doc-stage').scrollIntoView({ block: 'start' })); await sleep(300);
    await p.evaluate(() => scrollBy(0, -70)); await sleep(300);
    await p.screenshot({ path: `${OUT}/iz-acik-${w}.png` });
    // butonun kendisine dokun
    const btn = p.locator('.doc-stage .ds-button').first();
    await btn.click({ force: true }); await sleep(900);
    await p.screenshot({ path: `${OUT}/iz-dokun-${w}.png` });
    console.log(w, await p.evaluate(() => { const e = document.querySelector('[class*="trace"]'); return e ? e.className + ' :: ' + e.innerText.slice(0, 1500) : [...document.querySelectorAll('[class*="iz"],[class*="trace"]')].length; }));
    await c.close();
  }
} finally { await b.close(); }
