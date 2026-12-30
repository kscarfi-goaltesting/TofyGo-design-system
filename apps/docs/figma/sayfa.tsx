// Temel belge sayfaları: Storybook'un çizdiği sayfanın kendisi, bölüm bölüm. Her bölüm Figma'da ayrı bir kâğıttır.
import { useLayoutEffect, useRef, type ComponentType } from 'react';
import '../.storybook/preview.css';
import '../src/doc/doc.css';
import '../src/doc/pages.css';
import type { FigmaSpec } from './spec.ts';

const texts = import.meta.glob<string>('../src/pages/*.mdx', { query: '?raw', import: 'default' });
const modules = import.meta.glob<Record<string, ComponentType>>('../src/pages/*.tsx');
/** Figma şablonundaki kâğıdın içi. `scripts/figma/belge.ts` ile aynıdır. */
export const paperWidth = 1056;

async function pageOf(id: string): Promise<ComponentType> {
  for (const load of Object.values(texts)) {
    const text = await load();
    if (!text.includes(`id="${id}"`)) continue;
    const [, name, file] = /import \{ (\w+) \} from '\.\/([\w.]+)'/.exec(text)!;
    return (await modules[`../src/pages/${file!}`]!())[name!]!;
  }
  throw new Error(`Sayfa yok: ${id}`);
}
/** Sayfa bütün çizilir, okunacak bölüm dışındakiler saklanır: bölümler birbirinin verisini kullanabilir. */
function Only({ of, View }: { of: string; View: ComponentType }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    for (const box of ref.current!.querySelectorAll('details')) box.open = true;
    // Sayaçla yazılan numara gerçek bir yazı olur: sözde öğenin yazısı okunmaz.
    for (const el of ref.current!.querySelectorAll('li, .doc-h3')) {
      const cs = getComputedStyle(el, '::before');
      if (!(cs.content.startsWith('counter(') || el.matches('.doc-ranking > li')) || el.querySelector(':scope > .figma-no')) continue;
      const item = el.closest('li')!;
      const no = document.createElement('span');
      no.className = 'figma-no';
      no.textContent = String([...item.parentElement!.children].indexOf(item) + 1);
      for (const name of ['display', 'place-items', 'inline-size', 'block-size', 'border-radius', 'background-color', 'color', 'font', 'margin-inline-end']) no.style.setProperty(name, name.endsWith('-size') && !el.matches('.doc-steps > li') ? 'auto' : cs.getPropertyValue(name));
      no.dataset.of = el.className || item.parentElement!.className;
      el.prepend(no);
    }
    ref.current!.querySelector(`.doc-section[id="${of}"]`)?.setAttribute('data-figma-section', '');
  });
  return (
    <div ref={ref} className="doc figma-page">
      <View />
    </div>
  );
}
const style = document.createElement('style');
style.textContent = `.figma-page :is(.doc-hero, .doc-contents, .doc-section:not([data-figma-section]), .doc-section__head) { display: none !important; }
.figma-page :is(.doc-page, .doc-body, .doc-main) { display: block !important; padding: 0 !important; margin: 0 !important; max-inline-size: none !important; inline-size: auto !important; }
/* Kayan liste baştan görünür ve kutusunda kesilir: sayfanın kendisi seçili satıra kaydıramaz. */
.figma-page .doc-tokens { overflow: clip !important; }
/* Yan yana bağlantılar satıra kayan bir dizidir. */
.figma-page .doc-index ul { display: flex; flex-wrap: wrap; column-gap: var(--ds-space-sm); }
.figma-page .doc-index li { margin: 0; }
.figma-page :is(li, .doc-h3):not(.doc-ranking > li):has(> .figma-no)::before { content: none !important; }
/* İki token arasındaki basamak: zeminin üstünde yarı saydam token. Sonuç aynı renktir. */
.figma-page .doc-ranking > li, .figma-page .doc-layers > li { position: relative; isolation: isolate; }
.figma-page .doc-ranking > li { background-color: transparent !important; }
.figma-page .doc-layers > li { background-color: var(--ds-surface-raised) !important; }
.figma-page :is(.doc-ranking, .doc-layers) > li::before { position: absolute; inset: 0; z-index: -1; border-radius: var(--ds-radius-inner); content: '' !important; }
/* Sayfada açık temada sarı, koyu temada mor tondur: Figma'da iki temada da iyi okunan tek ton kullanılır. */
.figma-page .doc-ranking > li::before { background-color: var(--ds-tone-welcome-surface); opacity: calc(1 - var(--i) * 0.18); }
.figma-page .doc-layers > li::before { background-color: var(--ds-tone-welcome-surface); opacity: calc(1 - var(--i) * 0.08); }
.figma-page .doc-section { margin: 0 !important; padding: 0 !important; content-visibility: visible !important; }`;

export async function pageSpec(id: string, sections: string[]): Promise<{ spec: FigmaSpec; parts: string[]; rules: string[] }> {
  document.head.append(style);
  const View = await pageOf(id);
  return { parts: [], rules: [], spec: { axes: { bolum: sections }, width: paperWidth, root: '[data-figma-section]', draw: ({ bolum }) => <Only of={String(bolum)} View={View} /> } };
}
