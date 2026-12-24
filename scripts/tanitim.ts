// README'nin tanıtım görseli: gerçek ekranlar, derlenmiş siteden çekilir.
//   node scripts/tanitim.ts --site dist-site      docs/gorsel/tanitim.webp ve tanitim-koyu.webp yazar
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { paw, valueOf } from '../apps/kitap/src/sema.ts';
import { serve } from './lib/serve.ts';
import { basePath, root } from './lib/site.ts';

const { values } = parseArgs({ options: { site: { type: 'string', default: 'dist-site' } } });
const { chromium } = createRequire(`${root}/packages/react/package.json`)('playwright') as typeof import('playwright');
const [width, height] = [1600, 860];

const local = '/opt/pw-browsers/chromium';
const browser = await chromium.launch(existsSync(local) ? { executablePath: local, args: ['--no-sandbox'] } : {});
const served = await serve(resolve(root, values.site), 0, basePath);
/** Cihaz: `scale` ile küçültülen gerçek ekran. */
const device = (story: string, theme: string, [w, h]: [number, number], scale: number, place: string, radius: number) =>
  `<div class="cihaz" style="${place};width:${w * scale}px;height:${h * scale}px;border-radius:${radius}px"><iframe src="${served.url}/storybook/iframe.html?id=${story}&viewMode=story&globals=theme:${theme};motion:reduce;a11y.manual:!true" style="width:${w}px;height:${h}px;transform:scale(${scale})"></iframe></div>`;

mkdirSync(`${root}/docs/gorsel`, { recursive: true });
for (const theme of ['light', 'dark'] as const) {
  const tone = theme === 'light' ? 'passport' : 'night';
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await page.setContent(`<!doctype html><style>
    body{margin:0;position:relative;width:${width}px;height:${height}px;overflow:hidden;background:${valueOf(`tone.${tone}.surface`)}}
    svg{position:absolute;inset:0}
    .cihaz{position:absolute;overflow:hidden;outline:10px solid ${valueOf('ref.night-train.900')};background:${valueOf('surface.canvas', theme)}}
    iframe{border:0;transform-origin:0 0;display:block}
  </style>
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${paw(820, 120, 980, valueOf(`tone.${tone}.paw`), -16)}</svg>
  ${device('ekranlar-ogretmen-paneli--default', theme, [1280, 900], 0.72, 'left:64px;top:106px', 20)}
  ${device('ekranlar-pasaport--default', theme, [390, 800], 0.8, 'left:836px;top:64px', 36)}
  ${device('ekranlar-cevap--correct', theme, [390, 800], 0.8, 'left:1208px;top:140px', 36)}`);
  for (const frame of await page.locator('iframe').all()) await frame.contentFrame().locator('#storybook-root > *').first().waitFor({ timeout: 30_000 });
  // Cevap ekranı odağı butona taşır. Tanıtımda klavye halkası görünmez.
  for (const frame of page.frames()) await frame.addStyleTag({ content: '*{outline:none!important}.tg-focus{display:none!important}' }).catch(() => {});
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2500);
  const png = await page.screenshot({ animations: 'disabled' });
  const webp = await page.evaluate(async (data) => {
    const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${data}`)).blob());
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0);
    const bytes = new Uint8Array(await (await canvas.convertToBlob({ type: 'image/webp', quality: 0.8 })).arrayBuffer());
    let text = '';
    for (const byte of bytes) text += String.fromCharCode(byte);
    return btoa(text);
  }, png.toString('base64'));
  const file = `${root}/docs/gorsel/tanitim${theme === 'dark' ? '-koyu' : ''}.webp`;
  writeFileSync(file, Buffer.from(webp, 'base64'));
  console.log(`${file.slice(root.length + 1)}  ${Math.round((webp.length * 3) / 4 / 1024)} KB`);
  await page.close();
}
await browser.close();
served.close();
