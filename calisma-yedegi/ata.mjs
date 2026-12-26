import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })).newPage();
await p.goto('http://127.0.0.1:6052/TofyGo-design-system/bilesenler/form/', { waitUntil: 'load' });
await p.addStyleTag({ content: 'html{font-size:200%}' });
await p.evaluate(() => document.fonts.ready);
console.log(JSON.stringify(await p.evaluate(() => { let e = [...document.querySelectorAll('main li a')].find((a) => a.textContent === 'KeyboardAwareForm'); const out = []; while (e && e.id !== 'icerik') { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); out.push([e.tagName, e.className, s.display, Math.round(r.left), Math.round(r.right), s.minWidth, s.fontSize, s.paddingInlineStart, s.paddingInlineEnd]); e = e.parentElement; } return out; }), null, 0));
await b.close();
