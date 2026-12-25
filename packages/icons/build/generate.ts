// `@ds/icons` paketinin üretilen yarısı: ikonlar, arama bilgisi, eğriler ve SVG dosyaları. Her marka için ayrı çıktı.
//   pnpm icons:build            bütün markalar
//   pnpm icons:build <marka>    tek marka
import { parseArgs } from 'node:util';
import { brandIds, readBrand, type Brand } from '../../brand/build/read.ts';
import { header, outputOf, quote, writeFiles, type Files } from '../../brand/build/write.ts';
import { hexOf, type Color } from '../../tokens/build/css.ts';
import { loadTokens, type TokenTable } from '../../tokens/build/load.ts';
import type { IconPath } from '../src/types.ts';
import { brandOf, help, tryArgs } from './lib/entry.ts';
import { buildAll, exportNameOf, iconKit, pascal, readManifest, type BuiltIcon, type Manifest } from './lib/icons.ts';
import { liveSvg, staticSvg, type Look } from './lib/svg.ts';

const source = header('packages/icons/source/icons.json');

/** Dosyaya gömülen renk ve eğriler markanın token'larından okunur. */
export function lookOf(table: TokenTable): Look {
  const value = <T>(id: string): T => {
    const token = table.byId.get(id);
    if (!token) throw new Error(`İkon dosyaları "${id}" token'ını okur, listede yok.`);
    return token.values['light|child'] as T;
  };
  const color = (id: string) => hexOf(value<Color>(id)).toUpperCase();
  const curve = (id: string) => value<number[]>(`ref.easing.${id}`);
  return { color: color('icon.default'), reward: color('icon.reward'), easings: { lift: curve('lift'), press: curve('press'), settle: curve('settle'), flow: curve('flow') } };
}

const pathLine = (p: IconPath) =>
  `    { d: ${quote(p.d)}${p.evenOdd ? ', evenOdd: true' : ''}${p.part ? `, part: ${quote(p.part)}` : ''}${p.tone ? `, tone: ${quote(p.tone)}` : ''} },\n`;

function iconModule({ entry, data }: BuiltIcon): string {
  const twin = entry.sameAs;
  const paths = twin ? `  paths: ${exportNameOf(twin)}.paths,\n` : `  paths: [\n${data.paths.map(pathLine).join('')}  ],\n`;
  return (
    source +
    (twin ? `import { ${exportNameOf(twin)} } from './${pascal(twin)}.js';\n\n` : '') +
    `export const ${exportNameOf(entry.name)} = {\n  name: ${quote(entry.name)},\n  grid: ${data.grid},\n${paths}` +
    (data.motion ? `  motion: ${quote(data.motion)},\n` : '') +
    '};\n'
  );
}

const iconTypes = ({ entry }: BuiltIcon) => `${source}import type { IconData } from '@ds/icons';\n\nexport declare const ${exportNameOf(entry.name)}: IconData;\n`;

const list = (words: readonly string[]) => `[${words.map(quote).join(', ')}]`;

const metaModule = ({ categories }: Manifest, icons: readonly BuiltIcon[]): string =>
  `${source}// Arama, belge ve yapay zekâ içindir. İkon çizimlerini içermez; uygulama koduna girmesine gerek yoktur.
export const iconCategories = [
${categories.map((c) => `  { id: ${quote(c.id)}, label: { tr: ${quote(c.label.tr)}, en: ${quote(c.label.en)} } },\n`).join('')}];

export const iconMeta = [
${icons
  .map(
    ({ entry: e, source: from, solarId, tags }) =>
      `  { name: ${quote(e.name)}, exportName: ${quote(exportNameOf(e.name))}, source: ${quote(from)}, ` +
      (solarId ? `solarId: ${quote(solarId)}, ` : '') +
      `category: ${quote(e.category)}, tags: { tr: ${list(tags.tr)}, en: ${list(tags.en)} }, ` +
      (e.motion ? `motion: ${quote(e.motion)}, ` : '') +
      `childAllowed: ${e.childAllowed} },\n`,
  )
  .join('')}];
`;

const metaTypes = ({ categories }: Manifest): string => `${source}import type { IconMotionName } from '@ds/icons';

export type IconCategory =
${categories.map((c) => `  | ${quote(c.id)}`).join('\n')};

export interface IconMeta {
  name: string;
  /** Paketten alınan ad: \`import { ListenIcon } from '@ds/icons'\` */
  exportName: string;
  /** \`brand\`: markanın kendi çizimi. \`new\`: bu sistem için çizildi. */
  source: 'brand' | 'solar' | 'new';
  /** Solar'daki kimliği; \`new\` ikonda uyarlandığı çizim */
  solarId?: string;
  category: IconCategory;
  tags: { tr: readonly string[]; en: readonly string[] };
  motion?: IconMotionName;
  /** Çocuk ekranında kullanılabilir mi */
  childAllowed: boolean;
}

export declare const iconCategories: readonly { id: IconCategory; label: { tr: string; en: string } }[];
export declare const iconMeta: readonly IconMeta[];
`;

/** Üretilecek bütün dosyalar. */
export async function iconFiles(brand: Brand, table: TokenTable): Promise<Files> {
  const manifest = readManifest();
  const look = lookOf(table);
  const icons = await buildAll(manifest, iconKit(brand));
  const files: Files = new Map();
  for (const icon of icons) {
    files.set(`icons/${pascal(icon.entry.name)}.js`, iconModule(icon));
    files.set(`icons/${pascal(icon.entry.name)}.d.ts`, iconTypes(icon));
    files.set(`svg/${icon.entry.name}.svg`, staticSvg(icon.data, look));
    const live = liveSvg(icon.data, look);
    if (live) files.set(`svg/live/${icon.entry.name}.svg`, live);
  }
  const index = icons.map(({ entry }) => `export { ${exportNameOf(entry.name)} } from './icons/${pascal(entry.name)}.js';\n`).join('');
  files.set('index.js', source + index);
  files.set('index.d.ts', source + index);
  files.set('meta.js', metaModule(manifest, icons));
  files.set('meta.d.ts', metaTypes(manifest));
  files.set('easings.js', `${source}export const iconEasings = {\n${Object.entries(look.easings).map(([name, curve]) => `  ${name}: [${curve.join(', ')}],\n`).join('')}};\n`);
  files.set('easings.d.ts', `${source}export declare const iconEasings: unknown;\n`);
  return files;
}

/** Bütün markaların ikonlarını yazar. Değişen dosya sayısını döner. */
export async function write(brands: readonly string[] = brandIds()): Promise<number> {
  let changed = 0;
  for (const brand of brands) changed += writeFiles(outputOf(brand, 'icons'), await iconFiles(readBrand(brand), await loadTokens({ brand })));
  return changed;
}

if (import.meta.main) {
  help(import.meta.url);
  const { positionals } = tryArgs(() => parseArgs({ allowPositionals: true }));
  const asked = positionals.map((id) => brandOf(id).id);
  console.log(`${await write(asked.length ? asked : undefined)} dosya değişti.`);
}
