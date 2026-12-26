// Biçim gösterimi: bileşen sayfasının "Biçim" bölümü, dar ve geniş, açık ve koyu.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [base, ...ids] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
await Promise.all(ids.flatMap((id) => [[390, 'light'], [390, 'dark'], [1280, 'dark']].map(async ([w, t]) => {
  const c = await b.newContext({ viewport: { width: w, height: 900 } }); const p = await c.newPage();
  await p.goto(`${base}/iframe.html?id=${id}--belge&viewMode=docs&globals=theme:${t}`, { waitUntil: 'load' });
  const part = p.locator('.doc-shapes, [class*="doc-shape"]').first();
  await part.waitFor({ timeout: 30000 }).catch(() => console.log(id, w, 'biçim bölümü yok'));
  await part.scrollIntoViewIfNeeded().catch(() => {}); await p.waitForTimeout(1200);
  await part.screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/hap/${id}-${w}-${t}.png` }).catch((e) => console.log(id, w, String(e).slice(0, 100)));
  await c.close();
})));
await b.close();
