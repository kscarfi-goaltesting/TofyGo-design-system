// Çizilmiş bileşeni okur: kutular, yerleşim, renk, yazı. Hangi değerin hangi token'dan geldiği, token'lara benzersiz değer verilip yeniden okunarak bulunur.
import * as icons from '@ds/icons';
import metaJson from '@ds/tokens/meta.json';
import type { Combo, FigmaSpec } from './spec.ts';

interface Meta { id: string; type: string; css?: string; layer: string }
export interface Raw {
  /** Kutu mu, yazı mı, ikon mu, çizim mi, slot mu */
  t: 'box' | 'text' | 'icon' | 'art' | 'slot' | 'copy';
  name: string;
  /** x, y, en, boy; kendi kökünün sol üstüne göre */
  box: [number, number, number, number];
  s: Record<string, string | number>;
  kids: Raw[];
  text?: string;
  of?: string;
  /** Çizimin açısı, derece */
  turn?: number;
  /** Kendi temasını taşıyan öğe */
  theme?: string;
  /** Kopyanın özellikleri */
  props?: Combo;
  texts?: Record<string, string>;
  icons?: Record<string, string>;
  arts?: Record<string, string>;
}
/** Figma'da kurulu bileşenler ve tanımları. */
export const copies = new Map<string, FigmaSpec>();
const classOf = (name: string) => `ds-${name.replace(/(?<!^)([A-Z])/g, '-$1').toLowerCase()}`;

const pathToIcon = new Map(Object.values(icons as Record<string, unknown>).flatMap((icon) => (icon && typeof icon === 'object' && 'paths' in icon ? [[(icon as { paths: { d: string }[] }).paths.map((p) => p.d).join(), (icon as { name: string }).name] as const] : [])));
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
    display: cs.display, position: cs.position, dir: cs.flexDirection, wrap: cs.flexWrap, main: cs.justifyContent, cross: cs.alignItems, 'align-content': cs.alignContent, 'justify-items': cs.justifyItems, self: cs.alignSelf, grow: cs.flexGrow, shrink: cs.flexShrink,
    overflow: cs.overflowX, clip: cs.clipPath, bg: cs.backgroundColor, color: cs.color, opacity: number(map, 'opacity'), outline: cs.outlineStyle, 'outline-color': cs.outlineColor, align: cs.textAlign,
    transform: cs.transform, z: cs.zIndex, visibility: cs.visibility, 'max-lines': cs.getPropertyValue('-webkit-line-clamp'), deco: cs.textDecorationLine,
  };
  for (const name of ['row-gap', 'column-gap', 'min-width', 'max-width', 'min-height', 'max-height', 'width', 'height', 'font-size', 'outline-width', 'outline-offset', 'letter-spacing']) s[name] = number(map, name);
  s['font-weight'] = cs.fontWeight;
  s['font-family'] = cs.fontFamily.split(',')[0]!.replaceAll('"', '');
  s['line-height'] = parseFloat(cs.lineHeight);
  for (const side of sides) {
    s[`padding-${side}`] = number(map, `padding-${side}`);
    s[`margin-${side}`] = number(map, `margin-${side}`);
    s[`border-${side}`] = cs.getPropertyValue(`border-${side}-style`) === 'none' ? 0 : parseFloat(cs.getPropertyValue(`border-${side}-width`));
    s[`border-color-${side}`] = cs.getPropertyValue(`border-${side}-color`);
    s[side] = cs.getPropertyValue(side);
  }
  for (const corner of corners) s[`radius-${corner}`] = number(map, `border-${corner}-radius`);
  return s;
}

/** `::before` ve `::after`: zemini görünen sözde öğe bir dikdörtgendir. */
function pseudo(el: Element, which: '::before' | '::after', origin: DOMRect): Raw | undefined {
  const cs = getComputedStyle(el, which);
  if (cs.content === 'none' || cs.content === 'normal' || cs.display === 'none' || cs.visibility === 'hidden') return;
  const line = sides.some((side) => cs.getPropertyValue(`border-${side}-style`) !== 'none' && parseFloat(cs.getPropertyValue(`border-${side}-width`)) > 0);
  if (/, 0\)$|^transparent$/.test(cs.backgroundColor) && !line) return;
  const own = getComputedStyle(el);
  const at = el.getBoundingClientRect();
  const inset = Object.fromEntries(sides.map((side) => [side, parseFloat(cs.getPropertyValue(side)) || 0])) as Record<(typeof sides)[number], number>;
  const edge = (side: string) => parseFloat(own.getPropertyValue(`border-${side}-width`)) || 0;
  const s: Raw['s'] = { display: 'block', position: 'absolute', bg: cs.backgroundColor, opacity: parseFloat(cs.opacity), z: cs.zIndex };
  for (const corner of corners) s[`radius-${corner}`] = px(cs.getPropertyValue(`border-${corner}-radius`)) || 0;
  for (const side of sides) {
    s[`border-${side}`] = cs.getPropertyValue(`border-${side}-style`) === 'none' ? 0 : parseFloat(cs.getPropertyValue(`border-${side}-width`));
    s[`border-color-${side}`] = cs.getPropertyValue(`border-${side}-color`);
  }
  const x = at.left - origin.left + edge('left') + inset.left;
  const y = at.top - origin.top + edge('top') + inset.top;
  return { t: 'box', name: which.slice(2), box: [x, y, at.width - edge('left') - edge('right') - inset.left - inset.right, at.height - edge('top') - edge('bottom') - inset.top - inset.bottom], s, kids: [] };
}

const nameOf = (el: Element) => [...el.classList].find((name) => name.includes('__'))?.split('__')[1] ?? [...el.classList].find((name) => name.startsWith('ds-'))?.slice(3) ?? el.tagName.toLowerCase();
const hasPaint = (s: Raw['s']) => !/, 0\)$/.test(String(s.bg)) || sides.some((side) => Number(s[`border-${side}`]) > 0) || sides.some((side) => Number(s[`padding-${side}`]) > 0);
/** Yalnızca yazıdan oluşan öğe: içindeki parçalar da satır içidir. */
const isText = (el: Element): boolean => el.textContent.trim() !== '' && [...el.children].every((child) => !(child instanceof SVGElement) && !child.matches('[data-figma-slot], img, .ds-art') && getComputedStyle(child).display.startsWith('inline') && !hasPaint(styleOf(child)) && isText(child));

const iconOf = (svg: Element) => pathToIcon.get([...svg.querySelectorAll('path')].map((p) => p.getAttribute('d')).join());
/** Çizimin kimliği: ilk yolunun rakamları. */
const artOf = (svg: Element) => `d:${(svg.querySelector('path[d]')?.getAttribute('d') ?? '').replace(/[^\d]/g, '').slice(0, 80)}`;
function copyOf(el: HTMLElement, name: string, { axes = {}, text = {}, icons = {}, arts = {}, width, copy }: FigmaSpec): Pick<Raw, 'of' | 'props' | 'texts' | 'icons' | 'arts'> {
  const own = copy?.(el);
  const props = Object.fromEntries(Object.entries(axes).map(([key, values]) => {
    const now = el.dataset[key];
    if (typeof values[0] === 'boolean') return [key, now !== undefined && now !== 'false'];
    return [key, values.find((value) => String(value) === now) ?? values[0]!];
  }));
  // Dar ve geniş hâli olan bileşen: enine sığan en geniş hâl.
  const kap = typeof width === 'object' ? Object.entries(width).sort(([, a], [, b]) => b - a) : [];
  if (kap.length) props.kap = (kap.find(([, room]) => room <= el.getBoundingClientRect().width + 1) ?? kap.at(-1)!)[0];
  const drawn = [...el.querySelectorAll('.ds-art svg')].map(artOf);
  const [first] = Object.keys(text);
  const shown = [...el.querySelectorAll('svg')].map(iconOf).filter((x) => x !== undefined);
  return { of: name, props: { ...props, ...own?.props }, texts: own?.text ?? (first ? { [first]: (el as HTMLElement).innerText.replace(/\s+/g, ' ').trim() } : {}), icons: Object.fromEntries(Object.keys(icons).flatMap((key, i) => (shown[i] ? [[key, shown[i]]] : []))), arts: Object.fromEntries(Object.keys(arts).flatMap((key, i) => (drawn[i] ? [[key, drawn[i]]] : []))) };
}

export function read(el: Element, origin = el.getBoundingClientRect()): Raw | undefined {
  const at = el.getBoundingClientRect();
  const s = styleOf(el);
  if (s.display === 'none' || el.matches('.ds-hidden, script, style') || s.visibility === 'hidden') return;
  const box: Raw['box'] = [at.left - origin.left, at.top - origin.top, at.width, at.height];
  const slot = el.getAttribute('data-figma-slot');
  if (slot) return { t: 'slot', name: slot, of: slot, box, s, kids: [] };
  if (el instanceof HTMLElement && el.parentElement && !el.parentElement.hasAttribute('data-case'))
    for (const [name, spec] of copies) if (el.classList.contains(classOf(name))) return { t: 'copy', name: nameOf(el), box, s, ...copyOf(el, name, spec), kids: Object.entries(spec.slotIn ?? {}).flatMap(([key, selector]) => {
        const inside = selector === '' ? el : el.querySelector(selector);
        const own = inside && read(inside, origin);
        return own?.t === 'box' && own.kids.length ? [{ ...own, name: key }] : [];
      }) };
  const cut = /^inset\(.* ([\d.]+)px\)$/.exec(String(s.clip));
  if (cut) {
    // Alttan kesilen kutu: Figma'da boyu kısalır, taşanı gizler.
    box[3] -= Number(cut[1]);
    s.overflow = 'hidden';
    s.height = box[3];
  }
  if (el instanceof SVGElement) {
    const icon = iconOf(el);
    if (icon) return { t: 'icon', name: 'icon', of: icon, box, s, kids: [] };
    const full = el.querySelector('.ds-emblem__full');
    const base = el.querySelector('.ds-emblem__base path');
    if (full ?? base) s.color = getComputedStyle((full ?? base)!).fill;
    const [, a, b] = /^matrix\(([-\d.e]+), ([-\d.e]+)/.exec(String(s.transform)) ?? [];
    const turn = a ? (Math.atan2(Number(b), Number(a)) * 180) / Math.PI : 0;
    if (turn) {
      // Dönmüş çizimin kutusu büyür: kendi boyu ve aynı orta nokta yazılır.
      const [w, h] = [parseFloat(getComputedStyle(el).width), parseFloat(getComputedStyle(el).height)];
      box.splice(0, 4, box[0] + (box[2] - w) / 2, box[1] + (box[3] - h) / 2, w, h);
    }
    const spinner = el.closest('.ds-spinner');
    return { t: 'art', name: nameOf(el), of: spinner ? `emblem-loading/${spinner.getAttribute('data-tone')}` : el.classList.contains('ds-emblem') ? 'emblem-flat' : artOf(el), box, s, kids: [], ...(turn ? { turn } : {}) };
  }
  if (el instanceof HTMLImageElement) return { t: 'art', name: nameOf(el), of: el.src, box, s, kids: [] };
  if (isText(el) && !hasPaint(s) && !/flex|grid/.test(String(s.display))) return { t: 'text', name: nameOf(el), box, s, kids: [], text: el.textContent.replace(/\s+/g, ' ').trim() };
  const kids: Raw[] = [];
  // `display: contents` kutu değildir: içindekiler üsttekinin çocuğudur.
  const nodesOf = (parent: Element): ChildNode[] => [...parent.childNodes].flatMap((node) => (node instanceof Element && getComputedStyle(node).display === 'contents' ? nodesOf(node) : [node]));
  for (const node of nodesOf(el)) {
    if (node instanceof Element) {
      const kid = read(node, origin);
      if (kid) kids.push(kid);
    } else if (node.nodeType === Node.TEXT_NODE && node.textContent!.trim()) {
      const range = document.createRange();
      range.selectNodeContents(node);
      const r = range.getBoundingClientRect();
      const top = r.top + r.height / 2;
      const line = Number(s['line-height']) || r.height;
      kids.push({ t: 'text', name: 'text', box: [r.left - origin.left, Math.min(r.top, top - line / 2) - origin.top, r.width, Math.max(line, r.height)], s: { ...s, position: 'static', opacity: 1, 'max-width': 'none' }, kids: [], text: node.textContent!.replace(/\s+/g, ' ').trim() });
    }
  }
  const [before, after] = [pseudo(el, '::before', origin), pseudo(el, '::after', origin)];
  if (before) kids.unshift(before);
  if (after) kids.push(after);
  const theme = el.hasAttribute('data-lit') ? 'light' : /^(light|dark)$/.exec(el.getAttribute('data-theme') ?? '')?.[0];
  return { t: 'box', name: nameOf(el), box, s, kids, ...(theme ? { theme } : {}) };
}

const meta = metaJson as unknown as Meta[];
const known = meta.filter((t): t is Meta & { css: string } => t.css !== undefined);
export interface Tags { color: Record<string, string>; size: Record<string, number>; number: Record<string, number>; font: Record<string, number>; real: Record<string, number> }
/**
 * Her token'a benzersiz bir değer verir ve hangisine ne verdiğini döndürür.
 * `fine`: ölçüye gözle görülmeyecek bir pay eklenir, yerleşim aynı kalır. `coarse`: ölçü bambaşka bir tam sayıdır; kenar kalınlığı tarayıcıda tam piksele yuvarlandığı için yalnızca böyle okunur.
 */
/** Token'ları yeniden bildiren yerler: sonuç kartı her temada ışıklıdır (`data-lit`), ters zemin kendi temasını taşır. */
const scopesOf = (scope: HTMLElement) => [scope, ...scope.querySelectorAll<HTMLElement>('[data-theme], [data-contrast], [data-audience], [data-lit]')];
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
