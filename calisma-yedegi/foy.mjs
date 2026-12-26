// Bileşen föyü: bir bileşenin Overview hikâyesi, web ve native yan yana, açık ve koyu, 390 px; altında web 1280 px açık ve koyu.
//   node foy.mjs <klasör> [--web taban] [--native taban] [--jobs 3] [--wide] [--audience adult|child] kimlik…
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const require = createRequire('/home/user/tofygo-design-system/package.json');
const { chromium } = require('playwright');
const { showStory } = await import('/home/user/tofygo-design-system/scripts/lib/story.ts');
const args = process.argv.slice(2);
const opt = { web: 'http://127.0.0.1:6022/TofyGo-design-system/storybook', native: 'http://127.0.0.1:6022/TofyGo-design-system/native', jobs: '3', suffix: 'overview' };
for (let i = 0; i < args.length; i++) if (args[i].startsWith('--')) { const k = args[i].slice(2); if (k === 'wide' || k === 'phone') { opt[k] = true; args.splice(i, 1); } else { opt[k] = args[i + 1]; args.splice(i, 2); } i--; }
const [out, ...ids] = args;
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const index = {};
for (const side of ['web', 'native']) index[side] = new Set(Object.keys((await (await fetch(`${opt[side]}/index.json`)).json()).entries));
const views = [
  ...(opt.wide ? [] : [['web', 'light', 390], ['native', 'light', 390], ['web', 'dark', 390], ['native', 'dark', 390]]),
  ...(opt.phone ? [] : [['web', 'light', 1280], ['web', 'dark', 1280]]),
];
const shots = {};
const lane = async (view) => {
  const [side, theme, width] = view;
  const page = await browser.newPage({ viewport: { width, height: 844 } });
  let open = false;
  for (const id of ids) {
    const story = id.includes('--') ? id : `${id}--${opt.suffix}`;
    if (!index[side].has(story)) { (shots[id] ??= {})[view] = null; continue; }
    const globals = { theme, ...(opt.audience ? { audience: opt.audience } : {}) };
    if (!open) {
      await page.goto(`${opt[side]}/iframe.html?id=${story}&viewMode=story&globals=${Object.entries(globals).map((pair) => pair.join(':')).join(';')}`, { waitUntil: 'load', timeout: 90000 });
      await page.waitForFunction(() => document.body.classList.contains('sb-show-main') && document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 90000 }).catch(() => {});
      open = true;
    } else {
      const failed = await showStory(page, { id: story, globals });
      if (failed) console.log(`${side} ${theme} ${width} ${id}: ${failed}`);
    }
    await page.evaluate(() => document.fonts.ready).catch(() => {});
    await page.waitForTimeout(900);
    const buffer = await page.screenshot({ fullPage: true });
    (shots[id] ??= {})[view] = `data:image/png;base64,${buffer.toString('base64')}`;
  }
  await page.close();
};
let next = 0;
await Promise.all(Array.from({ length: Number(opt.jobs) }, async () => { while (next < views.length) await lane(views[next++]).catch((error) => console.log(`${views[next - 1]}: ${error.message.slice(0, 200)}`)); }));
const sheet = async (name, columns, width) => {
  const page = await browser.newPage({ viewport: { width, height: 600 } });
  await page.setContent(`<body style="margin:8px;background:#6b6b6b;font:12px sans-serif;color:#fff"><div style="display:flex;gap:8px;align-items:flex-start">${columns.map(([title, src]) => `<figure style="margin:0"><figcaption style="padding:0 0 4px">${title}</figcaption>${src ? `<img src="${src}">` : '<p>yok</p>'}</figure>`).join('')}</div>`);
  await page.waitForTimeout(150);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  // Uzun föy parçalara bölünür: her parça tam boyda okunur.
  const parts = Math.ceil(height / 2400);
  await page.setViewportSize({ width, height: Math.min(height, 2400) });
  for (let part = 0; part < parts; part++) {
    await page.setViewportSize({ width, height: Math.min(2400, height - part * 2400) });
    await page.evaluate((y) => window.scrollTo(0, y), part * 2400);
    await page.screenshot({ path: `${out}/${name}${parts > 1 ? `-${part + 1}` : ''}.png` });
  }
  await page.close();
  return `${name}: ${height} px, ${parts} parça`;
};
for (const id of ids) {
  const own = shots[id] ?? {};
  const phone = views.filter(([, , width]) => width === 390);
  const wide = views.filter(([, , width]) => width === 1280);
  if (phone.length) console.log(await sheet(id, phone.map((view) => [view.join(' '), own[view]]), 4 * 398 + 8));
  if (wide.length) console.log(await sheet(`${id}-genis`, wide.map((view) => [view.join(' '), own[view]]), 2 * 1288 + 8));
}
await browser.close();
