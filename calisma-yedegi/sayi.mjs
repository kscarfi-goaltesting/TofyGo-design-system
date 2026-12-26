import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1100, height: 900 } }); const out = [];
for (const id of ['task-stars', 'progress-bar', 'ink-counter', 'heading', 'lesson-progress', 'stamp']) {
  await p.goto(`http://127.0.0.1:6022/storybook/iframe.html?viewMode=docs&id=${id}--belge`); await p.waitForSelector('.doc-stage'); await p.waitForTimeout(1200);
  const play = p.locator('.doc-play'); if (!(await play.count())) { console.log(id, 'panel yok'); continue; }
  const two = play.locator('label').filter({ hasText: /^2$/ }); if (await two.count()) { await two.first().click(); await p.waitForTimeout(500); }
  console.log(id, '|', (await play.locator('.doc-play__code').innerText()).replace(/\n/g, ' '));
  await p.locator('#ornek').screenshot({ path: `${process.argv[2]}/sayi-${id}.png` }); out.push(`${process.argv[2]}/sayi-${id}.png`);
}
await b.close();
