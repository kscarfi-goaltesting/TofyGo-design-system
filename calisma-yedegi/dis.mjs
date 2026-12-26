import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 900 } });
await p.goto('http://127.0.0.1:6007/iframe.html?id=dropdown-menu--overview&viewMode=story&globals=theme:dark');
await p.getByText('Print').first().waitFor({ timeout: 15000 });
console.log(await p.evaluate(() => { let e = [...document.querySelectorAll('div')].filter((d) => d.textContent === 'Print').pop(); const out = []; for (let i = 0; i < 5 && e; i++, e = e.parentElement) out.push([...e.attributes].filter((a) => !['style', 'class'].includes(a.name)).map((a) => `${a.name}=${a.value}`).join(' ')); return out.join('\n'); }));
await b.close();
