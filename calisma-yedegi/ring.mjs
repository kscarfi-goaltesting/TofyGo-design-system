import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 700 } });
await p.goto('http://127.0.0.1:6007/iframe.html?id=sheet--open&viewMode=story');
await p.getByText('New words').first().waitFor({ timeout: 15000 });
await p.waitForTimeout(700);
console.log(await p.evaluate(() => { const a = document.activeElement; const c = getComputedStyle(a); return JSON.stringify({ tag: a.tagName, tab: a.tabIndex, style: a.getAttribute('style')?.slice(0, 200), cls: a.className.slice(0, 200), outline: c.outline, w: c.outlineWidth, s: c.outlineStyle, fv: a.matches(':focus-visible') }); }));
await b.close();
