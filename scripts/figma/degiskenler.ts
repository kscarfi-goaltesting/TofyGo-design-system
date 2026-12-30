// Token'ların Figma yükü. Kaynak `packages/tokens/dist/figma.json`; önce `pnpm --filter @ds/tokens build`.
//   node scripts/figma/degiskenler.ts
import { readFileSync } from 'node:fs';
import { defaultBrand, readBrand } from '../../packages/brand/build/read.ts';
import type { FigmaFile } from '../../packages/tokens/build/meta.ts';
import { root, writePayload } from './yuk.ts';

const { prefix } = readBrand(defaultBrand).json;
const source = JSON.parse(readFileSync(new URL('packages/tokens/dist/figma.json', root), 'utf8')) as FigmaFile;
// Geliştirici yayımlanan paketi kullanır: oradaki önek markanındır.
for (const { variables } of source.collections) for (const variable of variables) variable.code.WEB = variable.code.WEB.replace('var(--ds-', `var(--${prefix}-`);
// Bağlantının altı hep çizilidir. Figma çizgiyi yalnızca stilden alınca korur, kalınlığı da değişkene bağlamaz: değer token'dan okunur.
const all = new Map(source.collections.flatMap((c) => c.variables).map((v) => [v.name, v]));
const pixels = (name: string): number => {
  const [value] = Object.values(all.get(name)!.values);
  return value && typeof value === 'object' ? pixels((value as { alias: string }).alias) : Number(value);
};
const links = [['inline', 'body'], ['standalone', 'label']].flatMap(([kind, base]) =>
  ['default', 'hover'].map((at) => ({
    ...source.textStyles.find(({ name }) => name === base)!,
    name: `link/${kind}${at === 'hover' ? '-hover' : ''}`,
    description: `${base} stilinin altı çizili hâli: bağlantı. Kodda link.underline.${at} ve link.underline.offset.`,
    underline: [pixels(`link/underline/${at}`), pixels('link/underline/offset')],
  })),
);
const textStyles = [...source.textStyles, ...links];
const { files, bytes } = writePayload('degiskenler', ['degiskenler'], { collections: source.collections, textStyles });
console.log(`${source.collections.reduce((sum, c) => sum + c.variables.length, 0)} değişken, ${textStyles.length} yazı stili, ${Math.round(bytes / 1024)} KB\n${files.join('\n')}`);
