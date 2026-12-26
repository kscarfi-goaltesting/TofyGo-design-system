import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 358, height: 300 } }); p.on('console', (m) => m.type() === 'error' && console.log(m.text().slice(0, 200)));
await p.goto('http://127.0.0.1:6007/iframe.html?id=kural--drawing&viewMode=story&globals=theme:light;audience:adult;motion:reduce;locale:en&args=component:SwipeActions;rule:name-the-row;side:do'); await p.waitForTimeout(8000);
await p.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/nat.png' });
console.log(await p.evaluate(() => document.body.innerText.slice(0, 300))); await b.close();
