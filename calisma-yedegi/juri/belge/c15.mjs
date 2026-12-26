import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h); c.setDefaultTimeout(6000);
    const p = await c.newPage(); await p.goto(`${B}/storybook/?path=/docs/button--belge`, { waitUntil: 'load' }); await sleep(4000);
    const f = p.frames().find((x) => /iframe\.html\?.*button--belge/.test(x.url()));
    const sw = f.getByRole('switch', { name: /Token izi/ }).first();
    await sw.scrollIntoViewIfNeeded(); await sw.click(); await sleep(700);
    const bb = await f.locator('.doc-stage .ds-button').first().boundingBox();
    await p.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); await sleep(900); await p.screenshot({ path: `${OUT}/iz-yonetici-${w}.png` });
    const izler = await f.evaluate(() => [...document.querySelectorAll('a[href*="tokenlar"]')].filter((x) => x.getClientRects().length).slice(0, 6).map((x) => x.textContent.trim() + ' -> ' + x.getAttribute('href') + ' ' + x.target));
    console.log(w, izler);
    const l = f.locator('a[href*="tokenlar"]:visible').first(); if (await l.count()) { await l.scrollIntoViewIfNeeded(); await p.screenshot({ path: `${OUT}/iz-yonetici-b-${w}.png` }); await l.click(); await sleep(5000); console.log('gidilen', p.url().replace(B, '')); const f2 = p.frames().find((x) => /iframe\.html\?.*tokenlar/.test(x.url())); console.log(f2 ? await f2.evaluate(() => ({ y: scrollY, h: [...document.querySelectorAll('h3,h2')].filter((x) => { const r = x.getBoundingClientRect(); return r.top > 0 && r.top < innerHeight; }).map((x) => x.textContent.trim()).slice(0, 5) })) : 'çerçeve yok'); await p.screenshot({ path: `${OUT}/iz-gidilen-${w}.png` }); }
    await c.close();
  }
} catch (e) { console.log('HATA', String(e).slice(0, 500)); } finally { await b.close(); }
