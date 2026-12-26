// Belgedeki "ekran okuyucu şunu söyler" cümlelerinin parçaları, bileşenin hikâyelerinde gerçekten geçiyor mu?
import { globSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const R = '/home/user/tofygo-design-system/', S = '/tmp/claude-0/s/845220281294/scratchpad/';
const roles = /^(?:(?:toggle |menu |radio |pop-?up |collapsed |expanded )?(?:button|link|heading|heading level \d|level \d|image|group|list|table|region|navigation|tab|tab list|dialog|alert dialog|alert|status|checkbox|switch|slider|adjustable|radio|radio group|menu|menu item|menu bar|edit text|text field|text area|search field|combo ?box|list ?box|option|progress bar|banner|article|tree|toolbar|timer|main|complementary|content info|separator|edit|field|secure text field|spin ?button|stepper|landmark)|pressed|not pressed|selected|not selected|checked|not checked|partially checked|mixed|dimmed|disabled|unavailable|busy|on|off|expanded|collapsed|required|optional|invalid|invalid entry|read only|current page|current step|current|has pop-?up|modal|live|opens in (?:a )?new (?:tab|window)|\d+ of \d+|\d+ (?:rows?|columns?|items?)|\d+ ?%|\d+ percent|blank|double tap to .*)$/i;
const port = 6295;
const server = spawn('node', [R + 'scripts/lib/serve.ts', S + 'site-yeni', String(port), '/TofyGo-design-system'], { stdio: 'ignore' });
try {
  const base = `http://127.0.0.1:${port}/TofyGo-design-system`;
  for (let i = 0; i < 60; i++) { try { if ((await fetch(`${base}/storybook/index.json`)).ok) break; } catch { } await new Promise((r) => setTimeout(r, 250)); }
  const index = Object.fromEntries(await Promise.all(['storybook', 'native'].map(async (k) => [k, Object.keys((await (await fetch(`${base}/${k}/index.json`)).json()).entries)])));
  const docs = await Promise.all(globSync('apps/docs/src/components/*/*.doc.ts', { cwd: R }).map(async (f) => { const m = await import(R + f); const doc = m.doc ?? m.default ?? Object.values(m)[0]; return { name: f.split('/').at(-2), says: doc.accessibility.says }; }));
  const kebab = (n) => n.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2').toLowerCase().replace(/^qr-code$/, 'qrcode');
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const queue = [...docs], lines = [];
  await Promise.all([0, 1, 2, 3].map(async () => {
    const page = await (await browser.newContext({ viewport: { width: 1000, height: 900 }, reducedMotion: 'reduce' })).newPage();
    for (let doc; (doc = queue.shift()); ) {
      let heard = '';
      const wanted = () => doc.says.flatMap((s) => s.split(/[,:.;!?“”"]+/).map((p) => p.trim()).filter((p) => p.length > 1 && !roles.test(p)).map((p) => [s, p])).filter(([, p]) => !heard.includes(p.toLowerCase().replace(/\s+/g, ' ')));
      for (const kind of ['storybook', 'native']) for (const id of index[kind].filter((id) => id.startsWith(kebab(doc.name) + '--') && !id.endsWith('--belge'))) {
        if (!wanted().length) break;
        try {
          await page.goto(`${base}/${kind}/iframe.html?id=${id}&viewMode=story`, { waitUntil: 'load' });
          await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 8000 });
          await page.waitForTimeout(250);
          heard += ' ' + (await page.evaluate(() => [document.body.textContent, ...[...document.querySelectorAll('*')].flatMap((e) => [...e.attributes].filter((a) => /^aria-(label|valuetext|description|roledescription|placeholder)$|^(alt|placeholder|title|value)$/.test(a.name)).map((a) => a.value)), ...[...document.querySelectorAll('input,textarea')].map((e) => e.value)].join(' | '))).toLowerCase().replace(/\s+/g, ' ');
        } catch { }
      }
      const missing = wanted();
      if (missing.length) lines.push(`${doc.name}: ${missing.map(([s, p]) => `«${p}» (${s})`).join(' · ')}`);
    }
  }));
  await browser.close();
  writeFileSync(S + 'soyler.txt', lines.sort().join('\n') + '\n');
  console.log(docs.length, 'sayfa,', lines.length, 'sayfada bulunamayan parça');
} finally { server.kill(); }
