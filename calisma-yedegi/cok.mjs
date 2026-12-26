// Aynı ekranları birkaç markada, web ve native önizlemede yan yana çeker ve tek görüntüde birleştirir.
//   node cok.mjs çıktı.png tema genişlik yükseklik satır-yüksekliği "ad=taban,ad=taban" hikâye…
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, theme, w, h, row, bases, ...ids] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const jobs = bases.split(',').flatMap((pair) => { const [name, base] = pair.split('='); return ids.map((id) => ({ name, base, id })); });
const shots = new Map();
let next = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  const context = await browser.newContext({ viewport: { width: +w, height: +h }, reducedMotion: 'reduce' });
  while (next < jobs.length) {
    const job = jobs[next++];
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message.slice(0, 200)));
    try {
      await page.goto(`${job.base}/iframe.html?id=${job.id}&viewMode=story&globals=theme:${theme};motion:reduce`);
      await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, undefined, { timeout: 8000 });
      await page.waitForLoadState('networkidle').catch(() => {});
      await page.waitForTimeout(700);
    } catch { errors.push('çizilmedi'); }
    if (errors.length) console.log(job.name, job.id, errors.join(' | '));
    shots.set(`${job.name}|${job.id}`, (await page.screenshot()).toString('base64'));
    await page.close();
  }
}));
const sheet = await browser.newPage({ viewport: { width: 200, height: 200 } });
await sheet.setContent(`<body style="margin:8px;background:#888;font:12px sans-serif;display:grid;gap:8px;width:max-content">${bases.split(',').map((pair) => { const [name] = pair.split('='); return `<div><b style="color:#fff">${name}</b><div style="display:flex;gap:8px">${ids.map((id) => `<img style="height:${row}px" src="data:image/png;base64,${shots.get(`${name}|${id}`)}">`).join('')}</div></div>`; }).join('')}`);
await sheet.waitForTimeout(300);
await (await sheet.$('body')).screenshot({ path: out });
await browser.close();
