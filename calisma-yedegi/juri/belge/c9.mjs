import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
const open = async (c, id) => { const p = await c.newPage(); await p.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs`, { waitUntil: 'load' }); await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 }); await sleep(900); const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < Math.min(H, 9000); y += 800) { await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await sleep(70); } await sleep(300); return p; };
try {
  let c = await ctx(b, 390, 844); c.setDefaultTimeout(8000);
  for (const [id, n] of [['breadcrumbs', 0], ['table', 2], ['carousel', 0], ['safe-area-screen', 2]]) {
    const p = await open(c, id);
    const y = await p.evaluate((i) => { const e = document.querySelectorAll('.doc-rule__side')[i]; return e.getBoundingClientRect().top + scrollY; }, n);
    await p.evaluate((v) => scrollTo({ top: v - 70, behavior: 'instant' }), y); await sleep(500);
    await p.screenshot({ path: `${OUT}/kesik-${id}-390.png` });
    console.log(id, await p.evaluate((i) => { const e = document.querySelectorAll('.doc-rule__side')[i]; const o = []; for (const x of [e, ...e.querySelectorAll('*')]) { const s = getComputedStyle(x); if (x.scrollWidth > x.clientWidth + 8 && x.clientWidth > 100) o.push(String(x.className.baseVal ?? x.className).slice(0, 30) + ':' + s.overflowX + ':' + x.clientWidth + '/' + x.scrollWidth); } return o.slice(0, 5).join(' | '); }, n));
    await p.close();
  }
  await c.close(); c = await ctx(b, 1280, 800); c.setDefaultTimeout(8000);
  for (const id of ['calendar', 'pagination', 'match-pair', 'city-window', 'error-summary', 'hidden-object']) {
    const p = await open(c, id);
    const y = await p.evaluate(() => { const e = document.querySelector('.doc-glance'); return e.getBoundingClientRect().top + scrollY; });
    await p.evaluate((v) => scrollTo({ top: v - 130, behavior: 'instant' }), y); await sleep(400);
    await p.screenshot({ path: `${OUT}/halka-${id}-1280.png` }); await p.close();
  }
} catch (e) { console.log('HATA', String(e).slice(0, 400)); } finally { await b.close(); }
