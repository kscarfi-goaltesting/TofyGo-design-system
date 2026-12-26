// Konuşma butonunun bekleme hâlini art arda çeker, hangi karelerin farklı olduğunu söyler
import { createRequire } from 'node:module'; import { createHash } from 'node:crypto'; import { writeFileSync } from 'node:fs';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [base, story, out] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const c = await b.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } }); const p = await c.newPage();
await p.clock.setFixedTime(new Date('2026-12-24T09:00:00+03:00'));
const seen = new Map();
for (let i = 0; i < 14; i++) {
  await p.goto(`${base}/iframe.html?id=${story}&viewMode=story&globals=theme:dark;motion:reduce;a11y.manual:!true`);
  await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount);
  await p.evaluate(() => document.fonts.ready);
  for (const wait of [400, 250, 250, 700]) { await p.waitForTimeout(wait); const png = await p.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' }); const h = createHash('md5').update(png).digest('hex').slice(0, 6); if (!seen.has(h)) { seen.set(h, 0); writeFileSync(`${out}-${h}.png`, png); } seen.set(h, seen.get(h) + 1); }
}
console.log([...seen]); await b.close();
