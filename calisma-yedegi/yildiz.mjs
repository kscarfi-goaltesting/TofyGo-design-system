import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const c = await b.newContext({ viewport: { width: 420, height: 150 }, deviceScaleFactor: 2 });
const p = await c.newPage(); const shots = [];
for (const theme of ['light', 'dark']) for (const sight of ['none', 'gray']) for (const v of [1, 2, 4]) { await p.goto(`http://127.0.0.1:6022/storybook/iframe.html?id=task-stars--default&viewMode=story&globals=theme:${theme};sight:${sight}&args=value:${v}`); await p.waitForTimeout(900); shots.push((await p.screenshot()).toString('base64')); }
const q = await b.newPage({ viewport: { width: 1290, height: 640 } });
await q.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(3,420px);gap:10px;background:#888">${shots.map((s) => `<img width=420 src="data:image/png;base64,${s}">`).join('')}</body>`);
await q.screenshot({ path: process.argv[2] }); await b.close();
