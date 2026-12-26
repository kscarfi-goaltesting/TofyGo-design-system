import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const id of process.argv.slice(2)) {
  const p = await b.newPage({ viewport: { width: 390, height: 800 } });
  p.on('console', async (m) => { if (m.type() === 'error') { console.log(id, m.text().slice(0, 200)); for (const a of m.args()) console.log('   ', String(await a.evaluate((x) => x?.stack ?? String(x))).slice(0, 900)); } });
  await p.goto(`http://localhost:6007/iframe.html?id=${id}&viewMode=story`); await p.waitForTimeout(2500); await p.close();
}
await b.close();
