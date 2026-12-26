// Seçili ögeye basılı tutulan an: web ve native, açık ve koyu.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const S = '/tmp/claude-0/s/845220281294/scratchpad';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const shots = [];
for (const [side, port] of [['web', 6006], ['native', 6007]])
  for (const theme of ['light', 'dark']) {
    const p = await b.newPage({ viewport: { width: 390, height: 640 } });
    for (const story of ['chip--overview', 'list-item--overview', 'card--overview']) {
      await p.goto(`http://127.0.0.1:${port}/iframe.html?id=${story}&viewMode=story&globals=theme:${theme}`, { timeout: 90000 });
      await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 60000 });
      await p.waitForTimeout(900);
      const sel = p.locator('#storybook-root [aria-pressed=true], #storybook-root [aria-selected=true], #storybook-root [aria-checked=true], #storybook-root [data-selected]').first();
      if (!(await sel.count())) { console.log(side, theme, story, 'seçili öge yok'); continue; }
      await sel.scrollIntoViewIfNeeded();
      const box = await sel.boundingBox();
      const clip = { x: Math.max(0, box.x - 8), y: Math.max(0, box.y - 8), width: Math.min(374, box.width + 16), height: Math.min(200, box.height + 16) };
      const rest = (await p.screenshot({ clip })).toString('base64');
      await p.mouse.move(box.x + 24, box.y + box.height / 2);
      await p.mouse.down();
      await p.waitForTimeout(260);
      const press = (await p.screenshot({ clip })).toString('base64');
      await p.mouse.up();
      shots.push([`${side} ${theme} ${story}`, rest, press]);
    }
    await p.close();
  }
const s = await b.newPage({ viewport: { width: 1600, height: 900 } });
await s.setContent(`<body style="margin:8px;background:#777;font:12px sans-serif;color:#fff;display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${shots.map(([t, a, c]) => `<div>${t}<br><img src="data:image/png;base64,${a}" style="max-width:190px"> <img src="data:image/png;base64,${c}" style="max-width:190px"></div>`).join('')}`);
await s.waitForTimeout(300);
await s.screenshot({ path: `${S}/basili.png`, fullPage: true });
await b.close();
