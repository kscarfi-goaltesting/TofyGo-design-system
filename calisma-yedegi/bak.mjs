// node bak.mjs çıktı.png <light|dark|light,dark> <genişlik> <sütun> <ölçek> [--native] [--audience adult] [--locale tr] [--text 200] [--h 844] hikâye…
import { createRequire } from 'node:module';
const require = createRequire('/home/user/tofygo-design-system/package.json');
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const opt = {};
for (let i = 0; i < args.length; i++) if (args[i].startsWith('--')) { const k = args[i].slice(2); if (k === 'native' || k === 'full') { opt[k] = true; args.splice(i, 1); } else { opt[k] = args[i + 1]; args.splice(i, 2); } i--; }
const [out, themes, width, cols, scale, ...stories] = args;
const base = opt.base ?? (opt.native ? (process.env.NATIVE ?? 'http://127.0.0.1:6007') : (process.env.WEB ?? 'http://127.0.0.1:6006'));
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
// Sırayla ve en çok üçü birden: yüklü bilgisayarda hepsi birden yarım kalıyor.
const jobs = stories.flatMap((s) => themes.split(',').map((t) => [s, t]));
const shots = [];
const one = async ([s, t]) => {
  const p = await b.newPage({ viewport: { width: +width, height: +(opt.h ?? 844) } });
  const g = [`theme:${t}`, opt.audience && `audience:${opt.audience}`, opt.locale && `locale:${opt.locale}`, opt.text && `text:${opt.text}`, opt.contrast && `contrast:${opt.contrast}`, opt.motion && `motion:${opt.motion}`].filter(Boolean).join(';');
  await p.goto(`${base}/iframe.html?id=${s}&viewMode=story&globals=${g}`, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
  await p.waitForFunction(() => document.body.classList.contains('sb-show-main') && document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 90000 }).catch(() => console.log(`Error: ${s} çizilmedi`));
  await p.evaluate(() => document.fonts.ready).catch(() => {});
  await p.waitForTimeout(+(opt.wait ?? 1500));
  if (opt.click) { for (const c of opt.click.split('|')) { await p.locator(c).first().click(); await p.waitForTimeout(+(opt.after ?? 1500)); } }
  const buf = await p.screenshot({ fullPage: opt.full !== undefined || !opt.h });
  await p.close();
  return { s, t, src: `data:image/png;base64,${buf.toString('base64')}` };
};
let next = 0;
await Promise.all(Array.from({ length: 3 }, async () => { while (next < jobs.length) { const i = next++; shots[i] = await one(jobs[i]); } }));
const p = await b.newPage({ viewport: { width: Math.round(cols * (width * scale + 12) + 12), height: 800 } });
await p.setContent(`<body style="margin:12px;background:#777;font:13px sans-serif;color:#fff"><div style="columns:${cols};column-gap:12px">${shots.map((x) => `<figure style="margin:0 0 12px;break-inside:avoid"><figcaption>${x.s} ${x.t}</figcaption><img src="${x.src}" style="width:100%;display:block"></figure>`).join('')}</div>`);
await p.waitForTimeout(300);
await p.screenshot({ path: out, fullPage: true });
await b.close();
