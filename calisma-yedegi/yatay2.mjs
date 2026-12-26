import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [base, wait] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 844, height: 390 } });
await p.goto(`${base}/iframe.html?viewMode=story&id=ekranlar-soru--default&globals=theme:light`);
await p.getByText('What is the talk about?').first().waitFor();
await p.waitForTimeout(Number(wait));
const at = () => p.getByRole('radio', { name: /A science fair/ }).evaluate((el) => { const r = el.getBoundingClientRect(); const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return `${Math.round(r.top)}-${Math.round(r.bottom)} ${String(h?.className).slice(0, 40)} kaydırma ${Math.round(scrollY)}/${document.documentElement.scrollHeight - innerHeight}`; });
await p.getByRole('radio', { name: /A science fair/ }).click();
for (let i = 0; i < 6; i++) { console.log(await at()); await p.waitForTimeout(300); }
await b.close();
