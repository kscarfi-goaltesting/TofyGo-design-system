import type { API } from 'storybook/manager-api';
import { fold } from '../../../scripts/lib/fold.ts';
import type { Shell } from './dress.ts';

/** Storybook'un kendi arayüzünde görünen İngilizce sözlerin Türkçesi. Arama kutusunun ve sol menünün dışına dokunmaz. */
const turkish: Record<string, string> = {
  'Find components': 'Bileşen ya da sayfa ara',
  'Type to find...': 'Yazmaya başlayın',
  'Search for components': 'Bileşen ya da sayfa ara',
  'Clear search': 'Aramayı sil',
  'Recently opened': 'Son açılanlar',
  'Clear recently opened items': 'Son açılanları sil',
  'No components found': 'Bulunamadı',
  'Find components by name or path.': 'Bileşen adları İngilizcedir: Button, Card.',
};
const attributes = ['placeholder', 'aria-label', 'title'];

export function translate(root: ParentNode): void {
  for (const element of root.querySelectorAll<HTMLElement>(attributes.map((name) => `[${name}]`).join()))
    for (const name of attributes) {
      const word = turkish[element.getAttribute(name) ?? ''];
      if (word) element.setAttribute(name, word);
    }
  const texts = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = texts.nextNode(); node; node = texts.nextNode()) {
    const word = turkish[node.nodeValue ?? ''];
    if (word) node.nodeValue = word;
  }
}

/** Sekme başlığı: "Button · TofyGo". Storybook "Eylem / Button - Belge ⋅ Storybook" yazar. */
export function tabTitle(story: { title: string } | undefined, brand: string): string {
  const name = story?.title.split('/').at(-1)?.trim();
  return name ? `${name} · ${brand}` : brand;
}

/** Türkçe sözün karşılığı olan bileşenler: "takvim" → Calendar, DatePicker. Yazılan her söz, bileşenin sözlerinden birinin başını tutar; önde duran söz önce gelir. */
export function suggest(query: string, words: Shell['words']): Shell['words'] {
  const asked = fold(query).split(/\s+/).filter(Boolean);
  if (asked.length === 0) return [];
  return words
    .flatMap((row) => {
      const own = fold(row[2]).split(/\s+/);
      const places = asked.map((one) => own.findIndex((word) => word.startsWith(one)));
      return places.includes(-1) ? [] : [{ row, place: Math.min(...places) }];
    })
    .sort((a, b) => a.place - b.place)
    .slice(0, 6)
    .map(({ row }) => row);
}

type Reader = Pick<API, 'getCurrentStoryData' | 'getData' | 'selectStory'>;
const field = () => document.querySelector<HTMLInputElement>('#storybook-explorer-searchfield');

/** Storybook yalnızca İngilizce adlarda arar. Hiçbir şey bulamayınca yazılan Türkçe sözün bileşenleri aynı yerde bağlantı olarak gelir. */
function offer(api: Reader, words: Shell['words']): void {
  const box = document.querySelector('[role="listbox"] > li > div > strong')?.parentElement;
  const title = box?.querySelector('strong')?.firstChild;
  if (!box || !title) return;
  const found = suggest(field()?.value ?? '', words).flatMap(([id, name]) => {
    const page = [`${id}--belge`, `${id}--overview`].find((one) => api.getData(one));
    return page ? [{ page, name }] : [];
  });
  const text = found.length ? 'Bunlardan biri olabilir' : 'Bulunamadı';
  if (title.nodeValue !== text) title.nodeValue = text;
  const old = box.querySelector('[data-ds-offer]');
  const pages = found.map(({ page }) => page).join(' ');
  if ((old?.getAttribute('data-ds-offer') ?? '') === pages) return;
  old?.remove();
  if (found.length === 0) return;
  const list = document.createElement('span');
  list.setAttribute('data-ds-offer', pages);
  for (const { page, name } of found) {
    const link = document.createElement('a');
    link.href = `?path=/${page.endsWith('--belge') ? 'docs' : 'story'}/${page}`;
    link.textContent = name;
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      api.selectStory(page);
      // Arama kapanır, ağaç açılan sayfada durur.
      field()?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    });
    list.append(link);
  }
  box.append(list);
}

/** Storybook iki yeri de her gezinmede yeniden yazar. Bu yüzden değişince bir daha bakılır; aynı değeri yazmak yeni bir değişiklik doğurmaz. */
export function dressShell(api: Reader, { name: brand, words }: Pick<Shell, 'name' | 'words'>): void {
  const observe = (target: Node, work: () => void) => {
    work();
    new MutationObserver(work).observe(target, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attributes });
  };
  observe(document.head, () => {
    const title = tabTitle(api.getCurrentStoryData(), brand);
    if (document.title !== title) document.title = title;
  });
  observe(document.body, () => {
    for (const root of document.querySelectorAll('.sidebar-container, #storybook-explorer-menu')) translate(root);
    offer(api, words);
  });
  // "Bulunamadı" yazısı dururken harf eklenince sayfa değişmez, yalnızca kutunun değeri değişir.
  document.addEventListener('input', (event) => {
    if (event.target === field()) setTimeout(() => offer(api, words));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target === field()) document.querySelector<HTMLElement>('[data-ds-offer] a')?.click();
  });
}
