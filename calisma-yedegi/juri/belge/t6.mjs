import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  // gerçek tekerlek ile yukarı
  for (const id of ['button', 'text-field', 'timeline']) {
    const p = await c.newPage();
    await p.goto(`${B}/storybook/?path=/docs/${id}--belge#kod`, { waitUntil: 'load' });
    await sleep(5000);
    const f = p.frames().find((x) => /iframe\.html/.test(x.url()));
    const st = () => f.evaluate(() => ({ H: document.documentElement.scrollHeight, y: Math.round(scrollY), ornek: Math.round(document.querySelector('.doc-stage')?.getBoundingClientRect().height ?? 0) }));
    console.log(id, 'açılış', JSON.stringify(await st()));
    await p.mouse.move(800, 400);
    for (let i = 0; i < 6; i++) { await p.mouse.wheel(0, -900); await sleep(300); }
    console.log(id, '6 tekerlek yukarı', JSON.stringify(await st()));
    await f.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await sleep(300);
    const a = await st(); await sleep(2000); const d = await st();
    console.log(id, 'başa dön', JSON.stringify(a), '2 sn sonra', JSON.stringify(d));
    await p.close();
  }
} finally { await b.close(); }
