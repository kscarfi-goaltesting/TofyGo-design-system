// Kısaltılmış adlarla çizilen her genel bakış, kısaltılmamışıyla piksel piksel aynı mı?
import { globSync, readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const R = '/home/user/tofygo-design-system/';
const S = '/tmp/claude-0/s/845220281294/scratchpad/';
const port = 6299;
const server = spawn('node', [R + 'scripts/lib/serve.ts', S + 'site-yeni', String(port), '/TofyGo-design-system'], { stdio: 'ignore' });
const base = `http://127.0.0.1:${port}/TofyGo-design-system/storybook`;
const names = new Set(globSync(['packages/*/src/**/*.{ts,tsx}', 'apps/docs/src/**/*.{ts,tsx}', 'apps/docs/.storybook/*.{ts,tsx}'], { cwd: R }).flatMap((f) => readFileSync(R + f, 'utf8').match(/--_(?:[a-z0-9-]|\$\{[^}]*\})+/g) ?? []).filter((n) => n !== '--_${string}'));
const kept = new RegExp(`^(?:${[...names].map((n) => n.replaceAll(/\$\{[^}]*\}/g, '[a-z0-9-]+')).join('|')})$`);
const map = new Map();
const shorten = (css) => css.replace(/--_[a-z0-9-]+/g, (n) => (kept.test(n) ? n : (map.get(n) ?? (map.set(n, `--_zz${map.size.toString(36)}`), map.get(n)))));
try {
  let index;
  for (let i = 0; i < 40 && !index; i++) { try { index = await (await fetch(`${base}/index.json`)).json(); } catch { await new Promise((r) => setTimeout(r, 250)); } }
  const ids = Object.keys(index.entries).filter((id) => id.endsWith('--overview') || /^ekranlar-.*--default$/.test(id));
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const bad = [], moving = [];
  let done = 0;
  const queue = [...ids];
  const open = async (short) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    if (short) await context.route(/\.css(\?|$)/, async (route) => { const r = await route.fetch(); await route.fulfill({ response: r, body: shorten(await r.text()) }); });
    return context.newPage();
  };
  const shoot = async (page, id, left = 3) => {
    try { return await take(page, id); } catch (error) { if (!left) throw error; await page.waitForTimeout(1500); return shoot(page, id, left - 1); }
  };
  const take = async (page, id) => {
    await page.goto(`${base}/iframe.html?id=${id}&viewMode=story`, { waitUntil: 'load' });
    await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 20000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    return page.screenshot({ fullPage: true, animations: 'disabled' });
  };
  await Promise.all([0, 1].map(async () => {
    const a = await open(false), b = await open(true);
    for (let id; (id = queue.pop()); ) {
      const [x, y] = await Promise.all([shoot(a, id), shoot(b, id)]);
      done++;
      if (!x.equals(y)) { const again = await shoot(a, id); (again.equals(x) ? bad : moving).push(id); }
    }
  }));
  await browser.close();
  console.log(`${done} görünüm, kısaltılan ad ${map.size}; ayrılan ${bad.length}: ${bad.join(' ')}; kendisi de değişen ${moving.length}: ${moving.join(' ')}`);
} finally { server.kill(); }
