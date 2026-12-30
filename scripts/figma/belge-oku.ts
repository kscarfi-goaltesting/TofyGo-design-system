// Storybook belge sayfasının metnini bölüm bölüm okur. Metin burada yazılmaz ve kısaltılmaz: *.doc.ts, prop tipleri ve token'lardan
// derlenmiş sayfa ne diyorsa odur. Okunmadan kalan kelime `missing` içinde döner, betik onu hata sayar.
import type { Page } from 'playwright';

/** Ters tırnak içi kod, `\n` yeni satırdır. */
export type Rich = string;
export type Block =
  | { k: 'h'; text: string; small?: true }
  | { k: 'p' | 'note'; text: Rich }
  | { k: 'list'; items: Rich[]; mark?: 'yes' | 'no' | 'number' }
  | { k: 'pairs'; rows: [string, Rich][] }
  | { k: 'table'; caption?: Rich; head?: Rich[]; rows: Rich[][] }
  | { k: 'code'; title: string; text: string }
  | { k: 'rule'; do: [string, Rich]; dont: [string, Rich]; why: Rich; wide: boolean };
export interface SectionText { id: string; title: string; blocks: Block[] }
export interface PageText { group: string; title: string; summary: Rich[]; sections: SectionText[]; missing: string[] }

/** Tarayıcıda koşar. */
function inPage(): PageText {
  for (const box of document.querySelectorAll('details')) box.open = true;
  // Örnek çizen sütunun başlığı metin değildir: Figma'da örneğin kendi etiketi vardır.
  for (const table of document.querySelectorAll('.doc-glance__sizes')) for (const [i, head] of [...table.querySelectorAll('.doc-glance__head > *')].entries()) if (table.querySelector(`tbody tr > :nth-child(${i + 1}) .doc-state`)) head.setAttribute('aria-hidden', 'true');
  // Düğme, çizim ve canlı örnek metin değildir. Yalnızca ekran okuyucuya yazılan başlık görünen sayfada yoktur.
  const skipped = 'svg, button, input, select, fieldset, iframe, video, nav, style, script, .ds-hidden, .doc-live, .doc-state, .ds-scope .ds-scope, .doc-anchor, .doc-motion__stage, .doc-stage, .doc-anatomy__scroll, .doc-measure__bar, .doc-measure__live, .doc-glance__probe, .doc-rule__stage, .doc-glimpse__device, .doc-timeline__track, .doc-moments__line, .doc-copy, .doc-chips, [aria-hidden="true"]:not(.doc-arrow)';
  const lined = '.doc-default, .doc-moments__facts, .doc-types, .doc-token__color, .doc-dotted, .doc-timeline__note, .doc-measure__value, summary, li, br, p, div, dd, dt, tr, td, th, figure, figcaption, h2, h3, h4, caption, .line, .doc-tag, .doc-source__title, .doc-words__good, .doc-words__bad, .doc-anatomy__list strong, .doc-anatomy__selector, .doc-lineage__self strong';
  const rich = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent!.replace(/[ \n\t\r]+/g, ' ');
    if (!(node instanceof Element) || (node.matches(skipped) && node !== asked)) return '';
    if (node.matches('pre')) return `\n${[...node.querySelectorAll('.line')].map((line) => line.textContent).join('\n')}\n`;
    if (node.matches('code, kbd')) {
      const text = node.textContent!.replace(/\s+/g, ' ').trim();
      const spaced = node.previousElementSibling?.matches('code, kbd') && !node.previousSibling?.textContent?.match(/\s$/) ? ' ' : '';
      return (node.matches('.doc-dotted, .doc-anatomy__selector') && node.previousSibling ? '\n' : spaced) + `\`${text}\`` + (node.nextElementSibling === node.nextSibling && node.nextElementSibling?.matches('span:not(.doc-default)') && !/^[.,:;)’']/.test(node.nextElementSibling.textContent!) ? ' ' : '');
    }
    const inner = [...node.childNodes].map(rich).join('');
    if (node === asked || !node.matches(lined)) return node.matches('strong, span') && node.nextSibling && !/\s$/.test(inner) && node.nextSibling.nodeType === Node.ELEMENT_NODE && !node.nextElementSibling!.matches(lined) && inner.trim() ? `${inner} ` : inner;
    return `\n${inner}\n`;
  };
  let asked: Element;
  const read = (el: Element) => {
    asked = el;
    return rich(el).replace(/[ ]+/g, ' ').replace(/ ?\n+ ?/g, '\n').trim();
  };
  const blocksOf = (el: Element): Block[] => {
    if (el.matches(skipped)) return [];
    if (el.matches('h2')) return [];
    if (el.matches('h3, h4')) return [{ k: 'h', text: read(el), ...(el.matches('.doc-h4') ? { small: true as const } : {}) }];
    if (el.matches('summary')) return read(el) ? [{ k: 'h', text: read(el), small: true }] : [];
    if (el.matches('pre')) return [{ k: 'code', title: '', text: [...el.querySelectorAll('.line')].map((line) => line.textContent!.replace(/\n$/, '')).join('\n') || el.textContent! }];
    if (el.matches('.doc-snippet, .doc-source')) {
      const title = el.querySelector('.doc-snippet__head > span, .doc-source__title');
      return [...el.querySelectorAll('pre')].flatMap(blocksOf).map((block) => ({ ...block, title: title ? read(title) : '' }) as Block);
    }
    if (el.matches('.doc-rule')) {
      const [good, bad] = ['do', 'dont'].map((side) => {
        const text = el.querySelector(`[data-side="${side}"] .doc-rule__text`)!;
        return [read(text.querySelector('strong')!), read(text.querySelector(':scope > span')!)] as [string, string];
      });
      return [{ k: 'rule', do: good!, dont: bad!, why: read(el.querySelector('.doc-rule__why')!), wide: el.hasAttribute('data-wide') }];
    }
    if (el.matches('dl')) return [{ k: 'pairs', rows: [...el.querySelectorAll('dt')].map((dt) => [read(dt), read(dt.nextElementSibling!)]) }];
    if (el.matches('.doc-timeline')) return [{ k: 'table', rows: [...el.children].map((row) => [...row.children].map(read).filter(Boolean)) }];
    if (el.matches('.doc-token-list')) return [{ k: 'table', rows: [...el.children].map((row) => [...row.children].map(read)) }];
    // İşaretin adı ("Yazılır", "Yazılmaz") sütunun başlığıdır.
    if (el.matches('.doc-words')) return [{ k: 'table', head: ['', ...['good', 'bad'].map((side) => el.querySelector(`.doc-words__${side} .ds-icon`)!.getAttribute('aria-label')!)], rows: [...el.children].map((row) => [...row.children].map(read)) }];
    if (el.matches('.doc-moments')) return [{ k: 'table', rows: [...el.children].map((row) => [read(row.querySelector('strong')!), read(row.querySelector('.doc-moments__facts')!)]) }];
    if (el.matches('.doc-measure__tags, .doc-measure__list')) return [{ k: 'table', rows: [...el.children].map((row) => [...(row.children.length > 1 ? row.children : row.firstElementChild!.children)].map(read).filter(Boolean)) }];
    if (el.matches('.doc-anatomy__list')) return [{ k: 'list', mark: 'number', items: [...el.children].map((row) => read([...row.children].find((part) => !part.matches('.doc-anatomy__number') && read(part))!)) }];
    if (el.matches('table')) {
      const own = [...el.querySelectorAll('thead:not(.ds-hidden) tr, .doc-glance__head')][0];
      // Yalnızca örnek çizen tablo: sütun ve satır adları örneklerin yanında durur.
      const drawn = el.matches('.doc-glance__table');
      const cells = (row: Element) => [...row.children].filter((cell) => !(drawn && cell.querySelector('.doc-state'))).map(read);
      const rows = [...el.querySelectorAll('tbody tr:not(.doc-glance__head)')].map(cells);
      const caption = el.querySelector('caption:not(.ds-hidden)');
      const head = own && [...own.children].map(read).filter((_, i) => !(drawn && el.querySelector(`tbody tr:not(.doc-glance__head) > :nth-child(${i + 1}) .doc-state`)));
      if (drawn && !el.matches('.doc-glance__sizes')) {
        const names = [...el.querySelectorAll('.doc-glance__head th')].map(read).filter(Boolean);
        const lines = rows.map((row) => row.filter(Boolean)).filter((row) => row.length);
        return [{ k: 'table', rows: [...(names.length ? [[names.join(' · ')]] : []), ...lines] }];
      }
      return [{ k: 'table', ...(caption ? { caption: read(caption) } : {}), ...(head?.some(Boolean) ? { head } : {}), rows }];
    }
    if (el.matches('ul, ol')) {
      if ([...el.children].some((item) => item.querySelector('h3, h4, p, ul, ol, table, pre'))) return [...el.children].flatMap((item) => [...item.children].flatMap(blocksOf));
      const items = [...el.children].map(read).filter(Boolean);
      return items.length ? [{ k: 'list', items }] : [];
    }
    if (el.matches('p, figcaption, caption')) return read(el) ? [{ k: el.matches('[class*="note"], figcaption, .doc-lead') ? 'note' : 'p', text: read(el) }] : [];
    // Kendi yazısı olan kutu tek paragraftır.
    const speaks = [...el.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim());
    if (speaks || (el.children.length === 0 && el.textContent!.trim()) || el.matches('span, strong, a')) return read(el) ? [{ k: 'p', text: read(el) }] : [];
    return [...el.children].flatMap(blocksOf);
  };
  const words = (text: string) => text.replaceAll('`', ' ').split(/\s+/).filter(Boolean);
  const textOf = (block: Block): string =>
    Object.entries(block).filter(([key]) => key !== 'k' && key !== 'mark').map(([, value]) => (typeof value === 'string' ? value : JSON.stringify(value, (_, x: unknown) => x)?.replace(/\\n/g, ' ').replace(/\\"/g, '"'))).join(' ');
  const missing: string[] = [];
  const sections = [...document.querySelectorAll<HTMLElement>('.doc-section')].map((section): SectionText => {
    const blocks = [...section.children].flatMap(blocksOf);
    const title = read(section.querySelector('h2')!) || section.querySelector('h2')!.textContent!;
    // Sayfada görünen her kelime bir bloğa girmiş olmalı.
    asked = section;
    const all = ` ${words(`${title} ${blocks.map(textOf).join(' ')}`).join(' ')} `;
    // Yan yana duran iki sekme adı arada boşluk olmadan okunur.
    const tight = all.replaceAll(' ', '');
    for (const word of words(rich(section))) if (!all.includes(word.replace(/^[“"]|[”"]$/g, '')) && !tight.includes(word)) missing.push(`${section.id}: ${word}`);
    return { id: section.id, title, blocks };
  });
  const hero = document.querySelector('.doc-hero')!;
  const group = hero.querySelector('.doc-hero__group > span');
  return {
    // Başlangıç sayfası bir grubun içinde değildir.
    group: group ? read(group) : '',
    title: hero.querySelector('h1')!.textContent!,
    summary: [...hero.querySelectorAll('.doc-hero__lead > p')].map(read),
    sections,
    missing: [...new Set(missing)],
  };
}

export async function readPage(page: Page, url: string, last = '.doc-section#baglar'): Promise<PageText> {
  await page.goto(url);
  await page.waitForSelector(last, { timeout: 60_000 });
  // Ölçü çizimi ve tablolar ölçüldükten sonra yazılır.
  await page.waitForFunction(() => !document.querySelector('.doc-measure') || document.querySelector('.doc-measure__tags li, .doc-measure__list li, .doc-measure__why, .doc-measure__stage[data-empty]'), undefined, { timeout: 30_000 }).catch(() => undefined);
  await page.waitForTimeout(1500);
  return page.evaluate(inPage);
}
