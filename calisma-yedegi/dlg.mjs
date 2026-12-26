import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const theme of ['light', 'dark']) {
  const p = await b.newPage({ viewport: { width: 700, height: 520 } });
  await p.goto(`http://127.0.0.1:6006/iframe.html?id=dialog--default&viewMode=story&globals=theme:${theme};audience:adult`, { timeout: 90000 });
  await p.getByRole('button', { name: 'Rename class' }).click({ timeout: 60000 });
  await p.getByRole('textbox').fill('');
  await p.waitForTimeout(700);
  await p.screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/dlg-${theme}.png` });
}
await b.close();
