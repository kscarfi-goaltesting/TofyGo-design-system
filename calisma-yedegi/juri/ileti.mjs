// Alan iletisi gelince ve gidince alttaki düğme kaç karede, kaç pikselle yer değiştiriyor?
//   node ileti.mjs <web|native> <hikâye> <kaydet düğmesi> [yazılacak alan rolü] [genişlik]
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [plat, story, save = 'Check', width = '390', tur = 'iki'] = process.argv.slice(2);
const base = plat === 'native' ? (process.env.NATIVE ?? 'http://127.0.0.1:6007') : (process.env.WEB ?? 'http://127.0.0.1:6006');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: +width, height: 844 } });
await page.goto(`${base}/iframe.html?id=${story}&viewMode=story`, { waitUntil: 'load' });
await page.waitForFunction(() => document.querySelector('button, [role=button]'), null, { timeout: 60000 });
await page.waitForTimeout(1200);
await page.evaluate((save) => {
  window.iz = [];
  const pick = () => [...document.querySelectorAll('button, [role=button]')].find((b) => b.textContent.trim() === save && !b.closest('[inert]'));
  const tick = () => { const b = pick(); if (b) window.iz.push([Math.round(performance.now()), Math.round(b.getBoundingClientRect().top * 10) / 10]); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}, save);
const read = async (name) => {
  await page.waitForTimeout(900);
  const iz = await page.evaluate(() => window.iz.splice(0));
  let last = iz[0]?.[1]; let big = 0; const steps = [];
  for (const [at, y] of iz) { if (y !== last) { steps.push(`${at - iz[0][0]}:${y}`); big = Math.max(big, Math.abs(y - last)); last = y; } }
  console.log(`${name}: ilk ${iz[0]?.[1]} son ${last}, en büyük tek kare ${big.toFixed(1)} px, ${steps.length} adım  ${steps.slice(0, 14).join(' ')}`);
};
await read('durağan');
await page.locator('button, [role=button]').filter({ hasText: save }).last().click({ timeout: 8000 });
await read('kaydet');
const field = page.locator('input:not([type=hidden]), textarea').first();
await field.focus();
await page.keyboard.type('A');
await read('tek harf');
await browser.close();
