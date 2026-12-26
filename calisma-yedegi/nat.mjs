import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 800, height: 900 } });
await p.goto('http://127.0.0.1:6008/iframe.html?id=swipe-actions--belge&viewMode=docs&globals=theme:light;motion:reduce'); await p.waitForTimeout(6000);
console.log(await p.evaluate(() => [...document.querySelectorAll('.doc-rule__stage,.doc-anatomy__stage')].map((s) => s.outerHTML.slice(0, 500))));
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 800)); } });
await p.waitForTimeout(3000); await p.screenshot({ path: '/tmp/claude-0/s/845220281294/scratchpad/nat.png', fullPage: true }); await b.close();
