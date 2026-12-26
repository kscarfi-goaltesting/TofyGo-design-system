// node sayfa-basi.mjs çıktı.png <genişlik> <light|dark> <yükseklik> sayfa…: temel sayfaların başı yan yana
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { execFileSync } from 'node:child_process';
const [out, w, theme, h, ...ids] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const files = [];
await Promise.all(ids.map(async (id, i) => {
  const p = await b.newPage({ viewport: { width: +w, height: +h } });
  await p.goto(`http://127.0.0.1:6024/TofyGo-design-system/storybook/iframe.html?id=${id}&viewMode=docs&globals=theme:${theme}`);
  await p.waitForSelector('.doc-h2', { state: 'attached', timeout: 40000 }); await p.waitForTimeout(1500);
  const f = `/tmp/claude-0/s/845220281294/scratchpad/sb-${id}-${w}-${theme}.png`; files[i] = f;
  await p.screenshot({ path: f }); await p.close();
}));
await b.close();
execFileSync('node', ['/tmp/claude-0/s/845220281294/scratchpad/yanyana.mjs', out, String(Math.round(+h * 0.6)), ...files]);
