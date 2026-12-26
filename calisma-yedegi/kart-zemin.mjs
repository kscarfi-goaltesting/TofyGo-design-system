import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const site = process.env.SITE.replace(/\/$/, '');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await (await b.newContext({ viewport: { width: 1500, height: 760 }, colorScheme: 'dark', reducedMotion: 'reduce' })).newPage();
await p.goto(`${site}/storybook/iframe.html?id=surface--overview&viewMode=story&globals=theme:dark`, { waitUntil: 'load' });
await p.waitForSelector('.ds-surface__emblem');
await p.evaluate(() => {
  const root = document.querySelector('#storybook-root .ds-root') ?? document.querySelector('#storybook-root');
  const glyph = document.querySelector('.ds-surface__emblem[data-corner="bottom-right"] svg, .ds-surface__emblem svg').outerHTML;
  const make = (tone, extra) => `<div class="ds-surface" data-tone="${tone}" data-padding="lg" data-rounded style="inline-size:220px;block-size:320px;${extra[1]}"><div class="ds-surface__emblem" data-corner="bottom-right">${glyph}</div><div class="ds-surface__content ds-scope" style="${extra[0]}"><p style="color:var(--ds-text-default);margin:0 0 12px">${tone}</p><div class="ds-card" data-size="md" style="inline-size:100%"><p style="color:var(--ds-text-default);margin:0">Your week</p><p style="color:var(--ds-text-soft);margin:8px 0">Three days</p><div style="block-size:40px;border-radius:12px;background:var(--ds-fill-neutral-default)"></div></div><div class="ds-card" data-size="md" style="inline-size:100%;margin-top:16px"><p style="color:var(--ds-text-default);margin:0">Second card</p></div></div></div>`;
  const ways = [['', ''], ['--ds-card-fill:var(--ds-surface-raised)', ''], ['--ds-card-fill:var(--ds-surface-raised)', '--_emblem:var(--ds-surface-canvas)'], ['--ds-card-fill:var(--ds-surface-lifted)', '']];
  root.innerHTML = `<div style="display:grid;gap:16px;padding:16px">${ways.slice(0, 4).map((way) => `<div style="display:flex;gap:16px">${['record', 'calm', 'notice'].map((tone) => make(tone, way)).join('')}</div>`).join('')}</div>`;
});
await p.waitForTimeout(400);
await p.screenshot({ path: process.argv[2], fullPage: true });
await b.close();
