// Bütün belge sayfalarındaki "Kopyala" kodunu toplar.  node kopya.mjs çıktı.json [base]
import { writeFileSync } from 'node:fs';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, base = 'http://127.0.0.1:6006'] = process.argv.slice(2);
const index = await (await fetch(`${base}/index.json`)).json();
const ids = Object.values(index.entries).filter((e) => e.id.endsWith('--belge') && !/^(temel|ekranlar)-/.test(e.id)).map((e) => e.id);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const found = {};
const queue = [...ids];
await Promise.all(Array.from({ length: 3 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  for (let id; (id = queue.shift()); ) {
    await page.goto(`${base}/iframe.html?viewMode=docs&id=${id}`, { waitUntil: 'domcontentloaded' }).catch(() => {});
    const ok = await page.waitForSelector('.doc-page', { timeout: 40000 }).then(() => true, () => false);
    await page.waitForTimeout(250);
    found[id] = ok ? await page.evaluate(() => document.querySelector('.doc-play__code pre, .doc-play__code code')?.textContent ?? null) : 'AÇILMADI';
  }
}));
await browser.close();
writeFileSync(out, JSON.stringify(found, null, 1));
console.log(Object.keys(found).length, 'sayfa', Object.values(found).filter((c) => c === null).length, 'panelsiz', Object.values(found).filter((c) => c === 'AÇILMADI').length, 'açılmadı');
