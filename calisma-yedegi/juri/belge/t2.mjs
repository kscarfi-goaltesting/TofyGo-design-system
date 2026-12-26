import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  await c.grantPermissions(['clipboard-read', 'clipboard-write']);
  const p = await c.newPage();
  await p.goto(`${B}/storybook/?path=/docs/journey-map--belge`, { waitUntil: 'load' });
  await sleep(4000);
  const fr = p.frames().find((f) => /iframe\.html/.test(f.url()));
  console.log(await fr.evaluate(() => document.getElementById('kod-title').parentElement.outerHTML.slice(0, 700)));
  const lk = fr.locator('#kod-title').locator('xpath=..').locator('a,button').first();
  await lk.scrollIntoViewIfNeeded(); await sleep(600);
  await lk.click(); await sleep(1000);
  console.log('url', p.url()); console.log('iframe', fr.url());
  const pano = await p.evaluate(() => navigator.clipboard.readText()).catch((e) => String(e)); console.log('pano', pano);
  await p.screenshot({ path: `${OUT}/kalici-baglanti.png` });
  await p.close();
  for (const u of [pano.startsWith('http') ? pano : null].filter(Boolean)) {
    const p2 = await c.newPage(); await p2.goto(u, { waitUntil: 'load' });
    for (const t of [1500, 3000, 5000, 8000]) {
      await sleep(t === 1500 ? 1500 : t === 3000 ? 1500 : t === 5000 ? 2000 : 3000);
      const f2 = p2.frames().find((f) => /iframe\.html/.test(f.url()));
      console.log(t, await f2.evaluate(() => ({ H: document.documentElement.scrollHeight, y: Math.round(scrollY), kod: Math.round(document.getElementById('kod-title')?.getBoundingClientRect().top ?? -1) })).catch((e) => String(e).slice(0, 80)));
    }
    await p2.screenshot({ path: `${OUT}/kalici-baglanti-acilis.png` });
  }
} finally { await b.close(); }
