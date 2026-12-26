// Referans (eski) ile yeni derlemedeki hikâyeyi yan yana koyar.
//   SITE=<yeni site> node eski-yeni.mjs çıktı.png "platform-hikâye-tema-en" …
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readFileSync } from 'node:fs';
const S = '/tmp/claude-0/s/845220281294/scratchpad';
const [out, ...names] = process.argv.slice(2);
const site = process.env.SITE.replace(/\/$/, '');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const cells = [];
for (const name of names) {
  const [, platform, id, theme, width] = /^(web|native)-(.+)-(light|dark)-(\d+)$/.exec(name);
  const p = await (await b.newContext({ viewport: { width: +width, height: 844 }, colorScheme: theme, reducedMotion: 'reduce' })).newPage();
  await p.goto(`${site}/${platform === 'web' ? 'storybook' : 'native'}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`, { waitUntil: 'load', timeout: 60000 });
  await p.waitForSelector('#storybook-root > *', { state: 'attached', timeout: 60000 });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1200);
  const now = await p.screenshot({ fullPage: true });
  await p.close();
  const src = (buffer) => `data:image/png;base64,${buffer.toString('base64')}`;
  cells.push(`<figure><figcaption>${name}: eski | yeni</figcaption><img src="${src(readFileSync(`${process.env.REF ?? `${S}/ref-c2`}/${name}.png`))}"><img src="${src(now)}"></figure>`);
}
const sheet = await b.newPage({ viewport: { width: 2000, height: 1000 } });
await sheet.setContent(`<style>body{margin:8px;background:#777;font:14px sans-serif;color:#fff;display:flex;flex-wrap:wrap;gap:16px}figure{margin:0}img{max-height:${process.env.H ?? 760}px;max-width:960px;vertical-align:top;margin-right:6px}</style>${cells.join('')}`);
await sheet.waitForTimeout(500);
await sheet.screenshot({ path: out, fullPage: true });
await b.close();
