// Hikâyenin açık/koyu ve 390/1280 px görüntülerini tek PNG'de toplar. Storybook açık olmalı.
//   node scripts/shot.ts button--overview card--overview --out /tmp/x
//   --native      native Storybook (6007)      --one         yalnızca açık tema, 390 px
//   --audience adult  --contrast high  --motion reduce  --locale tr  --zoom 2 (yazı %200)
//   --hover SEÇİCİ  --press SEÇİCİ  --focus SEÇİCİ  --wait 400 (ms)
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';

const { chromium } = createRequire(new URL('../packages/react/package.json', import.meta.url))('playwright');
const { values: o, positionals: stories } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: 'string', default: '/tmp/shots' },
    native: { type: 'boolean' },
    one: { type: 'boolean' },
    audience: { type: 'string' },
    contrast: { type: 'string' },
    motion: { type: 'string', default: 'auto' },
    locale: { type: 'string' },
    zoom: { type: 'string', default: '1' },
    hover: { type: 'string' },
    press: { type: 'string' },
    focus: { type: 'string' },
    wait: { type: 'string', default: '700' },
    widths: { type: 'string', default: '390,1280' },
    base: { type: 'string' },
  },
});
const base = o.base ?? `http://127.0.0.1:${o.native ? 6007 : 6006}`;
const themes = o.one ? ['light'] : ['light', 'dark'];
const widths = (o.one ? '390' : o.widths!).split(',').map(Number);
mkdirSync(o.out!, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM ?? '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
let failed = false;
for (const story of stories) {
  const cells: { title: string; png: string; width: number }[] = [];
  for (const width of widths) {
    for (const theme of themes) {
      const page = await browser.newPage({ viewport: { width, height: 700 }, deviceScaleFactor: 1 });
      const problems: string[] = [];
      page.on('pageerror', (error: Error) => problems.push(error.message));
      page.on('console', (message: { type(): string; text(): string }) => message.type() === 'error' && !message.text().includes('404') && problems.push(message.text()));
      const globals = Object.entries({ theme, audience: o.audience, contrast: o.contrast, motion: o.motion, locale: o.locale })
        .filter(([, value]) => value)
        .map(([key, value]) => `${key}:${value}`)
        .join(';');
      await page.goto(`${base}/iframe.html?id=${encodeURIComponent(story)}&viewMode=story&globals=${globals}`, { waitUntil: 'load' });
      // Önizleme dosyası yüklenemezse beklemenin anlamı yok; hata hemen yazılır.
      await Promise.race([
        page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount || document.querySelector('.sb-show-errordisplay'), null, { timeout: 45_000 }),
        page.waitForEvent('console', { predicate: (message: { text(): string }) => message.text().includes('Failed to load the Storybook preview file'), timeout: 45_000 }).then(() => {
          throw new Error('Önizleme yüklenmedi: Storybook çıktısındaki "Failed to resolve import" satırına bak, sonra sunucuyu yeniden başlat.');
        }),
      ]);
      await page.evaluate(() => document.fonts.ready);
      if (o.zoom !== '1') await page.evaluate((zoom: string) => { document.documentElement.style.fontSize = `${100 * Number(zoom)}%`; }, o.zoom);
      if (o.focus) await page.focus(o.focus);
      if (o.hover) await page.hover(o.hover);
      if (o.press) { await page.hover(o.press); await page.mouse.down(); }
      await page.waitForTimeout(Number(o.wait));
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      const error = await page.evaluate(() => (document.body.classList.contains('sb-show-errordisplay') ? document.querySelector('#error-message')?.textContent : ''));
      if (error) problems.push(error);
      if (overflow > 0) problems.push(`yana taşma: ${overflow} px`);
      if (problems.length) {
        failed = true;
        console.log(`! ${story} ${theme} ${width}: ${[...new Set(problems)].slice(0, 4).join(' | ').slice(0, 900)}`);
      }
      const png = await page.screenshot({ fullPage: true });
      cells.push({ title: `${theme} ${width}`, png: png.toString('base64'), width });
      await page.close();
    }
  }
  const page = await browser.newPage({ viewport: { width: Math.min(1700, cells.reduce((sum, cell) => sum + cell.width / (cell.width > 600 ? 2 : 1) + 16, 16)), height: 400 } });
  await page.setContent(`<body style="margin:8px;display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;background:#888;font:12px sans-serif">${cells
    .map((cell) => `<div><div style="color:#fff">${cell.title}</div><img style="display:block;width:${cell.width > 600 ? cell.width / 2 : cell.width}px" src="data:image/png;base64,${cell.png}"></div>`)
    .join('')}</body>`);
  const file = join(o.out!, `${story}${o.native ? '-native' : ''}.png`);
  writeFileSync(file, await page.screenshot({ fullPage: true }));
  await page.close();
  console.log(file);
}
await browser.close();
process.exitCode = failed ? 1 : 0;
