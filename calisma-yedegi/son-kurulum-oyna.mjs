import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const [ad, scheme] of [['acik', 'light'], ['koyu', 'dark']]) {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, colorScheme: scheme, hasTouch: true, isMobile: true });
  const p = await c.newPage(); const hata = [];
  p.on('pageerror', (e) => hata.push(e.message)); p.on('console', (m) => m.type() === 'error' && hata.push(m.text()));
  await p.goto('http://localhost:6071/');
  await p.getByRole('heading', { name: 'Which one is a dog?' }).waitFor({ timeout: 15000 });
  await p.getByText('A cat', { exact: true }).tap(); await p.waitForTimeout(2600);
  await p.screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/kur-${ad}-1.png` });
  const dogru = await p.locator('[data-status=correct],[data-state=correct]').count();
  await p.getByRole('button', { name: /Try again/ }).tap(); await p.waitForTimeout(500);
  await p.getByText('A dog', { exact: true }).tap(); await p.waitForTimeout(2200);
  await p.screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/kur-${ad}-2.png` });
  await p.getByRole('button', { name: /Next|Continue/ }).tap();
  await p.getByRole('heading', { name: 'Which one can fly?' }).waitFor({ timeout: 5000 });
  const tasma = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(ad, 'oynandı; ilk yanlışta açılan doğru şık:', dogru, 'taşma:', tasma, 'hata:', hata.length ? hata : 0);
  await c.close();
}
await b.close();
