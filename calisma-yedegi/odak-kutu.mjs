import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 420, height: 520 }, deviceScaleFactor: 1.5 });
const ids = await (await fetch('http://127.0.0.1:6006/index.json')).json();
const find = (re) => Object.keys(ids.entries).filter((k) => re.test(k));
console.log(find(/^checkbox--/).join(' '), '|', find(/^word-card--/).join(' '));
const st = find(/^checkbox--(danger|status|message|states|error)/)[0] ?? 'checkbox--overview';
await p.goto(`http://127.0.0.1:6006/iframe.html?id=${st}&viewMode=story&globals=audience:adult`);
await p.waitForSelector('.ds-checkbox', { timeout: 60000 });
const withMsg = p.locator('.ds-checkbox:has(.ds-field__said:not(:empty)) input').first();
if (await withMsg.count()) { await withMsg.focus(); await p.keyboard.press('Shift+Tab'); await p.keyboard.press('Tab'); }
await p.screenshot({ path: process.argv[2] });
console.log(st, await p.evaluate(() => { const c = document.activeElement?.closest('.ds-checkbox'); if (!c) return 'odak yok'; const r = c.querySelector('.ds-choice').getBoundingClientRect(), m = c.querySelector('.ds-field__said')?.getBoundingClientRect(), s = getComputedStyle(c.querySelector('.ds-choice')); return { satır: [r.top, r.bottom], mesaj: m && [m.top, m.bottom], halka: [s.outlineWidth, s.outlineOffset] }; }));
await b.close();
