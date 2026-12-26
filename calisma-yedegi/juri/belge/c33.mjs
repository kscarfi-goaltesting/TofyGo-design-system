import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  // kitapta arama + kopyalama
  const c = await ctx(b, 1280, 800, { extra: { permissions: ['clipboard-read', 'clipboard-write'] } }); c.setDefaultTimeout(6000); const p = await c.newPage();
  await p.goto(`${B}/`, { waitUntil: 'load' }); await sleep(900);
  await p.keyboard.press('/'); await sleep(500);
  const input = p.locator('dialog input, [role=dialog] input, input[type=search]').first();
  for (const q of ['#8350da', '8350da', 'fill.primary.default', 'mor', 'primary', 'modal', 'Dialog', 'snackbar', 'skeleton', 'dark mode', 'koyu', 'kırmızı', 'buton', 'takvim', 'marka', 'yeni marka', 'lisans', 'sürüm', 'figma', 'npm', 'install', 'renk', 'telefon', 'klavye']) {
    await input.fill(q); await sleep(350);
    const r = await p.evaluate(() => { const d = document.querySelector('dialog[open], [role=dialog]') || document.body; const li = [...d.querySelectorAll('li a, [role=option]')].filter((x) => x.getClientRects().length); return { n: li.length, ilk: li.slice(0, 5).map((x) => x.textContent.replace(/\s+/g, ' ').trim().slice(0, 60)), bos: li.length ? '' : d.innerText.replace(/\s+/g, ' ').slice(0, 160) }; });
    console.log(q, '->', r.n, r.ilk.join(' | '), r.bos);
  }
} catch (e) { console.log('HATA', String(e).slice(0, 300)); } finally { await b.close(); }
