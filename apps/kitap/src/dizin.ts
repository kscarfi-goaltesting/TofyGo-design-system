// Arama dizini: kitabın sayfaları, bölümleri, eş adları, token listesinin satırları ve ikonlar. Derleme ve deneme aynı dizini kurar.
import { existsSync, readFileSync } from 'node:fs';
import { brand } from '@ds/brand';
import { iconCategories, iconMeta } from '@ds/icons/meta';
import { components, root } from '../../../scripts/lib/components.ts';
import { defaultBrand } from '../../../scripts/lib/site.ts';
import { iconPage, tokenPage, type CropRow, type Index } from './ara.ts';
import { cropOf } from './kesimler.ts';
import { fold, slugOf, type Heading, type Page, type Rendered } from './markdown.ts';

const short = (value: number) => Number(value.toFixed(3));
const crops = new Map(
  components.flatMap((component): [string, CropRow][] => {
    const crop = cropOf(component);
    return crop ? [[`bilesenler/${component.id}/`, [crop.picture, short(crop.scale), short(crop.x), short(crop.y), ...(crop.ground ? [crop.ground] : [])] as CropRow]] : [];
  }),
);
/** Markanın renklerine verdiği adlar. Adı zaten rengini ya da işini söyleyen (`yellow-1`, `text-soft`) yazılmaz. Renklerine ad vermeyen markanın bu dosyası yoktur. */
function brandColors(): Index['colors'] {
  const file = `${root}brands/${defaultBrand.id}/tokens/source.json`;
  if (!existsSync(file)) return {};
  const { color = {} } = JSON.parse(readFileSync(file, 'utf8')) as { color?: Record<string, { $value?: string }> };
  return Object.fromEntries(Object.entries(color).flatMap(([name, { $value }]) => ($value && !/^(white|text|green|coral|lilac|yellow)/.test(name) ? [[$value.toLowerCase(), name.replace(/(?:^|-)\w/g, (part) => part.replace('-', ' ').toUpperCase())]] : [])));
}
/** Bundan çok sayfada geçen başlık (“Kod”, “Kurallar”) tek başına bir cevap değildir. */
const common = 5;

export function indexOf(drawn: (Pick<Rendered, 'headings' | 'questions'> & { page: Page })[]): Index {
  const list = drawn.find(({ page }) => page.slug === tokenPage)!.page.source;
  // Bölüm başlıkları bütün bileşenlerde aynıdır; yalnızca yazılan sayfalarda aranır. İkonların her biri zaten dizindedir, listelerinin başlığı ayrıca yazılmaz.
  const written = drawn.map(({ page, headings, questions }) => (page.slug.startsWith('bilesenler/') ? [] : page.slug === iconPage ? headings : [...headings, ...questions]));
  const pagesWith = new Map<string, number>();
  for (const parts of written) for (const text of new Set(parts.map(({ text }) => fold(text)))) pagesWith.set(text, (pagesWith.get(text) ?? 0) + 1);
  const own = ({ text }: Heading) => pagesWith.get(fold(text))! <= common;
  return {
    prefix: brand.prefix,
    colors: brandColors(),
    rows: drawn.map(({ page }, at) => [page.title, page.slug, page.description, page.group, page.tone, written[at]!.filter(own).map(({ id, text }) => [id, text]), page.keywords.map(fold).join(','), page.sign, crops.get(page.slug)]),
    // Satır sayfanın kendisinden okunur: arama, sayfada olmayan bir yere götüremez.
    tokens: [...list.matchAll(/^\| `([^`]+)` \| (.*?) \| (.*?) \|$/gm)].map(([, name, value, use]) => [name!, value!.replaceAll('`', ''), use!.replaceAll('`', '')]),
    icons: iconMeta.map(({ name, category, tags }) => [name, slugOf(iconCategories.find(({ id }) => id === category)!.label.tr), tags.tr.join(', '), tags.en.map(fold).join(',')]),
  };
}
