import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
await p.goto('http://127.0.0.1:6006/iframe.html?id=side-navigation--overview&viewMode=story', { waitUntil: 'load' });
await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount);
await p.waitForTimeout(2500);
console.log(await p.evaluate(() => { const i = document.querySelector('.ds-logo__icon'); const chain = []; for (let e = i; e && chain.length < 6; e = e.parentElement) { const s = getComputedStyle(e), r = e.getBoundingClientRect(); chain.push(`${e.className?.baseVal ?? e.className} ${Math.round(r.width)}x${Math.round(r.height)} op=${s.opacity} vis=${s.visibility} disp=${s.display} ov=${s.overflow}`); } return chain.join('\n') + '\n' + i.outerHTML.slice(0, 700); }));
await p.mouse.wheel(0, 600); await p.waitForTimeout(600);
await p.screenshot({ path: S('dar-menu.png') });
await b.close();
function S(f) { return '/tmp/claude-0/s/845220281294/scratchpad/' + f; }
