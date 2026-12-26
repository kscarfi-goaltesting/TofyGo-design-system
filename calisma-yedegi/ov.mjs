import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 844 } });
for (const u of process.argv.slice(2)) { await p.goto('http://127.0.0.1:6010/TofyGo-design-system/' + u); await p.addStyleTag({ content: 'html{font-size:200%}' });
 console.log(u, await p.evaluate(() => { const w = innerWidth; return [document.documentElement.scrollWidth, ...[...document.querySelectorAll('main *')].filter((e) => e.getBoundingClientRect().right > w + 1 && !e.closest('svg') && getComputedStyle(e).position !== 'absolute').map((e) => `${e.tagName}.${e.className} ${Math.round(e.getBoundingClientRect().left)}-${Math.round(e.getBoundingClientRect().right)} ${e.textContent.trim().slice(0, 30)}`).slice(0, 14)]; })); }
await b.close();
