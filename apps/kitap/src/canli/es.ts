// "Kitap, Atölye": her sayfanın öbür sitedeki eşi. Kural Storybook'un "Kitapta aç" bağlantısıyla aynıdır (`bookPath`), burada tersinden okunur.
import { globSync, readFileSync } from 'node:fs';
import { components, root } from '../../../../scripts/lib/components.ts';
import { bookPath } from '../../../docs/src/doc/urls.ts';
import type { Page } from '../markdown.ts';
import { screens } from '../sayfalar.ts';

const written = globSync('apps/docs/src/pages/*.mdx', { cwd: root }).sort().map((file) => {
  const [, id] = /<Meta id="([\w-]+)"/.exec(readFileSync(root + file, 'utf8')) ?? [];
  if (!id) throw new Error(`${file}: sayfanın kimliği okunamadı`);
  return id;
});
/** Storybook'un bütün belge sayfaları: elle yazılanlar, bileşenler ve örnek ekranlar. */
export const storybookPages = [...written, ...components.map(({ id }) => id), ...screens().map(({ id }) => `ekranlar-${id}`)].map((id) => `${id}--belge`);

const twins = new Map(storybookPages.flatMap((id) => {
  const path = bookPath(id);
  return path ? [[path, id] as const] : [];
}));
/** Kitaptaki sayfanın Storybook'taki eşi, sitenin köküne göre: `bilesenler/button/` → `storybook/?path=/docs/button--belge`. */
export const twinPath = (slug: string): string | undefined => (twins.has(slug) ? `storybook/?path=/docs/${twins.get(slug)}` : undefined);

/** Sayfanın kendi yazdığı eş: ilk bölümden önce, bileşende künyede, ötekilerde ilk satırda. */
export const twinOf = ({ source }: Page) => /storybook\/\?path=\/docs\/[\w-]+/.exec(source.split('\n## ')[0]!)?.[0];

/** Eşi olmayan sayfanın en yakın konusu, adresinin başına göre. */
const nearby: [start: string, id: string][] = [
  ['baslangic/ilk-ekran/', 'ekranlar-soru'],
  ['baslangic/ses-ve-video/', 'temel-ses'],
  ['temeller/', 'temel-ilkeler'],
  ['hareket/', 'temel-hareket'],
  ['bilesenler/', 'temel-harita'],
  ['ekranlar/', 'ekranlar-karsilama'],
  ['metin/', 'temel-dil'],
];
/** "Atölye"nin açtığı sayfa: eşi, yoksa altındaki ilk sayfanınki (bölümde ilk bileşen), yoksa en yakın konu. Storybook'ta karşılığı hiç olmayan sayfa (kurulum, sürümler) onun başına gider. */
export function atelierPath(page: Page, pages: Page[]): string {
  const child = pages.find(({ parent, slug }) => parent === page.path && twins.has(slug));
  const topic = nearby.find(([start]) => page.slug.startsWith(start));
  return twinPath(page.slug) ?? twinOf(page) ?? (child ? twinPath(child.slug)! : topic ? `storybook/?path=/docs/${topic[1]}--belge` : 'storybook/');
}

/** Seçili olan bulunulan sitedir, basılmaz. Öbürü `there` sayfasını açar. */
export const doors = (there: string) => `<nav class="gecis" aria-label="Site"><strong aria-current="true">Kitap</strong><a href="${there}" data-disari>Atölye</a></nav>`;
