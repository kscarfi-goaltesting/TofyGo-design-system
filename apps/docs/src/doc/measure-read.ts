import { shownOf } from './anatomy.tsx';
import { Cascade } from './cascade.ts';
import type { TokenMeta } from './links-types.ts';
import type { Box } from './place.ts';
import { modeOf, type TokenTable } from './token-table.ts';

export type Kind = 'height' | 'width' | 'box' | 'padding-inline' | 'padding-block' | 'gap' | 'radius' | 'icon' | 'type' | 'touch';
export const kindNames: Record<Kind, string> = {
  height: 'Yükseklik',
  width: 'Genişlik',
  box: 'Kutu',
  'padding-inline': 'Yan boşluk',
  'padding-block': 'Üst ve alt boşluk',
  gap: 'Ara',
  radius: 'Köşe',
  icon: 'İkon',
  type: 'Yazı',
  touch: 'Dokunma alanı',
};
/** Çizimde önce bunlar yer bulur. */
const order: Kind[] = ['height', 'padding-inline', 'padding-block', 'radius', 'gap', 'type', 'icon', 'box', 'touch', 'width'];
/** Bir türden en çok bu kadar ölçü: başlığın ve yardım yazısının boyu gibi. */
const each: Partial<Record<Kind, number>> = { gap: 2, type: 2 };
/** Çizimin taşıdığı ölçü sayısı. Kalanı token listesindedir. */
const most = 8;
/** Bundan küçük parça (kaydırıcının çentiği) çizimde seçilmez. */
const least = 12;
/** Ölçünün çizilmesi için kutusunun ne kadarı görünmeli, yatay ve dikey. Boyanan şeridin ölçüsü kalınlığıdır; yazının satır kutusu kabından biraz taşar. */
function leastSeen(kind: Kind, { width, height }: Box): { across: number; down: number } {
  if (kind === 'height') return { across: 0, down: 0.75 };
  if (kind === 'width') return { across: 0.75, down: 0 };
  if (kind === 'type') return { across: 0.98, down: 0.5 };
  const strip = kind === 'gap' || kind === 'padding-inline' || kind === 'padding-block';
  return { across: strip && width >= height ? 0 : 0.98, down: strip && width < height ? 0 : 0.98 };
}

export interface Measure {
  kind: Kind;
  /** Ölçülen sayı, ekrandaki hâliyle: `48 px`, `en az 72 px`. */
  text: string;
  /** Sayının geldiği token. */
  token: TokenMeta;
  /** Token'ın konuşulan adı: `size.control.md`. Hesaplanıyorsa nasıl hesaplandığı da yazar. */
  name: string;
  /** Boyanan yerler, kökün sol üst köşesinden. */
  areas: Box[];
  /** Köşenin yarıçapı, çizimdeki boyuyla. */
  radius?: number;
  /** Boyanan payın içinde kaldığı kutu: pay yuvarlak köşeden taşmaz. */
  within?: Box & { radius: number };
}

/** Ölçülecek bir şeyi olmayan bileşenler. */
export const unmeasurable: Record<string, string> = {
  AspectRatio: 'Kendi ölçüsü yoktur. Eni kabından, boyu verilen orandan gelir.',
  ScreenTransition: 'Kendi ölçüsü yoktur. Geçirdiği ekranın boyunu alır.',
  VisuallyHidden: 'Ekranda yer kaplamaz, ölçülecek bir kutusu yoktur.',
};

const px = (value: string) => Number.parseFloat(value) || 0;
/** Yazı stilinin boyu: "Atkinson Hyperlegible Next 400, 18/1.5" için 18. */
const fontOf = (style: string) => Number(/([\d.]+)\/[\d.]+$/.exec(style)?.[1] ?? 0);
const close = (a: number, b: number) => Math.abs(a - b) < 0.75;
const shown = (value: number) => `${String(Math.round(value * 10) / 10).replace('.', ',')} px`;
const clear = (color: string) => /, 0\)$|^transparent$/.test(color);
const visible = (element: Element) => element.checkVisibility({ visibilityProperty: true }) && !element.closest('.ds-hidden, [data-doc-hidden]');

/** Bileşenin ve doğrudan kurulduğu parçaların okuduğu token'lar. `deep`: kaç bileşen içeri girilir. */
function readBy(name: string, table: TokenTable, deep: number): Set<string> {
  const pieces = new Set([name]);
  const uses = new Map(table.links.pieces.map((piece) => [piece.id, piece.uses]));
  // Temel parça bileşenin kendisidir; ikon ve yazı da onun ölçüsü sayılır.
  const open = (id: string, level: number) => {
    for (const next of uses.get(id) ?? []) {
      if (pieces.has(next)) continue;
      const inside = next.startsWith('internal/') || ['Icon', 'Text', 'Heading'].includes(next);
      if (!inside && level === 0) continue;
      pieces.add(next);
      open(next, inside ? level : level - 1);
    }
  };
  open(name, deep);
  return new Set(Object.entries(table.links.reads).flatMap(([token, readers]) => (readers.some(([piece]) => piece === '*' || pieces.has(piece)) ? [token] : [])));
}

/** Bileşenin kendi kökü: kendi sınıfını taşıyan ilk öğe, yoksa parçalarını saran en küçük öğe. */
export function rootOf(live: Element, id: string, selectors: readonly string[]): HTMLElement | null {
  const own = [...live.querySelectorAll<HTMLElement>(`.ds-${id}`)].find(visible);
  if (own) return own;
  const parts = selectors.map((selector) => [...live.querySelectorAll<HTMLElement>(selector)].find(visible)).filter((part) => part !== undefined);
  let root: HTMLElement | null = parts[0] ?? [...live.querySelectorAll<HTMLElement>('[class^="ds-"]')].find(visible) ?? null;
  while (root && root !== live && !parts.every((part) => root!.contains(part))) root = root.parentElement;
  return root === live ? (parts[0] ?? null) : root;
}

/** Çizilmiş bileşenden ölçü okur. `scale`: çizimin büyütülme oranı; dönen kutular ekrandaki boydadır, yazılan sayılar gerçek boydadır. */
export function readMeasures(root: HTMLElement, name: string, table: TokenTable, scale: number): Measure[] {
  for (const deep of [0, 1, 2]) {
    const found = pick(collect(root, readBy(name, table, deep), table, scale));
    if (found.length >= 3 || deep === 2) return found;
  }
  return [];
}

function pick(all: Measure[]): Measure[] {
  const chosen: Measure[] = [];
  for (const kind of order) {
    const seen = new Set<string>();
    for (const measure of all) {
      if (measure.kind !== kind || seen.size >= (each[kind] ?? 1) || seen.has(measure.token.id)) continue;
      seen.add(measure.token.id);
      chosen.push(measure);
    }
  }
  return chosen.slice(0, most);
}

function collect(root: HTMLElement, read: ReadonlySet<string>, table: TokenTable, scale: number): Measure[] {
  const cascade = new Cascade();
  const mode = modeOf(root);
  const corner = root.getBoundingClientRect();
  const move = ({ x, y, width, height }: Box): Box => ({ x: x - corner.x, y: y - corner.y, width, height });
  const found: Measure[] = [];
  // Yazı büyütülünce (%200) `rem` ile yazılmış ölçüler de büyür; token'ın adı değişmez.
  const text = px(getComputedStyle(document.documentElement).fontSize) / 16;
  const sizeOf = (token: TokenMeta) => px(table.value(token, mode));
  const same = (token: TokenMeta, value: number) => close(sizeOf(token), value) || close(sizeOf(token) * text, value);
  const written = (element: Element, property: string, pseudo?: '::before' | '::after') =>
    (cascade.read(element, property, pseudo)?.tokens ?? []).map((variable) => table.css(variable)).filter((token): token is TokenMeta => token !== undefined);
  const tokensOf = (element: Element, property: string, pseudo?: '::before' | '::after') => written(element, property, pseudo).filter(({ id }) => read.has(id));
  const elements = [root, ...root.querySelectorAll<HTMLElement>('*')].filter((element) => !element.parentElement?.closest('svg') && visible(element)).slice(0, 400);
  const tall = new Set<Element>();
  for (const element of elements) {
    // Kabının kestiği yer işaretlenmez, çizgisi boşlukta biterdi: ekran okuyucuya kalan yazı, kayan şeridin görünmeyen ucu. Aynı ölçüyü görünen kardeşi taşır.
    const add = (kind: Kind, value: string, token: TokenMeta, areas: Box[], how = '', extra: Partial<Measure> = {}) => {
      const seen = areas.flatMap((area) => {
        const cut = shownOf(element, root, DOMRect.fromRect(area));
        const least = leastSeen(kind, area);
        if (cut.width <= area.width * least.across || cut.height <= area.height * least.down) return [];
        // Boyun ve enin çizgisi, ucu biraz kesilen kutunun da bütününü ölçer.
        const [across, down] = [kind === 'width' ? area : cut, kind === 'height' ? area : cut];
        return [move({ x: across.x, y: down.y, width: across.width, height: down.height })];
      });
      if (seen.length) found.push({ kind, text: value, token, name: `${table.spoken(token, mode).id}${how}`, areas: seen, ...extra });
    };
    const box = element.getBoundingClientRect();
    if (box.width < 1 || box.height < 1) continue;
    const style = getComputedStyle(element);
    const size = { width: box.width / scale, height: box.height / scale };

    if (element.matches('.ds-icon')) {
      const token = tokensOf(element, 'inline-size').find((one) => same(one, size.width));
      if (token) add('icon', shown(size.width), token, [box]);
      continue;
    }
    if (element instanceof SVGElement) continue;

    for (const [kind, now, properties] of [
      // Oranı belli çizimin (logo) boyu genişliğinden hesaplanır: iki eksenin token'larına da bakılır.
      ['height', size.height, ['block-size', 'min-block-size', 'max-block-size', 'inline-size']],
      ['width', size.width, ['inline-size', 'min-inline-size', 'max-inline-size']],
    ] as const)
      for (const property of properties) {
        // Alt sınır yalnızca olduğu gibi yazılmışsa sınırdır; `max(0px, …)` içindeki token başka bir hesabın parçasıdır.
        const floor = property.startsWith('min') && !/[a-z]\(.*[-+*/,]\s/.test(cascade.read(element, property)?.value ?? '');
        const token = tokensOf(element, property).find((one) => one.type === 'dimension' && (same(one, now) || (floor && sizeOf(one) < now && sizeOf(one) >= 24)));
        if (!token) continue;
        // İçerideki küçük parçanın (onay kutusu, ikonun yeri) boyu kökün kenarına değil, kendi çevresine çizilir.
        const inner = element !== root && kind === 'height' && size.height < Math.min(48, corner.height / scale) && box.width < corner.width / 2;
        if ((inner && !close(size.width, size.height)) || (element !== root && now < least)) break;
        add(inner ? 'box' : kind, same(token, now) ? shown(now) : `en az ${shown(sizeOf(token))}`, token, [box]);
        if (kind === 'height') tall.add(element);
        break;
      }

    // Kabı dar olan bileşen token'daki genişliğine varamaz: o sayı üst sınırıdır.
    const limit = element === root ? [...tokensOf(element, 'max-inline-size'), ...tokensOf(element, 'inline-size')].find((one) => one.type === 'dimension' && sizeOf(one) > size.width + 1 && sizeOf(one) < 9999) : undefined;
    if (limit) add('width', `en çok ${shown(sizeOf(limit))}`, limit, [box]);

    const line = { inline: px(style.borderLeftWidth), block: px(style.borderTopWidth) };
    for (const [kind, property, padding, border] of [
      ['padding-inline', 'padding-inline-start', px(style.paddingInlineStart), line.inline],
      ['padding-block', 'padding-block-start', px(style.paddingBlockStart), line.block],
    ] as const) {
      // Yüksekliği token'la verilen kutuda dikey pay ondan çıkar: ayrıca yazılmaz.
      if (padding < 2 || (kind === 'padding-block' && tall.has(element))) continue;
      const tokens = tokensOf(element, property).filter(({ type }) => type === 'dimension');
      // Bileşen kenarlığı iç boşluktan düşer: kullanıcının gördüğü pay ikisinin toplamıdır.
      const [value, token] = tokens.some((one) => same(one, padding)) ? [padding, tokens.find((one) => same(one, padding))] : [padding + border, tokens.find((one) => same(one, padding + border)) ?? tokens[0]];
      if (!token) continue;
      const shift = value * scale;
      const hap = tokensOf(element, property).some(({ id }) => id === 'pill.room');
      const how = same(token, value) ? '' : same(token, value * 2) ? ' ÷ 2' : hap ? ' + pill.room' : null;
      if (how === null) continue;
      const areas =
        kind === 'padding-inline'
          ? [{ x: box.x, y: box.y, width: shift, height: box.height }, ...(close(px(style.paddingInlineStart), px(style.paddingInlineEnd)) ? [{ x: box.right - shift, y: box.y, width: shift, height: box.height }] : [])]
          : [{ x: box.x, y: box.y, width: box.width, height: shift }, ...(close(px(style.paddingBlockStart), px(style.paddingBlockEnd)) ? [{ x: box.x, y: box.bottom - shift, width: box.width, height: shift }] : [])];
      add(kind, shown(value), token, areas, how, { within: { ...move(box), radius: Math.min(px(style.borderStartStartRadius), size.height / 2) * scale } });
    }

    if (/flex|grid/.test(style.display))
      for (const axis of ['column-gap', 'row-gap'] as const) {
        const gap = px(style.getPropertyValue(axis));
        const token = tokensOf(element, axis).find((one) => same(one, gap));
        if (!token || gap < 2) continue;
        const boxes = [...element.children].filter((child) => visible(child) && getComputedStyle(child).position !== 'absolute').map((child) => child.getBoundingClientRect()).filter((child) => child.width > 1 && child.height > 1);
        const gaps = boxes.flatMap((from) => {
          const next = boxes.find((to) => (axis === 'column-gap' ? close((to.left - from.right) / scale, gap) && to.top < from.bottom && from.top < to.bottom : close((to.top - from.bottom) / scale, gap) && to.left < from.right && from.left < to.right));
          if (!next) return [];
          if (axis === 'column-gap') {
            const [top, bottom] = [Math.min(from.top, next.top), Math.max(from.bottom, next.bottom)];
            return [{ x: from.right, y: top, width: gap * scale, height: bottom - top }];
          }
          const [left, right] = [Math.min(from.left, next.left), Math.max(from.right, next.right)];
          return [{ x: left, y: from.bottom, width: right - left, height: gap * scale }];
        });
        // Yan yana iki parça alttaki aynı parçaya bakar: aynı yer iki kez boyanmaz.
        const once = gaps.filter((one, index) => !gaps.slice(0, index).some((other) => other.x === one.x && other.y === one.y && other.width === one.width && other.height === one.height));
        add('gap', shown(gap), token, once.slice(0, 6));
      }

    // Bitişik parçada köşelerin yarısı düzdür: en yuvarlak köşe okunur.
    const rounded = Math.max(...[style.borderStartStartRadius, style.borderStartEndRadius, style.borderEndStartRadius, style.borderEndEndRadius].map(px));
    const radius = Math.min(rounded, size.height / 2, size.width / 2);
    const drawn = style.overflow !== 'visible' || !clear(style.backgroundColor) || (line.block > 0 && !clear(style.borderTopColor));
    if (radius > 0 && drawn) {
      const tokens = tokensOf(element, 'border-radius').filter(({ type }) => type === 'dimension');
      const token = [(one: TokenMeta) => same(one, radius), (one: TokenMeta) => sizeOf(one) > 999, (one: TokenMeta) => same(one, radius * 2), (one: TokenMeta) => sizeOf(one) > radius].map((fits) => tokens.find(fits)).find(Boolean);
      const half = token !== undefined && !same(token, radius) && close(radius * 2, Math.min(size.width, size.height)) && same(token, radius * 2);
      // Kutu alçaksa köşe token'ındaki sayıya varamaz. Köşesi token'ından büyük kutu ise başka bir kutuyu saran halkadır, ölçü içtekinden okunur.
      const value = !token ? undefined : sizeOf(token) > 999 ? 'Tam yuvarlak' : half || same(token, radius) ? shown(radius) : sizeOf(token) > radius ? `en çok ${shown(sizeOf(token))}` : undefined;
      if (token && value && (size.height >= least || element === root)) add('radius', value, token, [box], half ? ' ÷ 2' : '', { radius: radius * scale });
    }

    for (const pseudo of ['::before', '::after'] as const) {
      const token = tokensOf(element, 'block-size', pseudo).find(({ id }) => id === 'size.touch');
      if (!token) continue;
      const area = getComputedStyle(element, pseudo);
      const [width, height] = [Math.max(px(area.width), size.width) * scale, Math.max(px(area.height), size.height) * scale];
      add('touch', close(width, height) && same(token, width / scale) ? `${shown(width / scale)} kare` : `en az ${shown(sizeOf(token))}`, token, [{ x: box.x + (box.width - width) / 2, y: box.y + (box.height - height) / 2, width, height }]);
    }

    const words = [...element.childNodes].filter((node) => node.nodeType === Node.TEXT_NODE && node.textContent!.trim());
    const field = element.matches('input:not([type=range], [type=checkbox], [type=radio], [type=hidden]), textarea');
    // Saydam yazı (resmin altındaki baş harf) ölçülmez, işareti resmi gösterirdi. Saydam alanın yazısı ise hanelerinde görünür.
    if (field || (words.length && element.checkVisibility({ opacityProperty: true }))) {
      // Sığmayan kelimeyi küçülten iç kutu (`1em`) yazının adını değiştirmez: tipografi token'ı yazan ilk ata aranır. O ata başka bir bileşense yazı da onundur.
      let token: TokenMeta | undefined;
      for (let holder: Element | null = element; holder && !token; holder = holder === root ? null : holder.parentElement) token = written(holder, 'font-size').find(({ type }) => type === 'typography');
      const [now, full] = [px(style.fontSize), token ? fontOf(table.value(token, mode)) * text : 0];
      if (!token || !read.has(token.id) || now > full + 0.75) continue;
      const range = document.createRange();
      if (words.length) {
        range.setStartBefore(words[0]!);
        range.setEndAfter(words.at(-1)!);
      }
      const lines = words.length ? [...range.getClientRects()].filter(({ width }) => width > 1) : [box];
      if (lines.length) add('type', close(now, full) ? shown(now) : `en çok ${shown(full)}`, token, [lines[0]!]);
    }
  }
  return found;
}
