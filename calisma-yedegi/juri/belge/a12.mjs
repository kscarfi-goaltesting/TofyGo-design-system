import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [id, w, h, link] of [['journey-map', 1280, 800, 'Bağlar'], ['table', 1280, 800, 'Kod'], ['alert-dialog', 1280, 800, 'Bağlar']]) {
    const c = await ctx(b, w, h);
    const p = await c.newPage();
    await p.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs`, { waitUntil: 'load' });
    await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 });
    await sleep(1200);
    const m = () => p.evaluate((l) => { const h = [...document.querySelectorAll('h2')].filter((x) => x.offsetParent).find((x) => (l === 'Bağlar' ? /^Bağları/ : l === 'Kod' ? /^Kod/ : /^Prop/).test(x.textContent.trim())); return { H: document.documentElement.scrollHeight, y: Math.round(scrollY), h2: Math.round(h.getBoundingClientRect().top) }; }, link);
    console.log(id, link, 'önce', JSON.stringify(await m()));
    await p.locator('.doc-contents__link', { hasText: link }).first().click();
    const s = [];
    for (const t of [100, 300, 600, 1000, 2000, 3000, 5000]) { await sleep(t - (s.at(-1)?.t ?? 0)); s.push({ t, ...(await m()) }); }
    for (const x of s) console.log('   ', JSON.stringify(x));
    await p.screenshot({ path: `${OUT}/atla-${id}.png` });
    await c.close();
  }
} finally { await b.close(); }
