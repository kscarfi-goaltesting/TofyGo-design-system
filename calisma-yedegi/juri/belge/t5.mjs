import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  const p = await c.newPage();
  await p.goto(`${B}/storybook/?path=/docs/journey-map--belge#kod`, { waitUntil: 'load' });
  await sleep(5000);
  const f = p.frames().find((x) => /iframe\.html/.test(x.url()));
  await f.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await sleep(1500);
  await p.screenshot({ path: `${OUT}/dev-ornek-1.png` });
  console.log(await f.evaluate(() => { const l = document.querySelector('.doc-live'); const o = []; const walk = (e, d) => { for (const x of e.children) { const r = x.getBoundingClientRect(); o.push('  '.repeat(d) + x.tagName + '.' + String(x.className.baseVal ?? x.className).slice(0, 70) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' ' + (x.getAttribute('style') || '').slice(0, 80)); if (d < 5) walk(x, d + 1); } }; walk(l, 0); return o.slice(0, 40).join('\n'); }));
  await f.evaluate(() => scrollTo({ top: 2500, behavior: 'instant' })); await sleep(800);
  await p.screenshot({ path: `${OUT}/dev-ornek-2.png` });
} finally { await b.close(); }
