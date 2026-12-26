import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
const go = async (p, id) => {
  await p.goto(`${B}/storybook/?path=/docs/${id}--belge`, { waitUntil: 'load' });
  let f; for (let i = 0; i < 50 && !f; i++) { f = p.frames().find((x) => /iframe\.html/.test(x.url())); await sleep(100); }
  await f.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetHeight > 0 && !/No Preview|Preview/.test(x.textContent))); await sleep(1500); return f;
};
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(8000); const p = await c.newPage();
  // 1. yönetici yolu
  await p.goto(`${B}/`, { waitUntil: 'load' }); await sleep(800);
  const tab = p.getByRole('tab', { name: /Yönetici/ }).first();
  const has = await tab.count(); console.log('sekme', has);
  if (has) { await tab.scrollIntoViewIfNeeded(); await tab.click(); await sleep(600); }
  await p.screenshot({ path: `${OUT}/rol-yonetici.png` });
  const links = await p.evaluate(() => { const t = [...document.querySelectorAll('[role=tabpanel]')].find((x) => x.offsetHeight > 0); return t ? [...t.querySelectorAll('a')].map((a) => `${a.textContent.trim().slice(0, 60)} -> ${a.getAttribute('href')}`) : 'panel yok'; });
  console.log(JSON.stringify(links, null, 1));
  // 2. bileşen sayfasından haritaya
  const f = await go(p, 'button');
  const h = await f.evaluate(() => [...document.querySelectorAll('a')].filter((a) => /harita/i.test(a.textContent + (a.getAttribute('href') || ''))).map((a) => `${a.textContent.trim().slice(0, 60)} -> ${a.getAttribute('href')} t=${a.target}`));
  console.log('harita bağları', JSON.stringify(h, null, 1));
  if (h.length) {
    const a = f.locator('a', { hasText: /harita/i }).first(); await a.scrollIntoViewIfNeeded(); await sleep(400); await p.screenshot({ path: `${OUT}/harita-bag-once.png` });
    await a.click(); await sleep(4500); console.log('adres', p.url()); await p.screenshot({ path: `${OUT}/harita-bag-sonra.png` });
    for (const x of p.frames()) if (/iframe/.test(x.url())) console.log('çerçeve', x.url().slice(-120));
  }
  // 3. SpeechBubble ölçü tablosu
  const g = await go(p, 'speech-bubble');
  await g.evaluate(() => { const e = [...document.querySelectorAll('h2')].find((x) => /^Tek bakışta/.test(x.textContent)); scrollTo({ top: e.getBoundingClientRect().top + scrollY - 60, behavior: 'instant' }); }); await sleep(800);
  await p.screenshot({ path: `${OUT}/yon-tek-speech-bubble.png` });
  console.log('süre', Date.now() - t0);
} catch (e) { console.log('HATA', String(e).slice(0, 400)); } finally { await b.close(); }
