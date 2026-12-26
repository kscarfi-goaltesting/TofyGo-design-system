// Karşılama ekranını oynar: Open it → şehir → Press; sonra kutlamalar. Tofy'nin son hâli çekilir.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const shots = [];
const run = async (base, tag, theme, width, height, index, reduced) => {
  const p = await b.newPage({ viewport: { width, height }, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  await p.goto(`${base}/iframe.html?viewMode=story&id=ekranlar-karsilama--default&globals=theme:${theme}`);
  await p.getByRole('button', { name: 'Open it' }).click();
  await p.waitForTimeout(700);
  await p.getByRole('button', { name: ['Istanbul', 'London', 'New York', 'Tokyo'][index] }).click();
  await p.waitForTimeout(700);
  await p.getByRole('button', { name: 'Press' }).click();
  await p.waitForTimeout(5200);
  await p.screenshot({ path: `tasarim/sehir-${tag}.png` }); shots.push(`tasarim/sehir-${tag}.png`);
  await p.close();
};
const web = 'http://localhost:6006', native = 'http://localhost:6007';
await run(web, 'w-ist', 'light', 390, 844, 0); await run(web, 'w-lon-koyu', 'dark', 390, 844, 1); await run(native, 'n-ny', 'light', 390, 844, 2); await run(native, 'n-tok', 'light', 390, 660, 3, true);
const c = await b.newPage({ viewport: { width: 390, height: 844 } });
for (const [base, t] of [[web, 'w'], [native, 'n']]) { await c.goto(`${base}/iframe.html?viewMode=story&id=celebration--overview&globals=theme:light`); await c.waitForTimeout(5000); await c.screenshot({ path: `tasarim/sehir-kutlama-${t}.png` }); shots.push(`tasarim/sehir-kutlama-${t}.png`); }
await b.close();
console.log(shots.join(' '));
