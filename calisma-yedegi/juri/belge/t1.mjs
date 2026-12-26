import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  const p = await c.newPage();
  await p.goto(`${B}/storybook/iframe.html?id=journey-map--belge&viewMode=docs`, { waitUntil: 'load' });
  await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 });
  await sleep(1000);
  console.log(await p.evaluate(() => { const e = [...document.querySelectorAll('a,button')].filter((x) => /Bağlar/.test(x.textContent)); return e.map((x) => x.outerHTML.slice(0, 300) + ' || parent: ' + x.parentElement.parentElement.outerHTML.slice(0, 200)); }));
} finally { await b.close(); }
