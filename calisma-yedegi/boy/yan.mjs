// node yan.mjs çıktı.png hikâye…  — Android görüntüsü ile önizleme yan yana (dp cinsinden aynı ölçek)
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [out, ...ids] = process.argv.slice(2);
const dir = '/tmp/claude-0/s/845220281294/scratchpad/boy/android/';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const cells = [];
for (const id of ids) {
  const p = await b.newPage({ viewport: { width: 411, height: 840 } });
  await p.goto(`http://127.0.0.1:6007/iframe.html?viewMode=story&id=${id}&globals=theme:light;motion:reduce`);
  await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 20000 });
  await p.waitForTimeout(1500);
  const shot = (await p.screenshot()).toString('base64');
  await p.close();
  const file = readdirSync(dir).find((f) => f.startsWith(id) && !f.includes('dark')) ?? '';
  cells.push(`<figure><figcaption>${id} — Android (${file})</figcaption>${file ? `<img src="data:image/png;base64,${readFileSync(dir + file).toString('base64')}">` : 'yok'}</figure><figure><figcaption>önizleme</figcaption><img src="data:image/png;base64,${shot}"></figure>`);
}
const s = await b.newPage({ viewport: { width: 4 * 312, height: 700 } });
await s.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(4,300px);gap:12px;background:#777}figure{margin:0}img{width:300px;display:block}figcaption{font:11px sans-serif;background:#222;color:#fff;padding:2px 6px}</style>${cells.join('')}`);
await s.waitForTimeout(400);
await s.screenshot({ path: out, fullPage: true });
await b.close();
