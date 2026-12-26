import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  for (const [w, h] of [[1280, 800], [390, 844]]) {
    const c = await ctx(b, w, h);
    const p = await c.newPage();
    await p.goto(B + '/', { waitUntil: 'load' }); await sleep(800);
    await p.click('button[aria-label="Menü"]'); await sleep(600);
    await p.screenshot({ path: `${OUT}/menu-${w}.png` });
    await p.keyboard.press('Escape'); await sleep(300);
    await p.click('[data-ara]'); await sleep(700);
    await p.screenshot({ path: `${OUT}/ara-bos-${w}.png` });
    const q = async (t, n) => {
      const inp = p.locator('dialog[open] input, [role=dialog] input, input[type=search]').first();
      await inp.fill(''); await inp.pressSequentially(t, { delay: 20 }); await sleep(500);
      await p.screenshot({ path: `${OUT}/ara-${n}-${w}.png` });
      const r = await p.evaluate(() => { const d = document.querySelector('dialog[open]') || document.querySelector('[role=dialog]'); return d ? d.innerText.replace(/\n+/g, ' | ').slice(0, 900) : 'yok'; });
      console.log(w, JSON.stringify(t), '=>', r);
    };
    if (w === 1280) for (const [t, n] of [['buton', 'buton'], ['onay kutusu', 'onay'], ['geri sayım', 'gerisayim'], ['titreşim', 'titresim'], ['asdfqwe', 'yok'], ['color.action.primary', 'token'], ['silme onayı', 'silme'], ['takvim', 'takvim'], ['tarih', 'tarih'], ['yeni marka', 'marka'], ['modal', 'modal'], ['açılır menü', 'acilir']]) await q(t, n);
    else for (const [t, n] of [['buton', 'buton'], ['asdfqwe', 'yok']]) await q(t, n);
    await c.close();
  }
} finally { await b.close(); }
