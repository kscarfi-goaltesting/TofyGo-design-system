// node s.mjs <ad> <yol> <genislik> <tema> [full|menu|ara:<soz>|y:<px>]
import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const arg of process.argv.slice(2)) {
  const [name, path, width, theme, what = ''] = arg.split('|');
  const c = await b.newContext({ viewport: { width: +width, height: +width < 600 ? 844 : 800 }, colorScheme: theme });
  const p = await c.newPage();
  p.on('pageerror', (e) => console.log(name, e.message));
  await p.goto('http://127.0.0.1:6010/TofyGo-design-system/' + path);
  await p.waitForTimeout(1200);
  if (what === 'menu') { await p.locator('.ust__menu').click(); await p.waitForTimeout(500); }
  if (what.startsWith('ara:')) { await p.locator('[data-ara]').click(); await p.locator('.ara input').fill(what.slice(4)); await p.waitForTimeout(500); }
  if (what.startsWith('y:')) { await p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), +what.slice(2)); await p.waitForTimeout(700); }
  if (what === 'full') { await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); }); await p.waitForTimeout(500); }
  await p.screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/kitap/${name}.png`, fullPage: what === 'full' });
  await c.close();
}
await b.close();
