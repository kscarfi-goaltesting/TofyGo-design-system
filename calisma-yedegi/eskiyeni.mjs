// node eskiyeni.mjs çıktı.png <web|native> <light|dark> <gen> <sütun> <ölçek> hikâye… : ilk sürüm | bugün, yan yana. Kendi sunucusunu açıp kapatır.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const R = '/home/user/tofygo-design-system/', S = '/tmp/claude-0/s/845220281294/scratchpad/';
const [out, platform, theme, width, cols, scale, ...ids] = process.argv.slice(2);
const port = 6297;
const server = spawn('node', [R + 'scripts/lib/serve.ts', S + 'site-yeni', String(port), '/TofyGo-design-system'], { stdio: 'ignore' });
const base = `http://127.0.0.1:${port}/TofyGo-design-system/${platform === 'web' ? 'storybook' : 'native'}`;
mkdirSync(S + 'yeni-yerel', { recursive: true });
try {
  for (let i = 0; i < 60; i++) { try { if ((await fetch(`${base}/index.json`)).ok) break; } catch { } await new Promise((r) => setTimeout(r, 250)); }
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const queue = ids.map((id) => (id.includes('--') ? id : `${id}--overview`));
  const all = [...queue];
  const file = (dir, id) => `${S}${dir}/${platform}-${id}-${theme}-${width}.png`;
  await Promise.all([0, 1, 2].map(async () => {
    const context = await browser.newContext({ viewport: { width: +width, height: 844 }, reducedMotion: 'reduce', colorScheme: theme });
    const page = await context.newPage();
    for (let id; (id = queue.shift()); ) {
      for (let n = 0; n < 3; n++) try {
        await page.goto(`${base}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`, { waitUntil: 'load' });
        await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 15000 });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(700);
        await page.screenshot({ path: file('yeni-yerel', id), fullPage: true, animations: 'disabled' });
        break;
      } catch (e) { if (n === 2) console.log('çekilemedi', id, e.message.slice(0, 80)); }
    }
  }));
  const w = Math.round(+width * +scale);
  const img = (dir, id) => { const f = file(dir, id); return existsSync(f) ? `<img style="width:${w}px;max-height:${process.env.BOY ?? 700}px;object-fit:cover;object-position:top" src="data:image/png;base64,${readFileSync(f).toString('base64')}">` : `<div style="width:${w}px">yok</div>`; };
  const page = await browser.newPage({ viewport: { width: +cols * (2 * w + 24) + 12, height: 800 } });
  await page.setContent(`<body style="margin:6px;background:#777;color:#fff;font:12px sans-serif;display:grid;grid-template-columns:repeat(${cols},max-content);gap:12px;align-items:start">${all.map((id) => `<div><b>${id.replace('--overview', '')}</b><div style="display:flex;gap:3px;align-items:start">${img('ref-yerel', id)}${img('yeni-yerel', id)}</div></div>`).join('')}`);
  await page.waitForTimeout(300);
  await page.screenshot({ path: out, fullPage: true });
  await browser.close();
} finally { server.kill(); }
