// node canli-b.mjs <genişlik> <tema> <çıktı> → ana sayfadaki üç canlı ekranı açar, boylarını ölçer
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { serve } from '/home/user/tofygo-design-system/scripts/lib/serve.ts';
const [width, theme, out] = process.argv.slice(2);
const served = await serve('kitap-ajan-b', 0, '/TofyGo-design-system');
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: Number(width), height: 1000 }, colorScheme: theme, reducedMotion: 'reduce' });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(`${served.url}/`, { waitUntil: 'load' });
const boxes = page.locator('.sutunlar .canli');
const count = await boxes.count();
const before = await boxes.evaluateAll((all) => all.map((b) => Math.round(b.querySelector('.canli__kapak').getBoundingClientRect().height)));
for (let i = 0; i < count; i++) { await boxes.nth(i).locator('.canli__kapak').scrollIntoViewIfNeeded(); await boxes.nth(i).locator('.canli__kapak').click(); }
await page.waitForFunction(() => [...document.querySelectorAll('.sutunlar .canli')].every((b) => b.dataset.hal === 'hazir'), null, { timeout: 60000 });
await page.waitForTimeout(1500);
const after = await boxes.evaluateAll((all) => all.map((b) => {
  const f = b.querySelector('iframe'); const r = f.getBoundingClientRect(); const d = f.contentDocument.scrollingElement;
  return { ad: b.dataset.ad, ust: Math.round(r.top + scrollY), boy: Math.round(r.height), en: Math.round(r.width), icerik: d.scrollHeight, gorunen: d.clientHeight, kayar: d.scrollHeight > d.clientHeight, yatay: d.scrollWidth - d.clientWidth };
}));
// Kaydırılınca içeriğin sonuna gerçekten varılıyor mu
const reach = await boxes.evaluateAll((all) => all.map((b) => { const d = b.querySelector('iframe').contentDocument.scrollingElement; d.scrollTop = 1e6; const v = d.scrollTop + d.clientHeight >= d.scrollHeight - 1; d.scrollTop = 0; return v; }));
const heads = await page.evaluate(() => [...document.querySelectorAll('.sutunlar > div > :not(.canli)')].map((e) => `${e.tagName} ${Math.round(e.getBoundingClientRect().top + scrollY)}`));
console.log(JSON.stringify({ width, theme, kapak: before, canli: after, sonaVarir: reach, basliklar: heads, tasma: await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), errors }, null, 1));
await page.locator('.sutunlar').first().screenshot({ path: out });
await browser.close(); served.close(); process.exit(0);
