import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 390, 844);
  const F = (p) => p.frames().find((x) => /iframe\.html/.test(x.url()));
  let p = await c.newPage();
  await p.goto(B + '/storybook/?path=/docs/temel-harita--belge', { waitUntil: 'load' }); await sleep(4500);
  let f = F(p);
  const name = () => f.evaluate(() => { const a = [...document.querySelectorAll('a')].find((x) => x.offsetParent && x.closest('.doc-main,.doc-body') && /docs\//.test(x.getAttribute('href') || '')); return a?.textContent; });
  console.log('başta', await name());
  await f.getByRole('button', { name: 'CharacterStage', exact: true }).first().click(); await sleep(1500);
  console.log('390 CharacterStage →', await name(), p.url().split('#')[1]);
  await p.screenshot({ path: `${OUT}/harita-yonetici-390.png` });
  // sekme: hashchange ile (adres çubuğundan)
  await p.goto(B + '/storybook/?path=/docs/temel-harita--belge#Celebration'); await sleep(2500); f = F(p);
  console.log('adresten Celebration →', await name());
} finally { await b.close(); }
