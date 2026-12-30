// Çizilmiş bileşeni okur: kutular, yerleşim, renk, yazı. Hangi değerin hangi token'dan geldiği, token'lara benzersiz değer verilip yeniden okunarak bulunur.
import type { Raw, Tags } from './tip.ts';
import * as icons from '@ds/icons';
import metaJson from '@ds/tokens/meta.json';
import * as library from '@ds/react';
import { artKey } from './cizim-kimligi.ts';
import type { Combo, Value } from './spec.ts';

interface Meta { id: string; type: string; css?: string; layer: string }
export type { Raw, Tags } from './tip.ts';
/** Çizilen bileşen: sahne bunun içini kopya saymaz. */
export const self: { name: string | undefined } = { name: undefined };
/** Yerleşim kutuları: içindekiler okunur, kendileri kopya olmaz. Figma'da karşılıkları auto layout'tur. */
const layout = new Set(['Stack', 'Grid', 'ScrollArea', 'SplitView', 'VisuallyHidden', 'AspectRatio', 'Surface', 'SafeAreaScreen', 'OverlayPreview', 'ButtonGroup', 'Fieldset', 'Form', 'KeyboardAwareForm', 'PagePreview', 'ScreenTransition', 'AppProvider']);
const names = new Map<unknown, string>(Object.entries(library).filter(([name, value]) => /^[A-Z]/.test(name) && typeof value === 'function' && !layout.has(name)).map(([name, value]) => [value, name]));
interface Fiber { type: unknown; tag: number; return: Fiber | null; child: Fiber | null; sibling: Fiber | null; memoizedProps: Record<string, unknown> | null }
const isHost = (fiber: Fiber) => typeof fiber.type === 'string';
const hostsOf = (fiber: Fiber): number => {
  let count = 0;
  for (let kid = fiber.child; kid; kid = kid.sibling) count += isHost(kid) ? 1 : hostsOf(kid);
  return count;
};
/** Bu öğeyi hangi kütüphane bileşeni çizdi? İç içeyse en dıştaki. */
function drawnBy(el: Element): { name: string; props: Combo } | undefined {
  const key = Object.keys(el).find((name) => name.startsWith('__reactFiber$'));
  let fiber = key ? (el as unknown as Record<string, Fiber>)[key]!.return : null;
  let found: { name: string; props: Combo } | undefined;
  for (; fiber && !isHost(fiber) && fiber.tag !== 3 && fiber.tag !== 4; fiber = fiber.return) {
    const name = names.get(fiber.type);
    if (!name) continue;
    if (name === self.name) return undefined;
    if (hostsOf(fiber) === 1) found = { name, props: Object.fromEntries(Object.entries(fiber.memoizedProps ?? {}).filter((entry): entry is [string, Value] => ['string', 'number', 'boolean'].includes(typeof entry[1]))) };
  }
  return found;
}

const pathToIcon = new Map(Object.values(icons as Record<string, unknown>).flatMap((icon) => (icon && typeof icon === 'object' && 'paths' in icon ? [[(icon as { paths: { d: string }[] }).paths.map((p) => p.d).join(), (icon as unknown as { name: string }).name] as const] : [])));
const sides = ['top', 'right', 'bottom', 'left'] as const;
const corners = ['top-left', 'top-right', 'bottom-right', 'bottom-left'] as const;

const number = (map: StylePropertyMapReadOnly, name: string): number | string => {
  const v = map.get(name);
  if (v instanceof CSSUnitValue) return v.unit === 'px' || v.unit === 'number' ? v.value : v.toString();
  return v?.toString() ?? '';
};
/** Sözde öğede `computedStyleMap` yok: 6 basamaklı metin okunur. */
const px = (value: string) => (/^-?[\d.e-]+px$/.test(value) ? parseFloat(value) : value);

function styleOf(el: Element): Raw['s'] {
  const map = el.computedStyleMap();
  const cs = getComputedStyle(el);
  const s: Raw['s'] = {
    display: cs.display, position: cs.position, dir: cs.flexDirection, wrap: cs.flexWrap, main: cs.justifyContent, cross: cs.alignItems, 'align-content': cs.alignContent, 'justify-items': cs.justifyItems, self: cs.alignSelf, grow: cs.flexGrow, basis: cs.flexBasis, shrink: cs.flexShrink,
    overflow: cs.overflowX, clip: cs.clipPath, bg: cs.backgroundColor, color: cs.color, opacity: number(map, 'opacity'), outline: cs.outlineStyle, 'outline-color': cs.outlineColor, align: cs.textAlign,
    transform: cs.transform, ...(cs.aspectRatio === 'auto' ? {} : { ratio: 1 }), z: cs.zIndex, visibility: cs.visibility, 'max-lines': cs.getPropertyValue('-webkit-line-clamp'), deco: cs.textDecorationLine, 'deco-line': px(cs.textDecorationThickness), 'deco-away': px(cs.textUnderlineOffset),
  };
  for (const name of ['row-gap', 'column-gap', 'min-width', 'max-width', 'min-height', 'max-height', 'width', 'height', 'font-size', 'outline-width', 'outline-offset', 'letter-spacing']) s[name] = number(map, name);
  s['font-weight'] = cs.fontWeight;
  s['font-family'] = cs.fontFamily.split(',')[0]!.replaceAll('"', '');
  s['line-height'] = parseFloat(cs.lineHeight);
  for (const side of sides) {
    // `max()` ve yüzde hesaplanmış hâliyle okunur.
    const room = number(map, `padding-${side}`);
    s[`padding-${side}`] = typeof room === 'number' ? room : parseFloat(cs.getPropertyValue(`padding-${side}`));
    s[`margin-${side}`] = number(map, `margin-${side}`);
    s[`border-${side}`] = cs.getPropertyValue(`border-${side}-style`) === 'none' ? 0 : parseFloat(cs.getPropertyValue(`border-${side}-width`));
    s[`border-color-${side}`] = cs.getPropertyValue(`border-${side}-color`);
    s[side] = cs.getPropertyValue(side);
  }
  // Görünmeyen `::before` ayracı (haberin eylemi yazının hizasından başlar): ayrılan en iç paydır.
  const lead = getComputedStyle(el, '::before');
  if (cs.display === 'flex' && cs.flexDirection === 'row' && lead.content === '""' && lead.position === 'static' && /, 0\)$/.test(lead.backgroundColor) && parseFloat(lead.flexBasis) > 0) s['padding-left'] = Number(s['padding-left']) + parseFloat(lead.flexBasis);
  for (const corner of corners) s[`radius-${corner}`] = number(map, `border-${corner}-radius`);
  return s;
}

/** `::before` ve `::after`: zemini görünen sözde öğe bir dikdörtgendir. */
function pseudo(el: Element, which: '::before' | '::after', origin: DOMRect): Raw | undefined {
  const cs = getComputedStyle(el, which);
  if (cs.content === 'none' || cs.content === 'normal' || cs.display === 'none' || cs.visibility === 'hidden') return;
  const ring = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0;
  const line = sides.some((side) => cs.getPropertyValue(`border-${side}-style`) !== 'none' && parseFloat(cs.getPropertyValue(`border-${side}-width`)) > 0);
  if (/^rgba\(.*, 0\)$|^transparent$/.test(cs.backgroundColor) && !line && !ring) return;
  const own = getComputedStyle(el);
  const at = el.getBoundingClientRect();
  const inset = Object.fromEntries(sides.map((side) => [side, parseFloat(cs.getPropertyValue(side)) || 0])) as Record<(typeof sides)[number], number>;
  const edge = (side: string) => parseFloat(own.getPropertyValue(`border-${side}-width`)) || 0;
  const s: Raw['s'] = { display: 'block', position: 'absolute', bg: cs.backgroundColor, opacity: parseFloat(cs.opacity), z: cs.zIndex, outline: cs.outlineStyle, 'outline-color': cs.outlineColor, 'outline-width': px(cs.outlineWidth), 'outline-offset': px(cs.outlineOffset) };
  for (const corner of corners) s[`radius-${corner}`] = px(cs.getPropertyValue(`border-${corner}-radius`)) || 0;
  for (const side of sides) {
    s[`border-${side}`] = cs.getPropertyValue(`border-${side}-style`) === 'none' ? 0 : parseFloat(cs.getPropertyValue(`border-${side}-width`));
    s[`border-color-${side}`] = cs.getPropertyValue(`border-${side}-color`);
  }
  if (!/absolute|fixed/.test(cs.position)) {
    // Akıştaki sözde öğe kendi boyundadır: kabın başında ya da sonunda, çapraz eksende kabın hizasında durur.
    const [w, h] = [parseFloat(cs.width), parseFloat(cs.height)];
    s.position = cs.position;
    s.width = Math.abs(w - at.width) < 0.6 ? '100%' : w;
    s.height = h;
    const column = own.flexDirection === 'column' && own.display.includes('flex');
    const free = own.alignItems === 'center' ? (column ? (at.width - w) / 2 : (at.height - h) / 2) : 0;
    // Sondaki öğe, son çocuğun ardından başlar. Izgarada ikisi aynı hücrededir.
    const last = which === '::after' && own.display.includes('flex') ? el.lastElementChild?.getBoundingClientRect() : undefined;
    const from = last ? (column ? last.bottom - at.top + (parseFloat(own.rowGap) || 0) : last.right - at.left + (parseFloat(own.columnGap) || 0)) : 0;
    return { t: 'box', name: 'bar', box: [at.left - origin.left + (column ? free : from), at.top - origin.top + (column ? from : free), w, h], s: { ...styleOf(el), ...s, display: 'block', width: s.width, height: h, transform: 'none', overflow: 'visible' }, kids: [] };
  }
  // `translateX(-50%)` ile ortalanan çizgi: kaydırması yerine katılır.
  const [, dx = '0', dy = '0'] = /^matrix\(1, 0, 0, 1, ([-\d.e]+), ([-\d.e]+)\)$/.exec(cs.transform) ?? [];
  const x = at.left - origin.left + edge('left') + inset.left + Number(dx);
  const y = at.top - origin.top + edge('top') + inset.top + Number(dy);
  return { t: 'box', name: which.slice(2), box: [x, y, at.width - edge('left') - edge('right') - inset.left - inset.right, at.height - edge('top') - edge('bottom') - inset.top - inset.bottom], s, kids: [] };
}

const nameOf = (el: Element) => [...el.classList].find((name) => name.includes('__'))?.split('__')[1] ?? [...el.classList].find((name) => name.startsWith('ds-'))?.slice(3) ?? el.tagName.toLowerCase();
const hasPaint = (s: Raw['s']) => !/^rgba\(.*, 0\)$/.test(String(s.bg)) || sides.some((side) => Number(s[`border-${side}`]) > 0) || sides.some((side) => Number(s[`padding-${side}`]) > 0);
/** Yalnızca yazıdan oluşan öğe: içindeki parçalar da satır içidir. */
const isText = (el: Element): boolean => el.textContent.replace(/\u2060/g, '').trim() !== '' && [...el.children].every((child) => !(child instanceof SVGElement) && !child.matches('[data-figma-slot], img, .ds-art') && getComputedStyle(child).display.startsWith('inline') && !hasPaint(styleOf(child)) && isText(child));

/** Belge sayfasında cümlenin parçası: yazı, içindeki kod ya da bağlantı. Cümle Figma'da tek yazıdır, parça parça konunca satırlar üst üste biner. */
const inPhrase = (node: Node): boolean => node.nodeType === Node.TEXT_NODE || (node instanceof Element && !(node instanceof SVGElement) && !node.matches('.figma-no, img') && getComputedStyle(node).display === 'inline' && [...node.childNodes].every(inPhrase));
function phraseOf(nodes: Node[]): { text: string; codes: [number, number][] } | undefined {
  let text = '';
  let parts = 0;
  const codes: [number, number][] = [];
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const next = node.textContent!.replace(/\u2060/g, '').replace(/\s+/g, ' ');
      text += !text || text.endsWith(' ') ? next.trimStart() : next;
      if (next.trim()) parts++;
      return;
    }
    const from = text.length;
    node.childNodes.forEach(walk);
    if ((node as Element).matches('code') && text.length > from) codes.push([from, text.length]);
  };
  nodes.forEach(walk);
  return parts > 1 ? { text: text.trimEnd(), codes } : undefined;
}

const iconOf = (svg: Element) => pathToIcon.get([...svg.querySelectorAll('path')].map((p) => p.getAttribute('d')).join());
/** Aynı yol bir yerde dolu damga, başka yerde kesik çizgili boş yerdir: çizgisi olan ayrı şekildir. */
const lineOf = (svg: Element) => {
  const [path, more] = svg.querySelectorAll('path[d]');
  const s = path && !more && getComputedStyle(path);
  return !s || s.fill !== 'none' || s.stroke === 'none' ? '' : s.strokeDasharray === 'none' ? '-cizgi' : '-kesik';
};
/** Çizimin kimliği: ilk yolunun rakamları. */
/** Tek yolun üstüne daire konan şekil (damganın gövdesi), aynı yolun yalın hâlinden ayrı durur. */
const roundOf = (svg: Element) => (svg.querySelectorAll('path[d]').length === 1 && svg.querySelector('circle') ? '-daire' : '');
const artOf = (svg: Element) => {
  const key = artKey([...svg.querySelectorAll('path[d]')].map((path) => path.getAttribute('d')!), svg.querySelector('filter') !== null) + lineOf(svg) + roundOf(svg);
  if (!drawings.has(key)) drawings.set(key, drawingOf(svg));
  return key;
};
/** Sayfada görülen çizimler, renkleri yazılmış olarak: dosyası olmayan şekil buradan aktarılır. */
export const drawings = new Map<string, string>();
const shapes = 'path, circle, rect, ellipse, polygon, polyline, line';
const paintsOf = (svg: Element) => [...new Set([...svg.querySelectorAll(shapes)].filter((shape) => !shape.closest('defs, clipPath, mask')).flatMap((shape) => [getComputedStyle(shape).fill, getComputedStyle(shape).stroke]).filter((color) => color !== 'none' && !/^rgba\(.*, 0\)$/.test(color)))];
function drawingOf(svg: Element): string {
  const copy = svg.cloneNode(true) as Element;
  const own = [...svg.querySelectorAll(shapes)];
  [...copy.querySelectorAll(shapes)].forEach((shape, i) => {
    const cs = getComputedStyle(own[i]!);
    for (const name of ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'fill-rule', 'stroke-dasharray']) shape.setAttribute(name, cs.getPropertyValue(name));
    // Çizgisi büyümeyen şekil: ekrandaki kalınlık çizimin kendi ölçüsüne çevrilir.
    if (cs.getPropertyValue('vector-effect') === 'non-scaling-stroke' && svg instanceof SVGSVGElement && svg.viewBox.baseVal.width) {
      const scale = svg.viewBox.baseVal.width / parseFloat(getComputedStyle(svg).width);
      for (const name of ['stroke-width', 'stroke-dasharray']) shape.setAttribute(name, (shape.getAttribute(name) ?? '').replace(/[\d.]+/g, (x) => String(+(Number(x) * scale).toFixed(3))));
    }
    for (const name of ['class', 'style', 'vector-effect']) shape.removeAttribute(name);
  });
  const { width, height } = svg.getBoundingClientRect();
  for (const name of ['class', 'style', 'aria-hidden', 'focusable']) copy.removeAttribute(name);
  if (!copy.hasAttribute('viewBox')) copy.setAttribute('viewBox', `0 0 ${width} ${height}`);
  copy.setAttribute('width', String(width));
  copy.setAttribute('height', String(height));
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  return copy.outerHTML;
}

/** Vite küçük çizim dosyasını adrese gömer (`data:image/svg+xml`): adı yoktur, yollarından tanınır. */
function inlined(img: HTMLImageElement): string | undefined {
  if (!img.src.startsWith('data:image/svg+xml')) return undefined;
  const [head, body] = [img.src.slice(0, img.src.indexOf(',')), img.src.slice(img.src.indexOf(',') + 1)];
  const svg = new DOMParser().parseFromString(head.endsWith(';base64') ? new TextDecoder().decode(Uint8Array.from(atob(body), (c) => c.charCodeAt(0))) : decodeURIComponent(body), 'image/svg+xml').documentElement;
  const key = artKey([...svg.querySelectorAll('path[d]')].map((path) => path.getAttribute('d')!), svg.querySelector('filter') !== null);
  const { width, height } = img.getBoundingClientRect();
  svg.setAttribute('width', String(width));
  svg.setAttribute('height', String(height));
  if (!drawings.has(key)) drawings.set(key, svg.outerHTML);
  return key;
}

/** Kısa yazıda iki ayrı biçim (etiket ve yanındaki "optional"): Figma'da yan yana iki yazı olur, etiket düzenlenebilir kalır. */
function mixed(el: Element): boolean {
  const own = getComputedStyle(el);
  if (el.textContent!.length > 48) return false;
  return [...el.children].some((child) => {
    const cs = getComputedStyle(child);
    return !child.matches('code') && child.textContent!.trim() !== '' && (cs.fontSize !== own.fontSize || cs.fontWeight !== own.fontWeight || cs.color !== own.color);
  });
}
/** Yazının kendi eni: kutusu gerilmiş olabilir. */
const paper = document.createElement('canvas').getContext('2d')!;
/** Alanın içindeki yazının kendi eni: alan yazısından geniştir. */
function valueInk(el: Element, text: string): number {
  const { fontStyle, fontWeight, fontSize, fontFamily } = getComputedStyle(el);
  paper.font = `${fontStyle} ${fontWeight} ${fontSize} ${fontFamily}`;
  return +paper.measureText(text).width.toFixed(2);
}
/** Baştaki ve sondaki boşluk yazıya değil aralığa sayılır. */
function rangeOf(node: Node): Range {
  const range = document.createRange();
  range.selectNodeContents(node);
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  const parts: Text[] = [];
  while (walker.nextNode()) if (walker.currentNode.textContent!.trim()) parts.push(walker.currentNode as Text);
  const [first, last] = [parts[0], parts.at(-1)];
  if (first && last) {
    range.setStart(first, first.data.length - first.data.trimStart().length);
    range.setEnd(last, last.data.trimEnd().length);
  }
  return range;
}
function inkOf(node: Node): number {
  return +rangeOf(node).getBoundingClientRect().width.toFixed(2);
}
/** Çizimin kökü: verilen öğe ya da ilk görünen. Kimi bileşen başa görünmeyen bir şablon koyar. */
export const rootOf = (frame: Element | null, selector?: string): Element | null | undefined => (selector ? frame?.querySelector(selector) : [...(frame?.children ?? [])].find((el) => getComputedStyle(el).display !== 'none' && !el.matches('.ds-hidden, template')));

/** `rotate` ile verilen eğim, derece. */
const tiltOf = (el: Element) => parseFloat(getComputedStyle(el).rotate) || 0;
export function read(el: Element, origin = el.getBoundingClientRect(), opened = false, above = 0): Raw | undefined {
  const tilt = above + tiltOf(el);
  const seen = el.getBoundingClientRect();
  // Eğik öğenin ekrandaki kutusu büyür: kendi boyu ve aynı orta nokta yazılır.
  const [wide, tall] = tilt === 0 ? [seen.width, seen.height] : el instanceof HTMLElement ? [el.offsetWidth, el.offsetHeight] : [parseFloat(getComputedStyle(el).width), parseFloat(getComputedStyle(el).height)];
  const at = tilt === 0 ? seen : new DOMRect(seen.left + (seen.width - wide) / 2, seen.top + (seen.height - tall) / 2, wide, tall);
  const s = styleOf(el);
  if (s.display === 'none' || el.matches('.ds-hidden, script, style') || s.visibility === 'hidden') return;
  const box: Raw['box'] = [at.left - origin.left, at.top - origin.top, at.width, at.height];
  // Kapalı panel (`hidden="until-found"`): kutusu durur, içi çizilmez.
  if (getComputedStyle(el).contentVisibility === 'hidden') return { t: 'box', name: nameOf(el), box, s, kids: [] };
  const slot = el.getAttribute('data-figma-slot');
  if (slot) return { t: 'slot', name: slot, of: slot, box, s, kids: [] };
  if (!opened && el instanceof HTMLElement && el.parentElement && !(self.name && el.parentElement.matches('[data-case], [data-figma-pass]'))) {
    const by = drawnBy(el);
    // Kopya olup olamayacağına çevirici karar verir: içi de yazılır.
    if (by) return { t: 'copy', name: nameOf(el), of: by.name, props: by.props, data: { ...el.dataset } as Record<string, string>, ...(el.currentCSSZoom === 1 ? {} : { zoom: el.currentCSSZoom }), box, s, kids: [read(el, origin, true, above)!] };
  }
  // Oranı kutusundan başka olan çizim ezilmez: kutunun ortasında kendi oranıyla durur.
  const view = el instanceof SVGSVGElement && !iconOf(el) && el.viewBox.baseVal;
  if (view && view.width && box[3] > 1 && !opened && !/none|slice/.test(el.getAttribute('preserveAspectRatio') ?? '') && !/matrix/.test(String(s.transform)) && Math.abs(view.width / view.height / (box[2] / box[3]) - 1) > 0.03) {
    const scale = Math.min(box[2] / view.width, box[3] / view.height);
    const [w, h] = [view.width * scale, view.height * scale];
    const art = read(el, origin, true, above);
    if (art) {
      const { width: _w, height: _h, ...own } = art.s;
      const inner: Raw = { ...art, box: [box[0] + (box[2] - w) / 2, box[1] + (box[3] - h) / 2, w, h], s: { ...own, position: 'static', opacity: 1 } };
      return { t: 'box', name: 'frame', box, s: { ...s, display: 'flex', dir: 'row', main: 'center', cross: 'center' }, kids: [inner] };
    }
  }
  // Soldan yüzdeyle kesilen kutu (açık ve koyu karşılaştırması): Figma'da dar ve kesen bir kutu, içi yerinde durur.
  const aside = /^inset\(0(?:px|%)? 0(?:px|%)? 0(?:px|%)? ([\d.]+)%\)$/.exec(String(s.clip));
  const cut = /^inset\(.* ([\d.]+)px\)$/.exec(String(s.clip));
  if (cut) {
    // Alttan kesilen kutu: Figma'da boyu kısalır, taşanı gizler.
    box[3] -= Number(cut[1]);
    s.overflow = 'hidden';
    s.height = box[3];
  }
  if (el instanceof SVGElement) {
    const icon = iconOf(el);
    if (icon) {
      // Rengi çizginin kendisi söyler: yıldız `color` değil `fill` ile boyanır.
      const drawn = getComputedStyle(el.querySelector('path') ?? el).fill;
      if (drawn.startsWith('rgb')) s.color = drawn;
      // Çeyrek ve yarım dönüş: açılınca yukarı bakan ok.
      const [, a, b] = /^matrix\(([-\d.e]+), ([-\d.e]+)/.exec(String(s.transform)) ?? [];
      const turn = a && Math.hypot(Number(a), Number(b)) > 0.99 ? Math.round((Math.atan2(Number(b), Number(a)) * 180) / Math.PI) + tilt : tilt;
      return { t: 'icon', name: 'icon', of: icon, box, s, kids: [], ...(turn && (tilt !== 0 || turn % 90 === 0) ? { turn: +turn.toFixed(3) } : {}) };
    }
    const full = el.querySelector('.ds-emblem__full');
    const base = el.querySelector('.ds-emblem__base path');
    if (full ?? base) s.color = getComputedStyle((full ?? base)!).fill;
    const [, a, b] = /^matrix\(([-\d.e]+), ([-\d.e]+)/.exec(String(s.transform)) ?? [];
    const own = a ? (Math.atan2(Number(b), Number(a)) * 180) / Math.PI : 0;
    const turn = own + tilt;
    if (own) {
      // Dönmüş çizimin kutusu büyür: kendi boyu ve aynı orta nokta yazılır.
      const [w, h] = [parseFloat(getComputedStyle(el).width), parseFloat(getComputedStyle(el).height)];
      box.splice(0, 4, box[0] + (box[2] - w) / 2, box[1] + (box[3] - h) / 2, w, h);
    }
    // Tek renkli çizimin rengi token'dan gelir.
    const [paint, another] = paintsOf(el);
    s.paint = another ? '' : (paint ?? '');
    // İki üç renkli küçük şekil (logo yazısı, yıldız, balonun ucu): renkleri sırasıyla.
    const several = paintsOf(el);
    if (another && several.length <= 3) s.dyes = several.join('|');
    const spinner = el.closest('.ds-spinner');
    return { t: 'art', name: nameOf(el), of: spinner ? `emblem-loading/${spinner.getAttribute('data-tone')}` : el.classList.contains('ds-emblem') ? 'emblem-flat' : artOf(el), box, s, kids: [], ...(turn ? { turn } : {}) };
  }
  if (el instanceof HTMLVideoElement && el.poster) return { t: 'art', name: 'poster', of: `foto:${el.poster.split('/').at(-1)!.split('?')[0]!}`, box, s, kids: [] };
  if (el instanceof HTMLImageElement) {
    // Belgenin sunduğu çizim dosyası Figma'da kendi adıyla durur: `cizim/stamp/london.svg` → `stamp/london`, duran hareket karesi → `tofy/hello`.
    const [, kind, file] = /\/(?:cizim|hareket)\/(?:.*\/)?([\w-]+)\/([\w-]+)\.svg/.exec(el.src) ?? [];
    return { t: 'art', name: nameOf(el), of: kind ? `${kind === 'still' ? 'tofy' : kind === 'pose' ? 'tofy-pose' : kind}/${file}` : inlined(el) ?? `foto:${el.src.split('/').at(-1)!.split('?')[0]!}`, box, s, kids: [] };
  }
  if ((el instanceof HTMLInputElement && !/^(checkbox|radio|range|file|hidden|button|submit)$/.test(el.type)) || el instanceof HTMLTextAreaElement) {
    // Alanın yazısı bir düğüm değildir: değeri, yoksa ipucu okunur.
    const shown = el.value || el.placeholder;
    if (el.value === '') {
      const hint = getComputedStyle(el, '::placeholder');
      s.color = hint.color;
      // Biçim örneği dar alanda değerden küçük yazılabilir.
      const size = parseFloat(hint.fontSize);
      if (Math.abs(size - Number(s['font-size'])) > 0.1) {
        s['line-height'] = (Number(s['line-height']) * size) / Number(s['font-size']);
        s['font-size'] = size;
      }
    }
    const inner: Raw['box'] = [box[0] + Number(s['padding-left']) + Number(s['border-left']), box[1] + Number(s['padding-top']) + Number(s['border-top']), box[2] - Number(s['padding-left']) - Number(s['padding-right']) - Number(s['border-left']) - Number(s['border-right']), Number(s['line-height'])];
    const line: Raw[] = shown ? [{ t: 'text', name: 'value', box: [inner[0], inner[1] + (el instanceof HTMLInputElement ? (box[3] - Number(s['padding-top']) - Number(s['padding-bottom']) - inner[3]) / 2 : 0), inner[2], inner[3]], s: { ...s, position: 'static', opacity: 1, 'max-width': 'none', 'max-lines': '1' }, kids: [], ...(el instanceof HTMLInputElement && { ink: valueInk(el, el.type === 'password' ? '•'.repeat(shown.length) : shown) * (Number(s['font-size']) / parseFloat(getComputedStyle(el).fontSize)) }), text: el instanceof HTMLInputElement && el.type === 'password' ? '•'.repeat(shown.length) : shown }] : [];
    return { t: 'box', name: nameOf(el), box, s: { ...s, display: 'flex', dir: 'row', cross: el instanceof HTMLInputElement ? 'center' : 'start' }, kids: line };
  }
  if (s.display === 'inline' && isText(el)) {
    const own = rangeOf(el).getBoundingClientRect();
    const rows = new Set([...rangeOf(el).getClientRects()].map((r) => Math.round(r.top / 4))).size;
    if (rows === 1) [box[0], box[2]] = [own.left - origin.left, own.width];
    // Satır içi öğenin kutusu harfin boyudur, satırın değil.
    const line = Number(s['line-height']);
    if (line && Math.abs(box[3] - rows * line) > 0.6) [box[1], box[3]] = [box[1] + box[3] / 2 - (rows * line) / 2, rows * line];
  }
  if (isText(el) && !mixed(el) && !hasPaint(s) && !/flex|grid/.test(String(s.display))) {
    // Bütün yazı tek bir bağlantıysa çizgisi ve rengi de yazınındır.
    const [only] = el.children;
    if (only?.matches('a') && el.children.length === 1 && only.textContent!.trim() === el.textContent.trim()) {
      const link = styleOf(only);
      for (const name of ['deco', 'deco-line', 'deco-away', 'color', 'font-weight']) s[name] = link[name]!;
    }
    return { t: 'text', name: nameOf(el), box, s, kids: [], text: el.textContent.replace(/\s+/g, ' ').trim(), ink: inkOf(el) };
  }
  const kids: Raw[] = [];
  // `display: contents` kutu değildir: içindekiler üsttekinin çocuğudur.
  const nodesOf = (parent: Element): ChildNode[] => [...parent.childNodes].flatMap((node) => (node instanceof Element && getComputedStyle(node).display === 'contents' ? nodesOf(node) : [node]));
  // Kod bloğu tek yazıdır: Figma'da seçilip kopyalanır, sözcük sözcük bölünmez.
  const code = el.matches('pre') && [...el.querySelectorAll('.line')];
  if (code && code.length) {
    const range = document.createRange();
    range.setStartBefore(code[0]!);
    range.setEndAfter(code.at(-1)!);
    const seen = range.getBoundingClientRect();
    const own = getComputedStyle(el);
    const wide = el.clientWidth - parseFloat(own.paddingLeft) - parseFloat(own.paddingRight);
    kids.push({ t: 'text', name: 'kod', box: [seen.left - origin.left, seen.top - origin.top, wide, seen.height], s: { ...styleOf(code[0]!), position: 'static' }, kids: [], text: code.map((line) => line.textContent!.replace(/\n$/, '')).join('\n'), ink: wide });
  }
  const queue = code && code.length ? [] : nodesOf(el);
  const page = el.closest('.figma-page') !== null;
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i]!;
    if (page && inPhrase(node)) {
      let end = i;
      while (end + 1 < queue.length && inPhrase(queue[end + 1]!)) end++;
      const group = queue.slice(i, end + 1);
      const phrase = phraseOf(group);
      if (phrase) {
        const range = document.createRange();
        range.setStartBefore(group[0]!);
        range.setEndAfter(group.at(-1)!);
        const r = range.getBoundingClientRect();
        const line = Number(s['line-height']) || r.height;
        const rows = Math.max(1, Math.round(r.height / line));
        const own = getComputedStyle(el);
        const room = el.clientWidth - parseFloat(own.paddingLeft) - parseFloat(own.paddingRight);
        kids.push({ t: 'text', name: 'text', box: [r.left - origin.left, r.top + r.height / 2 - (rows * line) / 2 - origin.top, rows > 1 && room > 0 ? Math.max(room, r.width) : r.width, rows * line], s: { ...s, position: 'static', opacity: 1, 'max-width': 'none' }, kids: [], ...phrase });
        i = end;
        continue;
      }
    }
    if (node instanceof Element) {
      const kid = read(node, origin, false, tilt);
      if (kid) kids.push(kid);
    } else if (node.nodeType === Node.TEXT_NODE && node.textContent!.replace(/\u2060/g, '').trim()) {
      const range = document.createRange();
      // Baştaki ve sondaki boşluk yazıya değil aralığa sayılır.
      const whole = node.textContent!;
      range.setStart(node, whole.length - whole.trimStart().length);
      range.setEnd(node, whole.trimEnd().length);
      const r = range.getBoundingClientRect();
      const top = r.top + r.height / 2;
      const line = Number(s['line-height']) || r.height;
      // Harf kutusu satırdan uzun ya da kısa olabilir: yazının boyu satır sayısıdır.
      const rows = Math.max(1, Math.round(r.height / line));
      kids.push({ t: 'text', name: 'text', box: [r.left - origin.left, top - (rows * line) / 2 - origin.top, r.width, rows * line], s: { ...s, position: 'static', opacity: 1, 'max-width': 'none' }, kids: [], text: node.textContent!.replace(/\s+/g, ' ').trim() });
    }
  }
  if (aside) {
    const off = (box[2] * Number(aside[1])) / 100;
    box[0] += off;
    box[2] -= off;
    s.overflow = 'hidden';
    s.width = box[2];
    s.left = `${off}px`;
    for (const kid of kids) kid.s.position = 'absolute';
  }
  const [before, after] = [pseudo(el, '::before', origin), pseudo(el, '::after', origin)];
  if (before) kids.unshift(before);
  if (after) kids.push(after);
  const theme = el.hasAttribute('data-lit') ? 'light' : el.hasAttribute('data-figma-locked') ? /^(light|dark)$/.exec(el.getAttribute('data-theme') ?? '')?.[0] : undefined;
  return { t: 'box', name: nameOf(el), box, s, kids, ...(theme ? { theme } : {}) };
}

const meta = metaJson as unknown as Meta[];
const known = meta.filter((t): t is Meta & { css: string } => t.css !== undefined);
/**
 * Her token'a benzersiz bir değer verir ve hangisine ne verdiğini döndürür.
 * `fine`: ölçüye gözle görülmeyecek bir pay eklenir, yerleşim aynı kalır. `coarse`: ölçü bambaşka bir tam sayıdır; kenar kalınlığı tarayıcıda tam piksele yuvarlandığı için yalnızca böyle okunur.
 */
/** Token'ları yeniden bildiren yerler: sonuç kartı her temada ışıklıdır (`data-lit`), ters zemin kendi temasını taşır. */
const scopesOf = (scope: HTMLElement) => [scope, ...scope.querySelectorAll<HTMLElement>('[data-theme], [data-contrast], [data-audience], [data-lit], [data-lit] > *')];
export function tag(scope: HTMLElement, mode: 'fine' | 'other' | 'coarse'): Tags {
  const now = getComputedStyle(scope);
  const tags: Tags = { color: {}, size: {}, number: {}, font: {}, real: {} };
  const root = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const writes: [string, string][] = [];
  known.forEach(({ id, css, type }, i) => {
    const text = now.getPropertyValue(css).trim();
    if (!text) return;
    // İkinci turda sıra başkadır: iki turda da aynı token'ı gösteren eşleşme rastlantı değildir.
    const n = mode === 'other' ? ((i * 1009) % 2287) + 1 : i + 1;
    if (type === 'color') {
      const c = `rgb(${(n * 7919) % 256}, ${(n >> 8) & 255}, ${n & 255})`;
      tags.color[c] = id;
      writes.push([css, c]);
    } else if (type === 'dimension') {
      const real = /^-?[\d.]+px$/.test(text) ? parseFloat(text) : /^-?[\d.]+rem$/.test(text) ? parseFloat(text) * root : undefined;
      if (real === undefined) return;
      const value = mode === 'coarse' ? 100 + n : real + n * 0.0004;
      tags.size[id] = value;
      tags.real[id] = real;
      writes.push([css, `${value}px`]);
    } else if (type === 'number' && /^-?[\d.]+$/.test(text)) {
      const value = parseFloat(text) - n * 0.000002;
      tags.number[id] = value;
      tags.real[id] = parseFloat(text);
      writes.push([css, String(value)]);
    } else if (type === 'typography') {
      const [whole, size, unit] = /([\d.]+)(rem|px)\//.exec(text) ?? [];
      if (!whole) return;
      const value = parseFloat(size!) * (unit === 'rem' ? root : 1) + n * 0.0004;
      tags.font[id] = value;
      writes.push([css, text.replace(whole, `${value}px/`)]);
    }
  });
  for (const part of scopesOf(scope)) for (const [css, value] of writes) part.style.setProperty(css, value, 'important');
  return tags;
}
export function untag(scope: HTMLElement): void {
  for (const part of scopesOf(scope)) for (const { css } of known) part.style.removeProperty(css);
}
