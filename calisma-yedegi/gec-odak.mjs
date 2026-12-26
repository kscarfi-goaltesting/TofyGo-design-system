// Yavaş bağlantı: çerçevedeki örneğin dosyaları geç gelir. Odak belgede kalmalı.
import { createRequire } from 'node:module'; const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [base, wait] = process.argv.slice(2); const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] }); const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
await p.context().addInitScript(() => Object.defineProperty(Navigator.prototype, 'userActivation', { get: () => undefined }));
await p.route('**/*', async (r) => { const f = r.request().frame(); if (f.parentFrame() && !r.request().isNavigationRequest() && /\.(js|tsx?|mjs)|feedback|cevap/i.test(r.request().url())) await new Promise((d) => setTimeout(d, Number(wait) * Math.min(1, 1))); await r.continue(); });
await p.goto(base + '/iframe.html?id=ekranlar-cevap--belge&viewMode=docs'); const seen = [];
for (let i = 0; i < 40; i++) { await p.waitForTimeout(1000); const s = await p.evaluate(() => ({ held: document.activeElement?.tagName, drawn: [...document.querySelectorAll('iframe')].map((f) => !!f.contentDocument?.querySelector('#storybook-root > *')).join() })); const line = JSON.stringify(s); if (seen.at(-1)?.[1] !== line) { seen.push([i + 1, line]); console.log(i + 1 + '. sn', line); } }
await b.close();
