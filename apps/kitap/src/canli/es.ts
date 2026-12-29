// "Kitap, Atölye": her sayfanın öbür sitedeki eşi. Kural Storybook'un "Kitapta aç" bağlantısıyla aynıdır (`bookPath`), burada tersinden okunur.
import { globSync, readFileSync } from 'node:fs';
import { components, root } from '../../../../scripts/lib/components.ts';
import { bookPath } from '../../../docs/src/doc/urls.ts';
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

/** Seçili olan bulunulan sitedir, basılmaz. Öbürü `there` sayfasını açar. */
export const doors = (there: string) => `<nav class="gecis" aria-label="Site"><strong aria-current="true">Kitap</strong><a href="${there}" data-disari>Atölye</a></nav>`;
