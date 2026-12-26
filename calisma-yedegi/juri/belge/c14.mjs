import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800); c.setDefaultTimeout(6000); await c.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  const p = await c.newPage(); await p.goto(`${B}/storybook/?path=/docs/button--belge`, { waitUntil: 'load' }); await sleep(4000);
  const f = p.frames().find((x) => /iframe\.html\?.*button--belge/.test(x.url()));
  await f.evaluate(() => { window.__kop = []; navigator.clipboard.writeText = async (t) => { window.__kop.push(t); }; });
  // Native sekmesi
  const rn = f.locator('label', { hasText: /^React Native$/ }).first(); console.log('RN sekmesi', await rn.count());
  if (await rn.count()) { await rn.scrollIntoViewIfNeeded(); await rn.click(); await sleep(300); await f.getByRole('button', { name: /Kopyala$/ }).last().click(); await sleep(200); console.log('RN kopya', (await f.evaluate(() => window.__kop.pop() || '')).slice(0, 200)); await p.screenshot({ path: `${OUT}/kopya-rn.png` }); }
  // Token izi yöneticide
  const sw = f.getByRole('switch', { name: /Token izi/ }).first(); console.log('switch', await sw.count());
  await sw.scrollIntoViewIfNeeded(); await sw.click(); await sleep(500);
  const btn = f.locator('.doc-stage .ds-button').first(); const bb = await btn.boundingBox(); console.log(bb && Math.round(bb.width));
  await btn.click({ position: { x: 40, y: 20 } }); await sleep(800); await p.screenshot({ path: `${OUT}/iz-yonetici.png` });
  console.log(await f.evaluate(() => [...document.querySelectorAll('[class*="trace"], [class*="iz"]')].slice(0, 5).map((x) => String(x.className).slice(0, 40) + ':' + x.textContent.trim().slice(0, 100))));
  const l = f.locator('a', { hasText: /fill\.primary\.default|button\./ }).first(); console.log('iz bağlantısı', await l.count(), await l.getAttribute('href').catch(() => null), await l.textContent().catch(() => null));
} catch (e) { console.log('HATA', String(e).slice(0, 500)); } finally { await b.close(); }
