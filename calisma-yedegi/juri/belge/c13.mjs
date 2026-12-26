import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800, { extra: { permissions: ['clipboard-read', 'clipboard-write'] } }).catch(() => ctx(b, 1280, 800)); c.setDefaultTimeout(6000);
  await c.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  await c.addInitScript(() => { window.__ses = []; const P = window.AudioBufferSourceNode?.prototype; if (P) { const s = P.start; P.start = function (...a) { window.__ses.push(Math.round((this.buffer?.duration || 0) * 1000)); return s.apply(this, a); }; } });
  let p = await c.newPage();
  await p.goto(`${B}/storybook/?path=/docs/temel-ses--belge`, { waitUntil: 'load' }); await sleep(3500);
  let f = p.frames().find((x) => /iframe\.html\?.*temel-ses/.test(x.url()));
  console.log(await f.evaluate(() => { const h = [...document.querySelectorAll('h2')].find((x) => /^Tahta/.test(x.textContent)); const s = h.closest('section') || h.parentElement; return [...s.querySelectorAll('button')].slice(0, 4).map((x) => (x.getAttribute('aria-label') || '') + '|' + x.textContent.trim().slice(0, 40)); }));
  const h = f.locator('section', { has: f.locator('h2', { hasText: /^Tahta/ }) }).locator('button').nth(15); await h.scrollIntoViewIfNeeded(); await h.click(); await sleep(700); console.log('karo ses', await f.evaluate(() => window.__ses));
  await p.close();
  // kod kopyalama: yöneticide Button
  p = await c.newPage(); await p.goto(`${B}/storybook/?path=/docs/button--belge`, { waitUntil: 'load' }); await sleep(4000);
  f = p.frames().find((x) => /iframe\.html\?.*button--belge/.test(x.url()));
  await f.evaluate(() => { window.__kop = []; const w = navigator.clipboard.writeText.bind(navigator.clipboard); navigator.clipboard.writeText = (t) => { window.__kop.push(t); return w(t).catch((e) => { window.__kop.push('RED ' + e.message); throw e; }); }; });
  const ks = f.getByRole('button', { name: /Kopyala/ }); const n = await ks.count(); console.log('kopyala sayısı', n);
  for (let i = 0; i < Math.min(n, 4); i++) { const k = ks.nth(i); if (!(await k.isVisible())) continue; await k.scrollIntoViewIfNeeded(); await k.click(); await sleep(250); if (i === 1) await p.screenshot({ path: `${OUT}/kopya-1280.png` }); console.log(i, await f.evaluate(() => window.__kop.splice(0)), '| etiket:', (await ks.nth(i).textContent().catch(() => '?'))); }
  // prop değişince kod değişiyor mu
  await p.close();
} catch (e) { console.log('HATA', String(e).slice(0, 500)); } finally { await b.close(); }
