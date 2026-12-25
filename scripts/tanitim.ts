// README'nin iki görseli: tanıtım ve aynı ekran bütün markalarda. Gerçek ekranlardır, derlenmiş siteden çekilir.
//   node scripts/tanitim.ts --site dist-site      docs/gorsel/{tanitim,markalar}{,-koyu}.webp yazar
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium, chromiumOptions, webp } from './lib/browser.ts';
import { brandsPage } from '../apps/kitap/src/markalar.ts';
import { emblem, valueOf } from '../apps/kitap/src/sema.ts';
import { serve } from './lib/serve.ts';
import { basePath, root } from './lib/site.ts';

const { values } = parseArgs({ options: { site: { type: 'string', default: 'dist-site' } } });
const [width, height] = [1600, 860];

const browser = await chromium.launch(chromiumOptions);
const served = await serve(resolve(root, values.site), 0, basePath);
/** Cihaz: `scale` ile küçültülen gerçek ekran. */
const device = (story: string, theme: string, [w, h]: [number, number], scale: number, place: string, radius: number) =>
  `<div class="cihaz" style="${place};width:${w * scale}px;height:${h * scale}px;border-radius:${radius}px"><iframe src="${served.url}/storybook/iframe.html?id=${story}&viewMode=story&globals=theme:${theme};motion:reduce;a11y.manual:!true" style="width:${w}px;height:${h}px;transform:scale(${scale})"></iframe></div>`;

mkdirSync(`${root}/docs/gorsel`, { recursive: true });
for (const theme of ['light', 'dark'] as const) {
  const tone = theme === 'light' ? 'brand' : 'finale';
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await page.setContent(`<!doctype html><style>
    body{margin:0;position:relative;width:${width}px;height:${height}px;overflow:hidden;background:${valueOf(`tone.${tone}.surface`)}}
    svg{position:absolute;inset:0}
    .cihaz{position:absolute;overflow:hidden;outline:10px solid ${valueOf('ref.ink.900')};background:${valueOf('surface.canvas', theme)}}
    iframe{border:0;transform-origin:0 0;display:block}
  </style>
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${emblem(820, 120, 980, valueOf(`tone.${tone}.emblem`), -16)}</svg>
  ${device('ekranlar-ogretmen-paneli--default', theme, [1280, 900], 0.72, 'left:64px;top:106px', 20)}
  ${device('ekranlar-pasaport--default', theme, [390, 800], 0.8, 'left:836px;top:64px', 36)}
  ${device('ekranlar-cevap--correct', theme, [390, 800], 0.8, 'left:1208px;top:140px', 36)}`);
  for (const frame of await page.locator('iframe').all()) await frame.contentFrame().locator('#storybook-root > *').first().waitFor({ timeout: 30_000 });
  // Cevap ekranı odağı butona taşır. Tanıtımda klavye halkası görünmez.
  for (const frame of page.frames()) await frame.addStyleTag({ content: '*{outline:none!important}.ds-focus{display:none!important}' }).catch(() => {});
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2500);
  const write = async (name: string) => {
    const bytes = await webp(page, await page.screenshot({ animations: 'disabled' }));
    const file = `docs/gorsel/${name}${theme === 'dark' ? '-koyu' : ''}.webp`;
    writeFileSync(`${root}/${file}`, bytes);
    console.log(`${file}  ${Math.round(bytes.length / 1024)} KB`);
  };
  await write('tanitim');
  await brandsPage(page, served.url, 'ekranlar-cevap--correct', theme, { width, height: 820, scale: 0.92 });
  await write('markalar');
  await page.close();
}
await browser.close();
served.close();
