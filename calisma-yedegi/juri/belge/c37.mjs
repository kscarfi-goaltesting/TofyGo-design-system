import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 390, 844); c.setDefaultTimeout(8000); const p = await c.newPage();
  for (const g of ['locale:en', 'locale:tr']) for (const id of ['feedback-bar--not-yet', 'ekranlar-soru--default']) {
    await p.goto(`${B}/storybook/iframe.html?id=${id}&viewMode=story&globals=theme:light;audience:child;${g}`, { waitUntil: 'load' }); await sleep(2500);
    console.log(g, id, (await p.evaluate(() => document.querySelector('#storybook-root').innerText.replace(/\s+/g, ' '))).slice(0, 200));
    await p.screenshot({ path: `${OUT}/dil-${g.replace(':', '-')}-${id}.png` });
  }
  await p.goto(`${B}/storybook/iframe.html?id=temel-dil--belge&viewMode=docs`, { waitUntil: 'load' }); await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.getClientRects().length)); await sleep(800);
  const y = await p.evaluate(() => { const e = [...document.querySelectorAll('li')].find((x) => /Çocuk ekranının dili/.test(x.textContent)); return [e.getBoundingClientRect().top + scrollY, e.innerText]; }); console.log(y);
  await p.evaluate((v) => scrollTo({ top: v - 300, behavior: 'instant' }), y[0]); await sleep(500); await p.screenshot({ path: `${OUT}/dil-soz-sb.png` });
  await p.goto(`${B}/temeller/dil/#dili-secmek`, { waitUntil: 'load' }); await sleep(900);
  const y2 = await p.evaluate(() => { const e = [...document.querySelectorAll('li')].find((x) => /hazır sözlerini değiştirir/.test(x.textContent)); return e.getBoundingClientRect().top + scrollY; });
  await p.evaluate((v) => scrollTo({ top: v - 400, behavior: 'instant' }), y2); await sleep(500); await p.screenshot({ path: `${OUT}/dil-soz-kitap.png` });
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
