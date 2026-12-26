import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(6000); const p = await c.newPage();
  const go = async (u, re, name) => { await p.goto(B + u, { waitUntil: 'load' }); await sleep(2200); const y = await p.evaluate((r) => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (new RegExp(r).test(n.data) && n.parentElement.getClientRects().length) return n.parentElement.getBoundingClientRect().top + scrollY; return null; }, re); console.log(name, y); await p.evaluate((v) => scrollTo({ top: v - 300, behavior: 'instant' }), y); await sleep(700); await p.screenshot({ path: `${OUT}/${name}.png` }); };
  await go('/storybook/iframe.html?id=temel-yazi--belge&viewMode=docs', '--ds-type-display', 'onek-sb-yazi');
  await go('/storybook/iframe.html?id=temel-renk--belge&viewMode=docs', '--ds-text-default|--ds-surface', 'onek-sb-renk');
  await go('/temeller/yazi/', '--tg-type-display', 'onek-kitap-yazi');
  await c.close();
  const c2 = await ctx(b, 390, 844, { dsf: 2 }); const q = await c2.newPage();
  await q.goto(B + '/storybook/?path=/docs/temel-bosluk--belge', { waitUntil: 'load' }); await sleep(3500);
  const f = q.frames().find((x) => /iframe\.html\?.*bosluk/.test(x.url()));
  const y = await f.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /^Doğru ve yanlış/.test(x.textContent)); return e.getBoundingClientRect().top + scrollY; });
  await f.evaluate((v) => scrollTo({ top: v - 70, behavior: 'instant' }), y); await sleep(700); await q.screenshot({ path: `${OUT}/bosluk-kirik-390.png` });
  console.log(await f.evaluate(() => [...document.querySelectorAll('.doc-rule__side')].map((s) => [...s.querySelectorAll('.ds-button, .ds-field__box, input')].map((x) => { const r = x.getBoundingClientRect(); return x.className.toString().slice(0, 20) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height); }))));
  await c2.close();
} catch (e) { console.log('HATA', String(e).slice(0, 400)); } finally { await b.close(); }
