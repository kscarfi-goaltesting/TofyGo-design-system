import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
const F = (p) => p.frames().find((x) => /iframe\.html/.test(x.url()));
try {
  const c = await b.newContext({ viewport: { width: 1280, height: 800 }, permissions: ['clipboard-read', 'clipboard-write'] }); c.setDefaultTimeout(8000);
  let p = await c.newPage(); await p.goto(`${B}/storybook/?path=/docs/button--belge`, { waitUntil: 'load' });
  let f; for (let i = 0; i < 60 && !f; i++) { f = F(p); await sleep(100); } await f.waitForFunction(() => [...document.querySelectorAll('h2')].some((x) => /^Kod/.test(x.textContent) && x.offsetParent)); await sleep(1500);
  const info = await f.evaluate(() => { const h = [...document.querySelectorAll('h2')].find((x) => /^Kod/.test(x.textContent) && x.offsetParent); const a = h.querySelector('a, button') || h.parentElement.querySelector('a, button'); return a ? `${a.tagName} ${a.getAttribute('href')} hedef=${a.target} ad=${a.getAttribute('aria-label') || a.textContent}` : 'yok'; });
  console.log('başlık bağlantısı', info);
  const a = f.locator('a[aria-label^="Kod"]').first(); await a.scrollIntoViewIfNeeded(); await a.click(); await sleep(5000); console.log('tıktan sonra', JSON.stringify(await F(p).evaluate(() => ({ kutu: Math.round(document.querySelector('.doc-live')?.getBoundingClientRect().height || 0), H: document.documentElement.scrollHeight, y: Math.round(scrollY), gorunen: [...document.querySelectorAll('h2')].filter((x) => { const r = x.getBoundingClientRect(); return r.top > -20 && r.top < innerHeight; }).map((x) => x.textContent.slice(0, 20)) })))); await p.screenshot({ path: `${OUT}/kod-bagi-sonra.png` });
  console.log('tıktan sonra adres', p.url()); console.log('pano', await p.evaluate(() => navigator.clipboard.readText()).catch((e) => String(e).slice(0, 60)));
  const url = p.url(); await p.close();
  // aynı adresi yeni sekmede aç
  p = await c.newPage(); await p.goto(url, { waitUntil: 'load' }); f = null; for (let i = 0; i < 60 && !f; i++) { f = F(p); await sleep(100); } await sleep(4500);
  console.log('yeni sekme', p.url().slice(-40), JSON.stringify(await F(p).evaluate(() => ({ kutu: Math.round(document.querySelector('.doc-live')?.getBoundingClientRect().height || 0), H: document.documentElement.scrollHeight }))));
  // görünen sonuç
  await F(p).evaluate(() => scrollTo({ top: 1500, behavior: 'instant' })); await sleep(700); await p.screenshot({ path: `${OUT}/dev-ornek-button.png` });
  console.log('süre', Date.now() - t0);
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
