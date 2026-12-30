// Belge sayfasının Figma şablonu: kâğıt, kapak, yazı ve kutular. Bileşen sayfaları (`belge.ts`) ve temel sayfalar (`sayfa.ts`) aynı parçalardan kurulur.
import { readFileSync } from 'node:fs';
import type { Bound, Node } from './agac.ts';
import type { Block, PageText, Rich } from './belge-oku.ts';
import { digest, root } from './yuk.ts';

// Şablon: sayfa 1200, bölüm kâğıdı 1104, içi 1056. Doğru ile yanlış yan yana 516 + 24 + 516; sahnenin içi 484 (`apps/docs/figma/belge.tsx`).
export const width = { page: 1200, paper: 1104, half: 516, name: 240, types: 320 };
export const tones: Record<string, [tone: string, mode?: 'light' | 'dark']> = { 'Yazı ve düzen': ['record'], Eylem: ['accent', 'light'], Form: ['calm'], Gezinme: ['success'], 'Açılır katman': ['welcome'], 'Veri ve içerik': ['notice'], Soru: ['brand', 'dark'], 'Ses ve konuşma': ['play'], Oyun: ['success'], Yolculuk: ['finale', 'dark'], Tofy: ['calm'], Durum: ['record'], Rapor: ['notice'] };
export const tokenValues = new Map((JSON.parse(readFileSync(new URL('packages/tokens/dist/meta.json', root), 'utf8')) as { id: string; value: unknown }[]).map(({ id, value }) => [id, parseFloat(String(value))]));
export const v = (id: string): Bound => [tokenValues.get(id)!, id.replaceAll('.', '/')];
export const nothing: Bound = [0];

export type Box = Partial<Omit<Node, 't' | 'n' | 'k' | 'pad'>> & { pad?: string | [string, string]; wide?: number };
/** Kutu. `wide`: sabit en; verilmezse kabını doldurur. */
export function box(name: string, lay: 'H' | 'V', { pad, wide, gap, ...rest }: Box, kids: Node[]): Node {
  const [y, x] = Array.isArray(pad) ? pad : [pad, pad];
  const side = (id: string | undefined) => (id ? v(id) : nothing);
  return { t: 'F', n: name, b: [0, 0, wide ?? 100, 10], lay, sh: wide ? 'FIXED' : 'FILL', sv: 'HUG', ...(gap ? { gap } : {}), ...(pad ? { pad: [side(y), side(x), side(y), side(x)] } : {}), ...rest, k: kids };
}
export const round = (id: string): Bound[] => [v(id), v(id), v(id), v(id)];
/** Ters tırnak arasındaki sözcük koddur. */
export function plain(rich: Rich): { text: string; codes: [number, number][] } {
  const codes: [number, number][] = [];
  let text = '';
  for (const [i, part] of rich.split('`').entries()) {
    if (i % 2 && part) codes.push([text.length, text.length + part.length]);
    text += part;
  }
  return { text, codes };
}
export function text(rich: Rich, style: string, fill = 'text/default', rest: Partial<Node> = {}): Node {
  const { text: shown, codes } = plain(rich);
  return { t: 'T', n: 'metin', b: [0, 0, 100, 10], text: shown, style, fill, sh: 'FILL', sv: 'HUG', ...(codes.length ? { codes } : {}), ...rest };
}
export const fixedText = (rich: Rich, style: string, wide: number, fill?: string): Node => box('ad', 'V', { wide }, [text(rich, style, fill)]);

/** Bir bloğun sayfadaki sırasıyla bütün sözleri. Figma'dan okunan metinle karşılaştırılır. */
export const wordsOf = (block: Block): string[] => {
  switch (block.k) {
    case 'list': return block.items;
    case 'pairs': return block.rows.flat();
    case 'table': return [block.caption ?? '', ...(block.head ?? []), ...block.rows.flat()];
    // Kodun ters tırnağı kodun parçasıdır, işaret değildir: özetten silinmez.
    case 'code': return [block.title, block.text.replaceAll('`', '\uE000')];
    case 'rule': return [...block.do, ...block.dont, block.why];
    default: return [block.text];
  }
};
export const hashOf = (words: string[]) => digest(words.map((word) => word.replaceAll('`', '')).join('').replaceAll('\uE000', '`').replace(/\s+/g, ''));

/** Bölümün kâğıdı. */
export const paper = (id: string, title: string, kids: Node[]): Node => box(`bolum/${id}`, 'V', { wide: width.paper, fill: 'surface/raised', rad: round('radius.card'), pad: 'space.md', gap: v('space.md') }, [text(title, 'title/wide/child'), ...kids]);
export function cover({ group, title, summary }: PageText) {
  const [tone, mode] = tones[group.split(',')[0]!] ?? ['record'];
  const tree = box('bolum/kapak', 'V', { fill: `tone/${tone}/surface`, pad: 'space.xl', gap: v('space.xs'), ...(mode ? { mode } : {}) }, [...(group ? [text(group, 'label')] : []), text(title, 'display/wide/child'), ...summary.map((words) => text(words, 'body'))]);
  return { tree, hash: hashOf([group, title, ...summary]) };
}

const line = { stroke: 'border/divider', sw: [nothing, nothing, v('line-width.divider'), nothing] };
function row(cells: Rich[], head = false): Node {
  const widths = cells.length === 2 ? [width.name] : cells.length === 3 ? [width.name, undefined, width.types] : [];
  return box('satir', 'H', { gap: v('space.md'), pad: ['space.xs', 'space.none'], ...line }, cells.map((cell, i) => {
    const [style, fill] = head ? ['label', 'text/soft'] : ['helper', 'text/default'];
    return widths[i] ? fixedText(cell, style!, widths[i], fill) : text(cell, style!, fill);
  }));
}
/** Metin bloğu: başlık, paragraf, liste, çift, tablo ve kod. */
export function drawText(block: Exclude<Block, { k: 'rule' }>): Node {
  switch (block.k) {
    case 'h': return text(block.text, block.small ? 'label' : 'card/wide/child');
    case 'p': return text(block.text, 'body');
    case 'note': return text(block.text, 'body', 'text/soft');
    // Maddenin içindeki satır sonu yeni madde açmaz.
    case 'list': return text(block.items.map((item) => item.replaceAll('\n', '\u2028')).join('\n'), 'body', 'text/default', { list: block.mark === 'number' ? 'ORDERED' : 'UNORDERED', gap: v('space.xs') });
    case 'pairs': return box('ciftler', 'V', {}, block.rows.map(([name, value]) => box('satir', 'H', { gap: v('space.md'), pad: ['space.sm', 'space.none'], ...line }, [fixedText(name, 'body-strong', width.name), text(value, 'body')])));
    case 'table': return box('tablo', 'V', {}, [...(block.caption ? [text(block.caption, 'body')] : []), ...(block.head ? [row(block.head, true)] : []), ...block.rows.map((cells) => row(cells))]);
    case 'code': return box('kod', 'V', { fill: 'surface/sunken', rad: round('radius.inner'), pad: 'space.sm', gap: v('space.xs') }, [...(block.title ? [text(block.title, 'label', 'text/soft')] : []), { ...text('', 'helper'), text: block.text }]);
  }
}
