import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 640 } });
await p.goto('http://127.0.0.1:6022/native/iframe.html?id=button--primary&viewMode=story&globals=theme:dark'); await p.waitForTimeout(2500);
console.log(await p.evaluate(() => { const out = []; for (let e = document.querySelector('#storybook-root [role=button]'); e; e = e.parentElement) out.push([e.tagName, e.id, getComputedStyle(e).backgroundColor, Math.round(e.getBoundingClientRect().height)].join(' ')); return out.join('\n'); }));
await b.close();
