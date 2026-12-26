// Bir hikâyenin adımlarını sırayla çeker: node adim.mjs çıktı.png genişlik yükseklik ölçek tema hikâye 'bekle:ms' 'tık:seçici' 'çek' …
import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/package.json')('playwright');
const [out, w, h, scale, theme, story, ...steps] = process.argv.slice(2);
const native = story.startsWith('native:'); const id = story.replace('native:', '');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
await p.goto(`http://127.0.0.1:${native ? 6007 : 6006}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
await p.waitForSelector('#storybook-root *', { timeout: 60000 }).catch(() => {});
const shots = [];
for (const s of steps) { const [k, ...r] = s.split(':'); const v = r.join(':'); if (k === 'bekle') await p.waitForTimeout(+v); else if (k === 'tık') await p.locator(v).first().click({ timeout: 20000 }); else if (k === 'tuş') await p.keyboard.press(v); else shots.push((await p.screenshot()).toString('base64')); }
const q = await b.newPage({ viewport: { width: Math.round(shots.length * (w * scale + 10) + 10), height: Math.round(h * scale + 20) } });
await q.setContent(`<body style="margin:10px;background:#777;display:flex;gap:10px">${shots.map((x) => `<img src="data:image/png;base64,${x}" style="width:${w * scale}px">`).join('')}`);
await q.waitForTimeout(200); await q.screenshot({ path: out }); await b.close();
