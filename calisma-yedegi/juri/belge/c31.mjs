import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800, { dsf: 2 }); c.setDefaultTimeout(9000); const p = await c.newPage();
  for (const id of ['ekranlar-soru', 'temel-erisilebilirlik', 'temel-tokenlar']) {
    await p.goto(`${B}/storybook/?path=/docs/${id}--belge`, { waitUntil: 'load' });
    let f; for (let i = 0; i < 40 && !f; i++) { f = p.frames().find((x) => /iframe\.html/.test(x.url())); await sleep(200); }
    await f.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.getClientRects().length)); await sleep(1500);
    const r = await f.evaluate(() => { const h = [...document.querySelectorAll('h1')].find((x) => x.getClientRects().length); let hero = h; while (hero && !(hero.getBoundingClientRect().height > 250)) hero = hero.parentElement; const hb = hero.getBoundingClientRect(); const w = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT); const out = []; while (w.nextNode()) { const e = w.currentNode; const s = getComputedStyle(e); const r = e.getBoundingClientRect(); if (r.top < hb.bottom && r.bottom > hb.bottom - 30 && r.height < 90 && r.height > 25 && r.width > 200 && s.backgroundColor !== 'rgba(0, 0, 0, 0)') out.push([e.tagName, e.className, Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height), s.borderRadius, s.backgroundColor, s.marginBottom, s.paddingBottom]); } return { hb: [hb.top, hb.bottom], out }; });
    console.log(id, JSON.stringify(r));
    const el = await f.frameElement(); const bb = await el.boundingBox(); const o = r.out[0];
    if (o) await p.screenshot({ path: `${OUT}/not-kesik-${id}.png`, clip: { x: bb.x + Math.max(0, o[2] - 24), y: bb.y + o[3] - 40, width: 520, height: 130 } });
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
