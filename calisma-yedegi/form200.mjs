import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })).newPage();
for (const path of (process.argv[2] ?? 'bilesenler/form/').split(',')) {
  await p.goto('http://127.0.0.1:6052/TofyGo-design-system/' + path, { waitUntil: 'load' });
  await p.addStyleTag({ content: 'html{font-size:200%}' });
  await p.evaluate(() => document.fonts.ready);
  console.log(path, JSON.stringify(await p.evaluate(() => {
    const w = document.documentElement.clientWidth;
    const out = [...document.querySelectorAll('main *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > w + 1 && getComputedStyle(e).position !== 'fixed'; });
    return { sw: document.documentElement.scrollWidth, w, out: out.slice(0, 14).map((e) => [e.tagName, e.className?.baseVal ?? e.className, Math.round(e.getBoundingClientRect().right), (e.textContent || '').slice(0, 50)]) };
  })));
}
await b.close();
