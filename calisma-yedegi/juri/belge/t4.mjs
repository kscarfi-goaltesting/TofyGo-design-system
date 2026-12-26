import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  const p = await c.newPage();
  await p.goto(`${B}/storybook/?path=/docs/journey-map--belge#kod`, { waitUntil: 'load' });
  await sleep(6000);
  const f = p.frames().find((x) => /iframe\.html/.test(x.url()));
  console.log(await f.evaluate(() => { const o = []; for (const h of document.querySelectorAll('h2.doc-h2')) o.push(h.textContent + '@' + Math.round(h.getBoundingClientRect().top + scrollY)); return o; }));
  // hangi öğe çok uzun
  console.log(await f.evaluate(() => { const o = []; const walk = (e, d) => { for (const x of e.children) { const r = x.getBoundingClientRect(); if (r.height > 3000 && d < 14) { o.push('  '.repeat(d) + x.tagName + '.' + String(x.className).slice(0, 60) + ' ' + Math.round(r.height)); walk(x, d + 1); } } }; walk(document.body, 0); return o.join('\n'); }));
  const p1 = await f.evaluate(() => scrollY);
  for (let i = 1; i <= 5; i++) { await f.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), p1 - i * 700); await sleep(500); await p.screenshot({ path: `${OUT}/yukari-${i}.png` }); }
  console.log(await f.evaluate(() => { const o = []; for (const h of document.querySelectorAll('h2.doc-h2')) o.push(h.textContent + '@' + Math.round(h.getBoundingClientRect().top + scrollY)); return [document.documentElement.scrollHeight, ...o]; }));
} finally { await b.close(); }
