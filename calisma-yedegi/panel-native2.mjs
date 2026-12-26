import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
p.on('console', (m) => ['error','warning'].includes(m.type()) && console.log('KONSOL', m.text().slice(0,300))); p.on('pageerror', (e) => console.log('HATA', String(e).slice(0,300)));
await p.goto('http://127.0.0.1:6006/iframe.html?viewMode=docs&id=button--belge&globals=platform:native'); await p.waitForTimeout(6000);
console.log(await p.evaluate(() => [...document.querySelectorAll('iframe')].map((f) => f.className + ' ' + f.src + ' ' + Math.round(f.getBoundingClientRect().top) + ' ' + (f.contentDocument?.querySelector('#storybook-root')?.innerHTML.length ?? 'yok'))));
await p.screenshot({ path: process.argv[2] });
await b.close();
