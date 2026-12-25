// Bütün ikonları tek sayfada basar: sheets/ikonlar-acik.png ve sheets/ikonlar-koyu.png
// pnpm icons:sheet                                    varsayılan markanın bütün ikonları
// pnpm icons:sheet --marka <ad>                       başka bir markanınkiler
// pnpm icons:sheet --kaynak new --boy 64              yalnızca bir kaynak (new, solar, brand), başka boyda
// pnpm icons:sheet --cikti dosya.png                  tek dosya, açık tema
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { defaultBrand } from '../../brand/build/read.ts';
import { loadTokens } from '../../tokens/build/load.ts';
import { lookOf } from './generate.ts';
import { launch, pageColors } from './lib/browser.ts';
import { brandOf, help, tryArgs } from './lib/entry.ts';
import { buildAll, iconKit, readManifest, root } from './lib/icons.ts';
import { staticSvg } from './lib/svg.ts';

help(import.meta.url);
const { values } = tryArgs(() =>
  parseArgs({
    options: { marka: { type: 'string', default: defaultBrand }, kaynak: { type: 'string' }, boy: { type: 'string', default: '40' }, cikti: { type: 'string' } },
  }),
);
const size = Number(values.boy);
const manifest = readManifest();
const brand = brandOf(values.marka);
const tokens = await loadTokens({ brand: brand.id });
const look = lookOf(tokens);
const icons = (await buildAll(manifest, iconKit(brand))).filter((i) => !values.kaynak || i.source === values.kaynak);
const mark = { brand: brand.json.name, solar: 'Solar', new: 'Yeni' } as const;

const page = ({ ground, text, soft }: ReturnType<typeof pageColors>) => `<!doctype html><meta charset="utf-8"><style>
  body{margin:0;padding:32px;width:1536px;background:${ground};color:${text};font:15px/1.4 system-ui,sans-serif}
  h1{font-size:28px;margin:0 0 4px} h2{font-size:18px;margin:28px 0 12px} p{margin:0;color:${soft}}
  .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:18px 8px}
  .c{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;font-size:12px;line-height:1.25;overflow-wrap:anywhere}
  .r{display:flex;align-items:flex-end;gap:8px} .c small{color:${soft};font-size:11px}
  .b svg{width:${size}px;height:${size}px;display:block} .s svg{width:24px;height:24px;display:block}
</style><h1>${brand.json.name} ikonları</h1><p>${icons.length} ikon. Solda ${size} px, sağda 24 px.</p>
${manifest.categories
  .map((c) => {
    const list = icons.filter((i) => i.entry.category === c.id);
    return list.length
      ? `<h2>${c.label.tr} (${list.length})</h2><div class="g">${list
          .map(({ entry, data, source }) => {
            const svg = staticSvg(data, look);
            return `<div class="c"><div class="r"><span class="b">${svg}</span><span class="s">${svg}</span></div>${entry.name}<small>${mark[source]}</small></div>`;
          })
          .join('')}</div>`
      : '';
  })
  .join('')}`;

const dir = new URL('sheets/', root);
mkdirSync(dir, { recursive: true });
const browser = await launch();
const tab = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: values.cikti ? 1 : 2 });
for (const [name, theme] of [
  ['acik', 'light'],
  ['koyu', 'dark'],
] as const) {
  if (values.cikti && name === 'koyu') break;
  await tab.setContent(page(pageColors(tokens, theme)));
  const path = values.cikti ?? fileURLToPath(new URL(`ikonlar-${name}.png`, dir));
  await tab.screenshot({ path, fullPage: true });
  console.log(path);
}
await browser.close();
