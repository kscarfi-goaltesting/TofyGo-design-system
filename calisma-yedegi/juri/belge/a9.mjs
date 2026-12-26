// "Gerçek ekranda" çerçevesi: bileşen görünüyor mu
import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const ids = process.argv[2].split(',');
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  for (const id of ids) {
    const p = await c.newPage();
    await p.goto(`${B}/storybook/iframe.html?id=${id}--belge&viewMode=docs`, { waitUntil: 'load' });
    await p.waitForFunction(() => [...document.querySelectorAll('h1')].some((x) => x.offsetParent), null, { timeout: 15000 }).catch(() => {});
    await sleep(400);
    await p.evaluate(() => { const h = [...document.querySelectorAll('h2')].find((x) => /^Bağları/.test(x.textContent.trim())); h?.scrollIntoView({ block: 'start' }); });
    await sleep(3500);
    await p.evaluate(() => { const h = [...document.querySelectorAll('h2')].find((x) => /^Bağları/.test(x.textContent.trim())); h?.scrollIntoView({ block: 'start' }); });
    await sleep(700);
    await p.screenshot({ path: `${OUT}/bag-${id}.png` });
    const t = await p.evaluate(() => { const fr = [...document.querySelectorAll('iframe')].map((f) => f.src.split('?')[1]?.slice(0, 120)); const m = document.body.innerText.match(/Gerçek ekranda:[^\n]*/g); return { fr, m }; });
    console.log(id, JSON.stringify(t));
    await p.close();
  }
} finally { await b.close(); }
