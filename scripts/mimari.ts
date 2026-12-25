// README'nin mimari çizimi: sekiz katman, altta marka. Renk, köşe ve yazı brands/ klasöründen okunur.
//   node scripts/mimari.ts      docs/gorsel/mimari.webp ve mimari-koyu.webp yazar
import { readFileSync, writeFileSync } from 'node:fs';
import { brandIds, readBrand } from '../packages/brand/build/read.ts';
import { valueOf } from '../apps/kitap/src/sema.ts';
import { chromium, chromiumOptions, webp } from './lib/browser.ts';
import { defaultBrand, root } from './lib/site.ts';

type Leaf = { $value: { hex: string } };
const raw = (id: string, file: string) => (JSON.parse(readFileSync(readBrand(id).path(`tokens/${file}.json`), 'utf8')) as { ref: Record<string, Record<string, unknown>> }).ref;
/** Markanın kendi butonu: rengi, köşesi ve yazısı klasöründen. */
const brands = [defaultBrand.id, ...brandIds().filter((id) => id !== defaultBrand.id)].map((id) => {
  const { json, fonts, path } = readBrand(id);
  const colors = raw(id, 'color') as Record<string, Record<string, Leaf>>;
  const hex = (family: string, step: string) => colors[family]![step]!.$value.hex;
  const [family] = (raw(id, 'type')['font-family']!['text'] as { $value: string[] }).$value;
  const face = fonts.faces.find((each) => each.family === family && each.weight === 700)!;
  const radius = json.shape === 'pill' ? 99 : (raw(id, 'shape')['radius']!['6'] as { $value: { value: number } }).$value.value;
  return { id, name: json.name, fill: hex('brand', '500'), page: hex('page', '100'), ink: hex('ink', '700'), radius, font: `@font-face{font-family:"${id}";font-weight:700;src:url(data:font/woff2;base64,${readFileSync(path('fonts', `${face.file}.woff2`)).toString('base64')})}` };
});
const home = readBrand(defaultBrand.id);
const own = home.fonts.faces.map((face) => `@font-face{font-family:"${face.family}";font-weight:${face.weight};src:url(data:font/woff2;base64,${readFileSync(home.path('fonts', `${face.file}.woff2`)).toString('base64')})}`).join('');
const [text, title] = (['text', 'title'] as const).map((role) => (raw(defaultBrand.id, 'type')['font-family']![role] as { $value: string[] }).$value[0]!);

const groups: [name: string, note: string, rows: [layer: string, sample: string][]][] = [
  ['Ürün', 'markayı bilir', [['Ekran', 'soru, rapor'], ['Ürün bileşeni', 'Stamp, PassportPage']]],
  ['Bileşen', 'markasız', [['Birleşik bileşen', 'Dialog, Table'], ['Temel bileşen', 'Button, Badge'], ['Temel parça', 'basış, alan']]],
  ['Token', 'markasız', [['Bileşen token’ı', 'button.primary.fill'], ['Anlamsal token', 'fill.primary.default']]],
];

const browser = await chromium.launch(chromiumOptions);
for (const theme of ['light', 'dark'] as const) {
  const color = (id: string) => valueOf(id, theme);
  const arrow = `<svg viewBox="0 0 24 24" width="30" height="30"><path d="M12 4v15M5 12.5l7 7 7-7" fill="none" stroke="${color('icon.default')}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const page = await browser.newPage({ viewport: { width: 520, height: 900 }, deviceScaleFactor: 2 });
  await page.setContent(`<!doctype html><style>${own}${brands.map(({ font }) => font).join('')}
    body{margin:0;font:400 22px/1.3 "${text}";color:${color('text.default')}}
    main{display:flex;flex-direction:column;align-items:center;gap:8px}
    section{box-sizing:border-box;width:100%;padding:20px;border-radius:28px;background:${color(theme === 'light' ? 'surface.sunken' : 'surface.default')};display:grid;gap:8px}
    h2{margin:0 4px 4px;display:flex;justify-content:space-between;align-items:baseline;font:700 28px/1.2 "${title}"}
    h2 span{font:400 22px/1.3 "${text}"}
    p{margin:0;padding:14px 18px;border-radius:16px;background:${color('surface.raised')};display:flex;justify-content:space-between;gap:12px}
    b{white-space:nowrap}
    .urun{background:${color('fill.primary.default')};color:${color('text.on-primary')}} .urun p{background:${color('fill.primary.pressed')}}
    .marka{background:${valueOf('tone.notice.surface')};color:${valueOf('text.default')}}
    ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(${brands.length},1fr);gap:8px}
    li{padding:18px 8px 14px;border-radius:16px;display:grid;justify-items:center;gap:10px}
    i{font:700 22px/1 var(--yazi);padding:15px 0;width:122px;text-align:center;color:#ffffff}
  </style><main>
    ${groups.map(([name, note, rows], index) => `<section${index === 0 ? ' class="urun"' : ''}><h2>${name}<span>${note}</span></h2>${rows.map(([layer, sample]) => `<p><b>${layer}</b>${sample}</p>`).join('')}</section>${arrow}`).join('')}
    <section class="marka"><h2>Marka<span>tek klasör</span></h2><ul>${brands.map(({ id, name, fill, page: ground, ink, radius }) => `<li style="background:${ground};color:${ink}"><i style="--yazi:'${id}';background:${fill};border-radius:${radius}px">Start</i>${name}</li>`).join('')}</ul></section>
  </main>`);
  await page.evaluate(() => document.fonts.ready);
  const file = `docs/gorsel/mimari${theme === 'dark' ? '-koyu' : ''}.webp`;
  const bytes = await webp(page, await page.locator('main').screenshot({ omitBackground: true }));
  writeFileSync(`${root}/${file}`, bytes);
  console.log(`${file}  ${Math.round(bytes.length / 1024)} KB`);
  await page.close();
}
await browser.close();
