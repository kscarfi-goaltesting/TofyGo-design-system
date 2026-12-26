import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  const p = await c.newPage();
  await p.goto(B + '/', { waitUntil: 'load' }); await sleep(500);
  await p.keyboard.press('/'); await sleep(600);
  const inp = p.locator('dialog[open] input, [role=dialog] input, input[type=search]').first();
  for (const w of ['toast', 'select', 'can', 'renk']) {
    await inp.fill(w); await sleep(300);
    await p.screenshot({ path: `${OUT}/ara2-${w}.png` });
    console.log(w, await p.evaluate(() => { const d = document.querySelector('dialog[open]') || document.querySelector('[role=dialog]'); return [...d.querySelectorAll('a,[role=option]')].map((x) => x.innerText.replace(/\n/g, ' / ') + '  -> ' + (x.getAttribute('href') || '')); }));
  }
  // klavye
  await inp.fill('buton'); await sleep(300);
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowDown'); await sleep(200);
  await p.screenshot({ path: `${OUT}/ara2-klavye.png` });
  await p.keyboard.press('Enter'); await sleep(900);
  console.log('Enter sonrası', p.url());
  await p.screenshot({ path: `${OUT}/ara2-enter.png` });
} finally { await b.close(); }
