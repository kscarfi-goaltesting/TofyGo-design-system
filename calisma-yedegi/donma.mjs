// node donma.mjs <baz> <hikâye> [genişlik…]: sayfa donuyor mu
import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [base, story, ...widths] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const width of (widths.length ? widths : ['390']).map(Number)) for (const motion of ['reduce', 'no-preference']) for (const clock of [false, true]) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: motion });
  const page = await context.newPage();
  if (clock) await page.clock.setFixedTime(new Date('2026-12-24T09:00:00+03:00'));
  const go = async () => {
    await page.goto(`${base}/iframe.html?id=${story}&viewMode=story&globals=theme:light;motion:${motion === 'reduce' ? 'reduce' : 'auto'};a11y.manual:!true`);
    await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount);
    await page.evaluate(async () => { await document.fonts.ready; });
    await page.waitForTimeout(700);
    await page.screenshot({ fullPage: true, animations: 'disabled' });
    return 'tamam';
  };
  const out = await Promise.race([go().catch((e) => String(e).split('\n')[0]), new Promise((r) => setTimeout(() => r('DONDU'), 12000))]);
  console.log(width, motion, clock ? 'sabit saat' : 'gerçek saat', out);
  await Promise.race([context.close(), new Promise((r) => setTimeout(r, 1500))]);
}
process.exit(0);
