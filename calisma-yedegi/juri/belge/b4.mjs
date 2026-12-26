import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  const p = await c.newPage();
  const errs = []; p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 300)));
  for (const u of ['button--default&viewMode=story', 'button--belge&viewMode=docs']) {
    await p.goto(`${B}/storybook/iframe.html?id=${u}`, { waitUntil: 'load' }); await sleep(3000);
    console.log(u, errs, await p.evaluate(() => { const e = [...document.querySelectorAll('button')].find((x) => /Continue/.test(x.textContent)); if (!e) return document.body.innerText.slice(0, 300); const s = getComputedStyle(e); const o = { cls: e.className, bg: s.backgroundColor }; for (const k of ['--tg-fill-primary-default', '--ds-fill-primary-default', '--ds-button-primary-fill', '--tg-button-primary-fill']) o[k] = s.getPropertyValue(k); return o; }));
    await p.screenshot({ path: `${OUT}/on-ek-${u.slice(0, 12)}.png` });
  }
} finally { await b.close(); }
