import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const open = new Set();
page.on('console', (m) => console.log(m.type(), m.text().slice(0, 300)));
page.on('pageerror', (e) => console.log('pageerror', e.message.slice(0, 400)));
page.on('request', (r) => open.add(r.url()));
page.on('response', (r) => { open.delete(r.url()); if (r.status() >= 400) console.log(r.status(), r.url().slice(0, 200)); });
page.on('requestfailed', (r) => { open.delete(r.url()); console.log('düştü', r.url().slice(0, 160), r.failure()?.errorText); });
page.on('websocket', (w) => { console.log('ws', w.url().slice(0, 120)); w.on('socketerror', (e) => console.log('ws hata', e)); w.on('close', () => console.log('ws kapandı')); });
const started = Date.now();
await page.goto(`${process.argv[2]}/iframe.html?id=ekranlar-cevap--default&viewMode=story&globals=theme:light`, { waitUntil: 'commit' });
for (let i = 0; i < 30; i++) { await page.waitForTimeout(500); if (await page.getByRole('progressbar').count()) break; }
console.log(Date.now() - started, 'ms', 'bekleyen', open.size, [...open].slice(0, 5));
console.log((await page.evaluate(() => document.body.innerText)).slice(0, 300));
await browser.close();
