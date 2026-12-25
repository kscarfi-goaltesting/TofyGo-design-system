// Derleyicide marka seçimi. Bileşen kodu değişmez: paketlerin üretilen yarısı, seçilen markanın kendi çıktısından okunur.
//   BRAND=acme pnpm storybook
import { existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { brandIds, defaultBrand, readBrand, root } from './read.ts';
import { outputOf, type Pkg } from './write.ts';

export { defaultBrand } from './read.ts';

/** `BRAND` ortam değişkeni; verilmemişse varsayılan marka. */
export function chosenBrand(): string {
  const id = process.env['BRAND'] || defaultBrand;
  if (!brandIds().includes(id)) throw new Error(`"${id}" diye bir marka yok. Olanlar: ${brandIds().join(', ')}`);
  if (!existsSync(outputOf(id, 'tokens'))) throw new Error(`${id} henüz derlenmemiş. Önce: pnpm marka ${id}`);
  return id;
}

/** Araç çubuğundaki ve karşılaştırma sayfalarındaki liste. */
export const brandList = (): { id: string; name: string; description: string }[] => brandIds().map((id) => ({ id, name: readBrand(id).json.name, description: readBrand(id).json.description }));

const own = /^packages\/(?:(brand|art|motion|player|icons)\/generated|(tokens)\/dist)\/(.+)$/;
/** Paketteki üretilen dosyanın o markadaki karşılığı. Üretilen dosya değilse boş döner. */
export function brandFile(file: string, id: string): string | undefined {
  const [, first, second, path] = own.exec(relative(root, file)) ?? [];
  const pkg = (first ?? second) as Pkg | undefined;
  if (!pkg || !path || id === defaultBrand) return undefined;
  const target = join(outputOf(id, pkg), path);
  if (!existsSync(target)) throw new Error(`${id} markasında ${pkg}/${path} yok. Önce: pnpm marka ${id}`);
  return target;
}

interface Resolved {
  id: string;
  external?: boolean | string;
}
/** Vite ve Vitest eklentisi. */
export const brandPlugin = (id: string) => ({
  name: 'ds-brand',
  enforce: 'pre' as const,
  async resolveId(this: { resolve(source: string, importer?: string, options?: object): Promise<Resolved | null> }, source: string, importer: string | undefined, options: object): Promise<Resolved | null> {
    if (id === defaultBrand || source.startsWith('\0')) return null;
    const found = await this.resolve(source, importer, { ...options, skipSelf: true });
    if (!found || found.external) return null;
    const [file = '', query] = found.id.split('?');
    const target = brandFile(file, id);
    return target ? { ...found, id: query ? `${target}?${query}` : target } : null;
  },
});

/** CSS'in içindeki `@import` eklentilere sorulmaz; o yolları bu liste çevirir. */
export const brandAliases = (id: string): { find: RegExp; replacement: string }[] =>
  id === defaultBrand
    ? []
    : [
        { find: /^@ds\/tokens\/(?:tokens\.)?css$/, replacement: join(outputOf(id, 'tokens'), 'tokens.css') },
        { find: /^@ds\/art\/fonts\.css$/, replacement: join(outputOf(id, 'art'), 'assets/font/fonts.css') },
        { find: /^@ds\/art\/assets\/(.*)$/, replacement: join(outputOf(id, 'art'), 'assets/$1') },
      ];
