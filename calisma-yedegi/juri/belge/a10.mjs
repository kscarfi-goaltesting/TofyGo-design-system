import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800, { dsf: 2 });
  for (const id of ['text-field', 'alert-dialog', 'journey-map', 'button']) {
    const p = await c.newPage();
    await p.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs`, { waitUntil: 'load' });
    await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 }).catch(() => {});
    await p.evaluate(() => { const h = [...document.querySelectorAll('h2')].find((x) => /^Bağları/.test(x.textContent.trim())); h?.scrollIntoView({ block: 'start' }); });
    const caps = [];
    for (let i = 0; i < 9; i++) { await sleep(1000); caps.push(await p.evaluate(() => (document.body.innerText.match(/(Gerçek ekranda|Geçtiği ekran)[^\n]*/) || ['-'])[0])); }
    console.log(id, caps);
    const f = p.locator('iframe[src*="ekranlar-"]').last();
    const fr = p.frames().find((x) => /id=ekranlar-/.test(x.url()));
    if (fr) console.log(await fr.evaluate(() => ({ cls: [...new Set([...document.querySelectorAll('[class*="ds-"]')].map((e) => [...e.classList].find((k) => /^ds-[a-z-]+$/.test(k))).filter(Boolean))].join(' '), h: innerHeight, sh: document.documentElement.scrollHeight })));
    const box = await f.boundingBox();
    if (box) await p.screenshot({ path: `${OUT}/gercek-${id}.png`, clip: { x: Math.max(0, box.x - 150), y: Math.max(0, box.y - 20), width: Math.min(460, 1280 - Math.max(0, box.x - 150)), height: Math.min(800 - Math.max(0, box.y - 20), box.height + 70) } });
    await p.close();
  }
} finally { await b.close(); }
