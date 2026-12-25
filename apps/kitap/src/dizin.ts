// Arama dizini: kitabın sayfaları, bölümleri, eş adları ve token listesinin satırları. Derleme ve deneme aynı dizini kurar.
import { tokenPage, type Index } from './ara.ts';
import { fold, type Page, type Rendered } from './markdown.ts';

export function indexOf(drawn: (Pick<Rendered, 'headings' | 'questions'> & { page: Page })[]): Index {
  const list = drawn.find(({ page }) => page.slug === tokenPage)!.page.source;
  return {
    rows: drawn.map(({ page, headings, questions }) => [page.title, page.slug, page.description, page.group, page.tone, [...headings, ...questions].map(({ id, text }) => [id, text]), page.keywords.map(fold).join(',')]),
    // Satır sayfanın kendisinden okunur: arama, sayfada olmayan bir yere götüremez.
    tokens: [...list.matchAll(/^\| `([^`]+)` \| (.*?) \| (.*?) \|$/gm)].map(([, name, value, use]) => [name!, value!.replaceAll('`', ''), use!.replaceAll('`', '')]),
  };
}
