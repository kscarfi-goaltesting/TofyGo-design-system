import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRightIcon } from '@ds/icons';
import { Icon } from '@ds/react';
import { breakpoints } from '@ds/tokens';
import type { ComponentDoc } from '../doc.ts';
import { branded } from './branded.ts';
import { placeNumbers, radius, ring, type Box, type Part, type Point, type Side, type Spot } from './place.ts';
import { Phone } from './stage.tsx';
import { plainCode } from './tables.tsx';
import { onSight } from './still.ts';
import { LiveView, type LiveStory } from './story.tsx';
import { isFluid, useWide } from './wide.ts';

/** Bundan dar sahnede numara bileşenin hemen yanında durur ki bileşen küçülmesin, yazısı okunsun. */
const phoneWide = 480;
/** Numaranın bileşene uzaklığı ve çizimin iki yanında numaralara kalan yer. */
const besideOf = (stage: number) => (stage < phoneWide ? radius + 4 : ring);
const marginOf = (stage: number) => besideOf(stage) + radius + 4;
/** Küçük bileşen büyütülür ki parçaları seçilsin. */
const wanted = 420;
const largest = 2;
/** Kabını dolduran bileşenin çizildiği en dar ve en geniş hâl. */
const narrowest = 240;
const widest = 640;
/** Çizim küçülürken en küçük yazısının inebileceği boy (px). Yazısı olmayan çizim yarıya kadar küçülür. */
const readable = 15;
/** Dar sahneye sığmayan bileşende sırayla denenen enler: en dar telefon, sonra geniş biçimlerin açıldığı eşikler. */
const steps = [320, ...Object.values(breakpoints)];

/** Zemini ya da çerçevesi var mı? Yalnızca üstünde çizgi olan satır kutu değildir. */
export const filled = (element: Element) => {
  const { backgroundColor, borderTopWidth, borderLeftWidth, borderTopColor } = getComputedStyle(element);
  const clear = /, 0\)$/;
  return !clear.test(backgroundColor) || (parseFloat(borderTopWidth) > 0 && parseFloat(borderLeftWidth) > 0 && !clear.test(borderTopColor));
};

/** Köşenin ekrandaki yarıçapı. Yüzdeyle yazılan köşe kutunun eninden okunur. */
function radiusOf(element: Element): number {
  const { borderTopLeftRadius } = getComputedStyle(element);
  const size = parseFloat(borderTopLeftRadius) || 0;
  return borderTopLeftRadius.includes('%') ? (size * element.getBoundingClientRect().width) / 100 : size * ((element as Element & { currentCSSZoom?: number }).currentCSSZoom ?? 1);
}

const textual = 'input:not([type=range], [type=checkbox], [type=radio], [type=hidden]), textarea';

/** Yazı alanının içindeki yazı ayrı bir öğe değildir; genişliği fontuyla ölçülür. Boş alanda kutunun kendisi kalır. */
function writtenIn(field: HTMLInputElement | HTMLTextAreaElement): DOMRect {
  const box = field.getBoundingClientRect();
  const text = (field.value || field.placeholder).split('\n')[0]!;
  const pen = document.createElement('canvas').getContext('2d');
  if (!text || !pen) return box;
  const style = getComputedStyle(field);
  pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const zoom = (field as Element & { currentCSSZoom?: number }).currentCSSZoom ?? 1;
  const px = (value: string) => (parseFloat(value) || 0) * zoom;
  const [start, end] = [px(style.borderLeftWidth) + px(style.paddingLeft), px(style.borderRightWidth) + px(style.paddingRight)];
  const width = Math.min(pen.measureText(text).width * zoom, box.width - start - end);
  const height = Math.min(px(style.fontSize) * 1.2, box.height);
  const x = style.textAlign === 'center' ? box.x + (box.width - width) / 2 : ['right', 'end'].includes(style.textAlign) ? box.right - end - width : box.x + start;
  const y = field.matches('textarea') ? box.y + px(style.borderTopWidth) + px(style.paddingTop) : box.y + (box.height - height) / 2;
  return width > 1 ? new DOMRect(x, y, width, height) : box;
}

/** Yalnızca ekran okuyucuya duran yazı bir piksellik kutunun içindedir. */
function isSpoken(element: Element, root: Element): boolean {
  for (let up = element; up !== root && up.parentElement; up = up.parentElement) if (up.getBoundingClientRect().width < 3 && getComputedStyle(up).overflowX !== 'visible') return true;
  return false;
}

/** Görünen yazılar ve çizimler. Kapalı bölümün içindeki yazının da kutusu vardır ama görünmez. */
export function inkOf(root: Element): { element: Element; box: DOMRect }[] {
  const ink: { element: Element; box: DOMRect }[] = [];
  const add = (element: Element, boxes: Iterable<DOMRect>) => {
    if (isSpoken(element, root) || !element.checkVisibility({ visibilityProperty: true })) return;
    for (const box of boxes) if (box.width > 1 && box.height > 1) ink.push({ element, box });
  };
  // Kutunun, anahtarın ve dosya alanının gerçek `input`u saydamdır, bütün satırı kaplar.
  for (const element of root.querySelectorAll('svg, img, input:not([type=checkbox], [type=radio], [type=file]), textarea')) add(element, [element.matches(textual) ? writtenIn(element as HTMLInputElement) : element.getBoundingClientRect()]);
  const texts = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const range = root.ownerDocument.createRange();
    range.selectNodeContents(texts.currentNode);
    if (texts.currentNode.textContent?.trim()) add(texts.currentNode.parentElement!, range.getClientRects());
  }
  return ink;
}

/** Saydamlığa yalnızca parçanın içinde bakılır: ölçerken sahnenin tamamı saydamdır. */
const isClear = (inner: Element, part: Element): boolean => inner !== part && (getComputedStyle(inner).opacity === '0' || isClear(inner.parentElement!, part));
/** Parça ve içindeki görünen zeminler: halka ve işaret parçanın kutusundan taşabilir. */
const paintedIn = (part: Element | null) => (part ? [part, ...[...part.querySelectorAll('*')].filter((inner) => filled(inner) && inner.checkVisibility({ visibilityProperty: true }) && !isClear(inner, part))] : []);

/** Yazısı okunur kalan en küçük oran. */
const leastScale = (root: Element) => Math.max(0.5, ...inkOf(root).filter(({ element }) => !element.matches('svg, img')).map(({ element }) => readable / parseFloat(getComputedStyle(element).fontSize)));

/** Öğenin ya da içindeki satırın (`line`) kesilmeden görünen kısmı. İlerleme çubuğunun dolgusu kabından taşar ama orada çizilmez. */
export function shownOf(element: Element, root: Element, line?: DOMRect): DOMRect {
  let box = line ?? element.getBoundingClientRect();
  const above = (from: Element) => (from === root ? null : from.parentElement);
  for (let up: Element | null = element; up; up = above(up)) {
    // Alttan kesilen parçanın (çubuğun arkasındaki karakter) yalnızca görünen kısmı gösterilir.
    const cut = Number(/^inset\((?:-?[\d.]+px ){2}([\d.]+)px/.exec(getComputedStyle(up).clipPath)?.[1] ?? 0);
    if (cut) {
      const own = up.getBoundingClientRect();
      const end = own.bottom - cut * (own.height / ((up as HTMLElement).offsetHeight || own.height));
      box = new DOMRect(box.left, box.top, box.width, Math.max(0, Math.min(box.bottom, end) - box.top));
    }
    if ((up === element && !line) || getComputedStyle(up).overflowX === 'visible') continue;
    const edge = up.getBoundingClientRect();
    const [left, top] = [Math.max(box.left, edge.left), Math.max(box.top, edge.top)];
    box = new DOMRect(left, top, Math.max(0, Math.min(box.right, edge.right) - left), Math.max(0, Math.min(box.bottom, edge.bottom) - top));
  }
  return box;
}

const inward: Record<Side, Point> = { left: { x: 1, y: 0 }, right: { x: -1, y: 0 }, top: { x: 0, y: 1 }, bottom: { x: 0, y: -1 } };

/** SVG'nin dolu ve çizgili biçimlerini, eğimiyle birlikte, kutunun içine çizer. */
function paint(pen: CanvasRenderingContext2D, drawing: SVGSVGElement, width: number, height: number): boolean {
  const view = drawing.viewBox.baseVal;
  const screen = drawing.getScreenCTM();
  if (!view?.width || !screen) return false;
  // Eğik duran çizimin (damga) kutusu kendinden büyüktür: boyu kendi eninden okunur.
  const turn = (Math.atan2(screen.b, screen.a) * 180) / Math.PI;
  const zoom = (drawing as Element & { currentCSSZoom?: number }).currentCSSZoom ?? 1;
  const [wide, high] = Math.abs(turn) > 0.1 ? [drawing.clientWidth * zoom, drawing.clientHeight * zoom] : [width, height];
  const fit = new DOMMatrix().translate(width / 2, height / 2).rotate(turn).scale(Math.min(wide / view.width, high / view.height)).translate(-view.x - view.width / 2, -view.y - view.height / 2);
  for (const shape of drawing.querySelectorAll<SVGGeometryElement>('path, circle, ellipse')) {
    const own = shape.getScreenCTM();
    const { fill, stroke } = getComputedStyle(shape);
    if (!own || shape.closest('defs, clipPath, mask') || (fill === 'none' && stroke === 'none')) continue;
    const outline = new Path2D(shape.getAttribute('d') ?? undefined);
    if (shape instanceof SVGCircleElement) outline.arc(shape.cx.baseVal.value, shape.cy.baseVal.value, shape.r.baseVal.value, 0, Math.PI * 2);
    if (shape instanceof SVGEllipseElement) outline.ellipse(shape.cx.baseVal.value, shape.cy.baseVal.value, shape.rx.baseVal.value, shape.ry.baseVal.value, 0, 0, Math.PI * 2);
    const placed = new Path2D();
    placed.addPath(outline, fit.multiply(screen.inverse().multiply(own)));
    if (fill !== 'none') pen.fill(placed);
    if (stroke !== 'none') pen.stroke(placed);
  }
  return true;
}

/** Kabına bakıp biçim değiştiren bileşen (tablo, araç çubuğu) yeni enini sonraki karelerde çizer: içi durulana kadar beklenir. Süre değil kare sayılır, çünkü yoğun sayfada kare gecikir. */
export const settled = (root: Element) =>
  new Promise<void>((done) => {
    const [still, longest] = [5, 40];
    let quiet = 0;
    const changes = new MutationObserver(() => {
      quiet = 0;
    });
    changes.observe(root, { childList: true, subtree: true });
    const wait = (left: number) =>
      requestAnimationFrame(() => {
        if (++quiet <= still && left > 0) return void wait(left - 1);
        changes.disconnect();
        done();
      });
    wait(longest);
  });

/** Ortasından bölünüp alt satıra geçen kelime sayısı. */
function splitIn(root: Element): number {
  let split = 0;
  const texts = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const text = texts.currentNode;
    if (isSpoken(text.parentElement!, root)) continue;
    for (const { index, 0: word } of text.textContent!.matchAll(/[\p{L}\p{N}]+/gu)) {
      const range = root.ownerDocument.createRange();
      range.setStart(text, index);
      range.setEnd(text, index + word.length);
      const lines = range.getClientRects();
      if (lines.length > 1 && lines[lines.length - 1]!.top > lines[0]!.top + 2) split++;
    }
  }
  return split;
}

/** Bölünen, kesilen ya da bileşenden taşan yazı sayısı. Kendi içinde kayan sıranın (kart dizisi) kenarı sayılmaz. */
function brokenIn(root: Element): number {
  const own = root.getBoundingClientRect();
  return splitIn(root) + inkOf(root).filter(({ element, box }) => {
    if (element.matches('svg, img')) return false;
    for (let up = element; up !== root && up.parentElement; up = up.parentElement) {
      const { overflowX } = getComputedStyle(up);
      const edge = up.getBoundingClientRect();
      if (/auto|scroll/.test(overflowX)) return false;
      if (/hidden|clip/.test(overflowX) && (box.left < edge.left - 2 || box.right > edge.right + 2)) return true;
    }
    return box.left < own.left - 2 || box.right > own.right + 2;
  }).length;
}

/** Çizimin çevresinde saydam pay vardır. Çizgi boşlukta bitmesin diye numara görünen kısmın ortasına bağlanır ve ilk dolu noktaya kadar iner. */
function drawnIn(picture: Element, box: Box): { seen: Box; reach: NonNullable<Part['reach']> } | undefined {
  const [width, height] = [Math.round(box.width), Math.round(box.height)];
  const pen = Object.assign(document.createElement('canvas'), { width, height }).getContext('2d');
  if (!pen || !width || !height) return undefined;
  pen.lineWidth = 3;
  if (picture instanceof HTMLImageElement) {
    if (!picture.complete || !picture.naturalWidth) return undefined;
    const scale = Math.min(width / picture.naturalWidth, height / picture.naturalHeight);
    const [wide, high] = [picture.naturalWidth * scale, picture.naturalHeight * scale];
    pen.drawImage(picture, (width - wide) / 2, (height - high) / 2, wide, high);
  } else if (!(picture instanceof SVGSVGElement) || !paint(pen, picture, width, height)) return undefined;
  const { data } = pen.getImageData(0, 0, width, height);
  const drawn = (x: number, y: number) => data[(y * width + x) * 4 + 3]! > 127;
  let [left, top, right, bottom] = [width, height, -1, -1];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) if (drawn(x, y)) [left, top, right, bottom] = [Math.min(left, x), Math.min(top, y), Math.max(right, x), Math.max(bottom, y)];
  if (right < 0) return undefined;
  return {
    seen: { x: box.x + left, y: box.y + top, width: right - left + 1, height: bottom - top + 1 },
    reach: (edge, side) => {
      const step = inward[side];
      for (let x = Math.min(width - 1, Math.max(0, Math.round(edge.x - box.x))), y = Math.min(height - 1, Math.max(0, Math.round(edge.y - box.y))); x >= 0 && y >= 0 && x < width && y < height; x += step.x, y += step.y)
        if (drawn(x, y)) return { x: box.x + x, y: box.y + y };
      return undefined;
    },
  };
}

/** Yan yana duran iki parçanın (noktalar) arası boşluk sayılmaz. */
const near = 8;
/** Parça parça duran içerikte (yazı bir uçta, anahtar öbür uçta) çizgi, o hizada kenardan içeri doğru ilk değdiği kutuya iner. */
const ontoOf =
  (boxes: Box[]): NonNullable<Part['reach']> =>
  (edge, side) => {
    const flat = side === 'top' || side === 'bottom';
    const met = boxes.filter((own) => (flat ? edge.x >= own.x - near && edge.x <= own.x + own.width + near : edge.y >= own.y - near && edge.y <= own.y + own.height + near));
    if (!met.length) return undefined;
    if (flat) return { x: edge.x, y: side === 'top' ? Math.min(...met.map((own) => own.y)) : Math.max(...met.map((own) => own.y + own.height)) };
    return { x: side === 'left' ? Math.min(...met.map((own) => own.x)) : Math.max(...met.map((own) => own.x + own.width)), y: edge.y };
  };

/** Yuvarlak köşeli parçada (daire, hap) çizgi köşedeki boşlukta değil, kenarın üstünde biter. */
const edgeOf =
  ({ x, y, width, height }: Box, radius: number): NonNullable<Part['reach']> =>
  (edge, side) => {
    const round = Math.min(radius, width / 2, height / 2);
    const dip = (at: number, size: number) => round - Math.sqrt(round ** 2 - Math.max(0, round - Math.min(at, size - at)) ** 2);
    const flat = side === 'top' || side === 'bottom';
    const [step, by] = [inward[side], flat ? dip(edge.x - x, width) : dip(edge.y - y, height)];
    return { x: edge.x + step.x * by, y: edge.y + step.y * by };
  };

function around(boxes: Box[]): DOMRect | undefined {
  if (!boxes.length) return undefined;
  const [left, top] = [Math.min(...boxes.map((box) => box.x)), Math.min(...boxes.map((box) => box.y))];
  return new DOMRect(left, top, Math.max(...boxes.map((box) => box.x + box.width)) - left, Math.max(...boxes.map((box) => box.y + box.height)) - top);
}

/** Kutunun çerçevenin içinde kalan kısmı. */
function within(box: Box, frame: Box): Box {
  const [x, y] = [Math.max(box.x, frame.x), Math.max(box.y, frame.y)];
  const [right, bottom] = [Math.min(box.x + box.width, frame.x + frame.width), Math.min(box.y + box.height, frame.y + frame.height)];
  return right > x && bottom > y ? { x, y, width: right - x, height: bottom - y } : box;
}

/** Kesik çerçevenin içindekine uzaklığı. */
const loose = 10;

/** Grubun çevresindeki pay, yatay ve dikey: içinde durduğu dolu kutunun kenarına ve yanında görünen kardeşine uzaklığı. */
function roomAround(part: Element, root: Element): [across: number, down: number] {
  const inner = part.getBoundingClientRect();
  let [across, down] = [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY];
  for (let element = part; element !== root && element.parentElement; element = element.parentElement) {
    for (const other of element.parentElement.children) {
      const box = other.getBoundingClientRect();
      if (other === element || !box.width || !box.height || isSpoken(other, root)) continue;
      const beside = Math.max(box.left - inner.right, inner.left - box.right);
      const below = Math.max(box.top - inner.bottom, inner.top - box.bottom);
      // Üst üste duran (basma yüzeyi) komşu değildir.
      if (below < 0 && beside >= 0) across = Math.min(across, beside);
      if (below >= 0) down = Math.min(down, below);
    }
    if (element.parentElement === root || !filled(element.parentElement)) continue;
    const outer = element.parentElement.getBoundingClientRect();
    return [Math.min(across, inner.left - outer.left, outer.right - inner.right), Math.min(down, inner.top - outer.top, outer.bottom - inner.bottom)];
  }
  return [across, down];
}
/** İç içe gruplarda dıştaki çerçeve bir adım daha açık durur. Yer darsa payın içinde kalır, hiç yoksa biraz içeri girer: kutunun kenarına ve komşusuna binmez. */
const spread = (deep: number, room: number, size: number) => (loose * deep < room ? loose * deep : Math.max(-Math.min(4, size / 12), Math.min(loose * (deep - 1), room - 4)));

/** Parçaları ölçer. Zemini olmayan parça içinde başka parçalar taşıyorsa bir gruptur, hiçbir şey taşımıyorsa boş bir yerdir. İkisinin de numarası çevresine çizilen kesik çerçeveye bağlanır. `shift`: telefon çerçevesinin içi kendi köşesinden sayılır. `body`: bileşenin göründüğü yer. */
function readParts(root: Element, parts: (Element | null)[], framed: boolean[], shift: { x: number; y: number }, body: Box): (Part | null)[] {
  const ink = inkOf(root);
  const move = ({ x, y, width, height }: DOMRect) => ({ x: x + shift.x, y: y + shift.y, width, height });
  const empty = (part: Element) => !ink.some(({ element }) => part.contains(element)) && ![...part.querySelectorAll('*')].some(filled);
  const groups = parts.map((part, index) => !!part && (framed[index] || (!filled(part) && ((empty(part) && part.getBoundingClientRect().height > 2) || parts.some((other) => other && other !== part && part.contains(other))))));
  return parts.map((part, index) => {
    if (!part) return null;
    // Kabının kestiği yer (ilerleme çubuğunun kayan dolgusu) parçadan sayılmaz. Bütünüyle kaydırılmış parçada bileşenin o kenarı gösterilir.
    const scope = root.contains(part) ? root : part;
    const shown = shownOf(part, scope);
    const box = shown.width ? shown : part.getBoundingClientRect();
    if (!box.width) return null;
    const avoid = ink.filter(({ element }) => !part.contains(element)).map(({ box: own }) => move(own));
    const over = parts.flatMap((other, at) => {
      if (!other || other.contains(part) || part.contains(other)) return [];
      return (groups[at] || filled(other) ? [other] : [...other.querySelectorAll('*')].filter(filled)).map((own) => move(shownOf(own, root)));
    });
    if (groups[index]) {
      const deep = parts.filter((other, at) => groups[at] && other && other !== part && part.contains(other)).length + 1;
      // Kutusundan taşan dolu parça da (seçili satırın zemini) çerçevenin içinde kalır.
      const seen = around([within(move(box), body), ...[...part.querySelectorAll('*')].filter((child) => filled(child) && child.getClientRects().length > 0).map((child) => move(shownOf(child, scope)))].filter((own) => own.width > 1))!;
      const [beside, below] = roomAround(part, root);
      const [across, down] = [spread(deep, beside, seen.width), spread(deep, below, seen.height)];
      const target = { x: seen.x - across, y: seen.y - down, width: seen.width + across * 2, height: seen.height + down * 2 };
      return { box: target, target, avoid, over, group: true };
    }
    // Zemini olmayan parçada çizgi boşluğa değil, görünen yazıya ya da kutuya gider.
    const inside = filled(part) ? [] : [...ink.filter(({ element }) => part.contains(element)).map(({ element, box: own }) => shownOf(element, scope, own)), ...[...part.querySelectorAll('*')].filter(filled).map((element) => shownOf(element, scope))];
    // Boş damga yerinde kesik çizginin içinde bir de pati durur: çevreleyen çizim ölçülür.
    const pictures = ink.filter(({ element }) => part.contains(element));
    const only = pictures.find(({ box: own }) => own.width > 96 && pictures.every(({ box: other }) => other.left >= own.left && other.right <= own.right && other.top >= own.top && other.bottom <= own.bottom));
    const drawn = only && drawnIn(only.element, move(only.box));
    const pieces = inside.filter((own) => own.width > 1);
    const reach = drawn?.reach ?? (pieces.length > 1 ? ontoOf(pieces.map((own) => within(move(own), body))) : filled(part) ? edgeOf(within(move(box), body), radiusOf(part)) : undefined);
    return { ...(reach && { reach }), box: move(box), target: within(drawn ? within(drawn.seen, move(box)) : move(around(pieces) ?? box), body), avoid, over };
  });
}

/** Bundan uzun derlemede tek örnek yeter. */
const tall = 420;

/** Aynı bileşenin birkaç örneği alt alta uzuyorsa, bütün parçaları taşıyan tek örnek kalır. */
export function keepOne(root: HTMLElement, selectors: string[]): void {
  for (const hidden of root.querySelectorAll('[data-doc-hidden]')) hidden.removeAttribute('data-doc-hidden');
  if (root.getBoundingClientRect().height < tall) return;
  const count = (element: Element) => selectors.filter((selector) => element.querySelector(selector)).length;
  for (let group: Element = root; ; ) {
    const children = [...group.children];
    const holder = children.find((child) => count(child) === selectors.length);
    if (!holder) return;
    for (const other of children) if (other !== holder && count(other) * 2 >= selectors.length) other.setAttribute('data-doc-hidden', '');
    group = holder;
  }
}

/** Numaralı parça çizimi. Numaralar gerçek bileşenin üstünde ölçülür, elle yerleştirilmez. */
export function Anatomy({ doc, story, audience, phone }: { doc: ComponentDoc['anatomy']; story: LiveStory; audience: 'child' | 'adult'; phone?: boolean | undefined }) {
  const stage = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  // Sığmayan çizim (tablo) küçülmez, yazısı okunur kalır: önce bütün satırı alır, yine sığmazsa yana kayar.
  const [broad, setBroad] = useState(false);
  const [slid, setSlid] = useState(0);
  const sliding = !useWide(scroller, slid) && slid > 0;
  const hint = useId();
  /** Bu sahnede seçilen en ve o endeki hâli. Sahnenin eni değişince yeniden seçilir. `width` yoksa bileşen kendi enindedir, sığmıyorsa sahneninkinde. */
  const chosen = useRef<{ stage: number; width?: number | undefined; parts: number; broken: number }>(undefined);
  /** Bileşene en arandığı sürece `try`: gözlemcinin bu sıradaki çağrıları aramayı bozmaz. */
  const busy = useRef<'look' | 'try'>(undefined);
  const [spots, setSpots] = useState<(Spot | null)[]>([]);
  /** Kaydırınca görünen numara var mı. */
  const [rest, setRest] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const framed = doc.parts.map(({ frame }) => frame === true);
  /** `again`: yazı tipi ya da geç gelen parça bileşeni değiştirmiş olabilir, seçilen ene yeniden bakılır. */
  const measure = (again = false) => {
    const box = stage.current;
    if (!box || busy.current === 'try') return;
    const frame = box.querySelector('iframe');
    // Sahnenin iç köşesi ve boyu; bileşenin genişliği değişince yeniden okunur.
    const frameOf = () => {
      const { x, y } = box.getBoundingClientRect();
      return { x: x + box.clientLeft, y: y + box.clientTop, width: box.clientWidth, height: box.clientHeight };
    };
    if (frame) {
      const corner = frameOf();
      // Yayında önizleme aynı adrestedir ve içi ölçülür. Geliştirirken ayrı sunucudadır: numaralar yalnızca listede kalır.
      const inside = frame.contentDocument?.body;
      if (!inside) return;
      const at = frame.getBoundingClientRect();
      const shift = { x: at.x + frame.clientLeft - corner.x, y: at.y + frame.clientTop - corner.y };
      const phoneBox = { x: at.x - corner.x, y: at.y - corner.y, width: at.width, height: at.height };
      const parts = readParts(inside, doc.parts.map(({ selector }) => inside.querySelector(selector)), framed, shift, phoneBox);
      // Numaralar telefonun kenarında durur.
      setSpots(placeNumbers(parts, { ...phoneBox, x: phoneBox.x + ring, width: phoneBox.width - ring * 2 }, corner, { allowed: ['left', 'right'] }));
      return;
    }
    // React Aria listeli alanlarda ilk sıraya görünmeyen bir `template` koyar.
    const live = [...box.querySelectorAll<HTMLElement>('.doc-live > *')].find((element) => element.getClientRects().length > 0);
    if (!live) return;
    // Ölçerken boy bir gider bir gelir. Geçişi olan parça (haritadaki Tofy) bu ara boyların peşinden kaymaz.
    box.dataset.measuring = '';
    Object.assign(live.style, { zoom: '', inlineSize: '', maxInlineSize: '' });
    keepOne(live, doc.parts.map(({ selector }) => selector));
    // Grubun kesik çerçevesi de numaraların yerinden yemez.
    const held = doc.parts.map(({ selector }) => live.parentElement!.querySelector(selector));
    const grouped = held.some((part, index) => part && !filled(part) && (framed[index] || held.some((other) => other && other !== part && part.contains(other))));
    const free = box.clientWidth - marginOf(box.clientWidth) * 2;
    const room = free - (grouped ? loose * 2 : 0);
    const seen = (scope: ParentNode, selector: string) => [...scope.querySelectorAll(selector)].find((element) => element.getClientRects().length > 0) ?? null;
    const find = (selector: string) => seen(live.parentElement!, selector) ?? seen(document, `body > :not(#storybook-root):not(#storybook-docs) ${selector}`);
    const fluid = doc.width !== undefined || doc.parts.some(({ selector }) => live.querySelector(selector)?.getBoundingClientRect().width === 0) || isFluid(live);
    const wish = fluid ? (doc.width ?? Math.min(widest, Math.max(room, narrowest))) : live.getBoundingClientRect().width;
    const known = chosen.current?.stage === box.clientWidth ? chosen.current : undefined;
    const width = known?.width ?? Math.min(wish, room);
    /** Parçalar ve numaraların dışında duracağı yer (`whole`). */
    const read = () => {
      const found = doc.parts.map(({ selector }) => find(selector));
      const corner = frameOf();
      // Köşeden taşan işaret ve çalan sesin halkası da bileşendendir: numara onların da dışında durur.
      const outer = around([live, ...found.flatMap(paintedIn)].flatMap((part) => (part ? [live.contains(part) ? shownOf(part, live) : part.getBoundingClientRect()] : [])).filter(({ width }) => width > 1)) ?? live.getBoundingClientRect();
      const body = { x: outer.x - corner.x, y: outer.y - corner.y, width: outer.width, height: outer.height };
      const parts = readParts(live, found, framed, { x: -corner.x, y: -corner.y }, body);
      // Numaralar kesik çerçevenin de dışında durur.
      return { parts, corner, whole: around([body, ...parts.flatMap((part) => (part?.group ? [part.box] : []))])! };
    };
    const lay = (next: number, space: number) => {
      const scale = next > space ? space / next : Math.min(largest, Math.max(1, Math.min(wanted, space) / next));
      // Eni yüzdeyle yazılan bileşen (pasaport sayfası) küçülünce yeniden genişler: eni burada sabitlenir.
      if (fluid || next !== wish || next > space) live.style.inlineSize = `${next}px`;
      live.style.zoom = String(scale);
      const laid = read();
      return { ...laid, scale, lack: 2 * Math.max(0, marginOf(laid.corner.width) - Math.min(laid.whole.x, laid.corner.width - laid.whole.right)) };
    };
    const space = known?.width ? free : room;
    let laid = lay(width, space);
    // Bileşenin kutusundan taşan zemini (seçili satır) numaranın yerini almaz: kabını dolduran bileşen o kadar daralır, kendi eni olan o kadar küçülür.
    // Denenip seçilen en daralmaz, yoksa bileşen başka bir biçime geçebilir: yazısı okunur kaldığı sürece küçülür.
    if (laid.lack > 2 && known?.width) laid = lay(width, Math.max(space - laid.lack, width * leastScale(live)));
    else if (laid.lack > 2) laid = lay(fluid || width < wish ? width - laid.lack / laid.scale : width, space - laid.lack);
    const placed = placeNumbers(laid.parts, laid.whole, laid.corner, { beside: besideOf(box.clientWidth) });
    setSpots(placed);
    setRest(placed.some((spot) => spot && spot.at.x + radius > (scroller.current?.clientWidth ?? 0)));
    delete box.dataset.measuring;
    if (busy.current || (known && !again)) return;

    const look = () => {
      const [{ corner, whole }, own] = [read(), live.getBoundingClientRect()];
      return {
        parts: doc.parts.filter(({ selector }) => { const part = find(selector); return part && !isSpoken(part, live.parentElement!); }).length,
        broken: brokenIn(live),
        /** Kutusundan yana taşan pay, kesik çerçeveler de içinde. */
        over: 2 * Math.max(0, own.x - corner.x - whole.x, whole.right - own.right + corner.x),
      };
    };
    /** Bileşeni bu ende dener. Örnek bu arada yeniden çizildiyse (tema değişti) bakılacak bileşen kalmaz ve arama biter. */
    const wear = async (next: number) => {
      // Sahneden geniş en denenirken bileşenin kendi üst sınırı (kabın yüzde yüzü) onu geri daraltmasın.
      Object.assign(live.style, { zoom: '', inlineSize: `${next}px`, maxInlineSize: 'none' });
      await settled(live);
      return live.isConnected ? look() : undefined;
    };
    /**
     * Bileşen önce sahnenin enine daralır. Orada bir parçası kaybolur ya da yazısı kesilirse kendi eninde çizilir ve okunur kaldığı sürece küçülür.
     * O da yetmezse yer açılır: önce listenin altına inilir, sonra sahne yana kayar.
     */
    const seek = async () => {
      const [from, view] = [box.clientWidth, scroller.current!.clientWidth];
      await settled(live);
      if (!live.isConnected) return;
      const now = look();
      const choose = (state: typeof now, next?: number) => {
        chosen.current = { stage: from, width: next, ...state };
      };
      if (known ? now.parts >= known.parts && now.broken <= known.broken : now.parts === doc.parts.length && !now.broken) return choose(now, known?.width);
      busy.current = 'try';
      box.dataset.measuring = '';
      Object.assign(live.style, { zoom: '', inlineSize: 'max-content', maxInlineSize: 'none' });
      // Yazısı istediği ende de kesilen bileşen, içindekilerin istediği kadar açılır (yan yana iki ay).
      const most = now.broken ? Math.max(wish, Math.ceil(live.getBoundingClientRect().width)) : wish;
      const best = await wear(most);
      if (!best) return;
      const stands = (state: typeof now) => state.parts >= best.parts && state.broken <= best.broken;
      // Eksik parça bu arada gelmiş olabilir (resmi geç yüklenen damganın mürekkebi): sahnenin enine bir kez daha bakılır.
      if (stands(now)) return choose(now);
      const second = await wear(width);
      if (!second) return;
      // Daraltılan bileşenin eni burada sabitlenir. Kendi eninde duran sabitlenmez, geç gelen yazı tipiyle açılabilsin.
      if (stands(second)) return choose(second, fluid || width < wish ? width : undefined);
      const fits = (next: number) => next * leastScale(live) <= room;
      if (fits(most)) return choose(best, most);
      // Sahnenin eni değişince yeniden ölçülür.
      if (row.current!.clientWidth > view) {
        setBroad(true);
        return settled(box);
      }
      let [least, state] = [most, best];
      for (const step of steps) {
        if (step <= room || step >= most) continue;
        const tried = await wear(step);
        if (!tried) return;
        if (!stands(tried)) continue;
        [least, state] = [step, tried];
        break;
      }
      if (fits(least)) return choose(state, least);
      const [wide, border] = [least + state.over, box.offsetWidth - box.clientWidth];
      const snug = wide + marginOf(0) * 2;
      const open = Math.ceil(border + (snug < phoneWide ? snug : wide + marginOf(phoneWide) * 2));
      if (box.offsetWidth >= open) return choose(state, least);
      // Sahne bu en için açılır, orada arama baştan başlamaz.
      chosen.current = { stage: open - border, width: least, ...state };
      setSlid(open);
      return settled(box);
    };
    busy.current = 'look';
    void seek().finally(() => {
      busy.current = undefined;
      delete box.dataset.measuring;
      if (!box.isConnected) return;
      measure();
      // Bileşen seçilen enin biçimine şimdi geçiyor olabilir: numaralar ondan sonra bir kez daha yerleşir.
      void settled(live).then(() => measure());
    });
  };
  useEffect(() => {
    const box = stage.current!;
    measure();
    // Belirme hareketi, çizimler ve yeni enine geç oturan bileşen için bir kez daha ölçülür.
    let late: number | undefined;
    let width = 0;
    const observer = new ResizeObserver(() => {
      measure();
      if (box.clientWidth === width) return;
      width = box.clientWidth;
      window.clearTimeout(late);
      late = window.setTimeout(() => measure(true), 1200);
    });
    observer.observe(box);
    void document.fonts.ready.then(() => measure(true));
    const unseen = onSight(box, () => measure(true));
    // Telefon çerçevesi görünür olunca yüklenir; içi çizilene kadar birkaç kez bakılır.
    const frame = box.querySelector('iframe');
    let looks = 0;
    let looking: number | undefined;
    const look = () => {
      measure();
      if (++looks < 10) looking = window.setTimeout(look, 500);
    };
    frame?.addEventListener('load', look);
    // Gelişini bitiren parça yerine oturmuştur: çizgi son yerine bağlanır.
    const rested = () => measure();
    box.addEventListener('animationend', rested);
    return () => {
      box.removeEventListener('animationend', rested);
      unseen();
      observer.disconnect();
      window.clearTimeout(late);
      window.clearTimeout(looking);
      frame?.removeEventListener('load', look);
    };
    // Ölçüm yalnızca kutunun boyuna bağlıdır; `measure` her çizimde yeni bir işlevdir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="doc-anatomy" ref={row} data-broad={broad || undefined}>
      {sliding && (
        <p className="doc-anatomy__hint" id={hint}>
          {rest ? 'Çizim yana kayar, numaraların kalanı sağda.' : 'Çizim yana kayar.'}
          <Icon icon={ArrowRightIcon} size="sm" />
        </p>
      )}
      <div className="doc-anatomy__scroll" ref={scroller} {...(sliding && { tabIndex: 0, role: 'group', 'aria-labelledby': hint })}>
        <div className="doc-anatomy__stage" ref={stage} style={sliding ? { inlineSize: slid } : undefined}>
          {phone ? <Phone id={story.id} audience={audience} title={`${story.key}, parçaları`} /> : <LiveView story={story} args={doc.args} audience={audience} />}
          {/* Çizginin altındaki açık şerit, onu koyu kartın ve renkli butonun üstünde de seçtirir. */}
          <svg className="doc-anatomy__lines" aria-hidden="true">
            {(['halo', 'line'] as const).map((layer) => spots.map((spot, index) => spot && <path key={`${layer} ${index}`} d={`M${spot.at.x} ${spot.at.y}L${spot.to.x} ${spot.to.y}`} data-halo={layer === 'halo' || undefined} />))}
          </svg>
          {spots.map(
            (spot, index) =>
              spot && (
                <span key={index} aria-hidden="true">
                  <span className="doc-anatomy__part" data-group={spot.group || undefined} data-active={active === index || undefined} style={{ left: spot.box.x, top: spot.box.y, width: spot.box.width, height: spot.box.height }} />
                  <span className="doc-anatomy__number" data-active={active === index || undefined} style={{ left: spot.at.x, top: spot.at.y }}>
                    {index + 1}
                  </span>
                </span>
              ),
          )}
        </div>
      </div>
      <ol className="doc-anatomy__list">
        {doc.parts.map((part, index) => (
          <li key={part.name} className="doc-anatomy__item" onPointerEnter={() => setActive(index)} onPointerLeave={() => setActive(null)}>
            <span className="doc-anatomy__number" aria-hidden="true" data-active={active === index || undefined}>
              {index + 1}
            </span>
            <span>
              <strong>{part.name}</strong> {plainCode(part.text)}
              <code className="doc-code doc-anatomy__selector">{branded(part.selector)}</code>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
