import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch(); const t0 = Date.now();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(6000); const p = await c.newPage();
  await p.goto(`${B}/`, { waitUntil: 'load' }); await sleep(600);
  await p.keyboard.press('/'); await sleep(700);
  for (const q of ['toast', 'button', 'renk', 'soru', 'ses', 'marka', 'token']) {
    const i = p.locator('input[type=search], dialog input, [role=dialog] input, [role=combobox]').first();
    await i.fill(q); await sleep(700);
    const r = await p.evaluate(() => {
      const box = document.querySelector('dialog[open], [role=dialog]') || document.body;
      return [...box.querySelectorAll('a')].slice(0, 12).map((a) => { const m = a.querySelector('span, i, svg, div'); let bg = ''; for (const x of a.querySelectorAll('*')) { const k = getComputedStyle(x).backgroundColor; if (k !== 'rgba(0, 0, 0, 0)') { bg = k; break; } } return `${a.getAttribute('href')} [${bg}] ${a.textContent.trim().replace(/\s+/g, ' ').slice(0, 70)}`; });
    });
    console.log('==', q, r.length); r.forEach((x) => console.log('  ', x));
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
