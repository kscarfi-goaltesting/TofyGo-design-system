// Storybook kenar çubuğu araması ve kitaba dönüş yolu
import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(5000);
  const p = await c.newPage(); await p.goto(`${B}/storybook/`, { waitUntil: 'load' }); await sleep(3500);
  console.log('açılan', p.url().replace(B, ''));
  await p.screenshot({ path: `${OUT}/sb-giris.png` });
  for (const t of ['modal', 'buton', 'renk', 'takvim', 'dialog', 'fill.primary', 'snackbar']) {
    await p.keyboard.press('Control+k').catch(() => {}); const inp = p.locator('#storybook-explorer-searchfield'); await inp.fill(t); await sleep(500);
    console.log(t, '->', await p.evaluate(() => [...document.querySelectorAll('[role=option]')].slice(0, 6).map((x) => x.textContent.trim().slice(0, 50))));
    if (t === 'modal' || t === 'renk') await p.screenshot({ path: `${OUT}/sb-ara-${t}.png` });
  }
  const f = p.frames().find((x) => /iframe\.html/.test(x.url()));
  const links = await f.evaluate(() => [...document.querySelectorAll('a[href]')].map((x) => [x.textContent.trim().slice(0, 40), x.getAttribute('href')]).filter((x) => !/path=|^#/.test(x[1])).slice(0, 30));
  console.log('başlangıçtan dışarı bağlar', JSON.stringify(links));
  console.log('logo bağı', await p.evaluate(() => [...document.querySelectorAll('a')].filter((a) => a.querySelector('img,svg') || /TofyGo/.test(a.title + a.getAttribute('aria-label'))).slice(0, 4).map((a) => a.getAttribute('href') + '|' + (a.title || '') + '|' + a.target)));
} catch (e) { console.log('HATA', String(e).slice(0, 500)); } finally { await b.close(); }
