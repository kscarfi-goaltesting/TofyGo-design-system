import type { API } from 'storybook/manager-api';

/** Storybook'un kendi arayüzünde görünen İngilizce sözlerin Türkçesi. Arama kutusunun ve sol menünün dışına dokunmaz. */
const words: Record<string, string> = {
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
      const word = words[element.getAttribute(name) ?? ''];
      if (word) element.setAttribute(name, word);
    }
  const texts = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = texts.nextNode(); node; node = texts.nextNode()) {
    const word = words[node.nodeValue ?? ''];
    if (word) node.nodeValue = word;
  }
}

/** Sekme başlığı: "Button · TofyGo". Storybook "Eylem / Button - Belge ⋅ Storybook" yazar. */
export function tabTitle(story: { title: string } | undefined, brand: string): string {
  const name = story?.title.split('/').at(-1)?.trim();
  return name ? `${name} · ${brand}` : brand;
}

/** Storybook iki yeri de her gezinmede yeniden yazar. Bu yüzden değişince bir daha bakılır; aynı değeri yazmak yeni bir değişiklik doğurmaz. */
export function dressShell(api: Pick<API, 'getCurrentStoryData'>, brand: string): void {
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
  });
}
