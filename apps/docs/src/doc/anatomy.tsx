import { useEffect, useRef, useState } from 'react';
import type { ComponentDoc } from '../doc.ts';
import { placeNumbers, radius, ring, type Box, type Part, type Spot } from './place.ts';
import { Phone } from './stage.tsx';
import { plainCode } from './tables.tsx';
import { LiveView, type LiveStory } from './story.tsx';

/** Çizimin yanlarında numaralara kalan yer. */
const margin = ring + radius + 4;
/** Küçük bileşen büyütülür ki parçaları seçilsin. */
const wanted = 420;
const largest = 2;
/** Kabını dolduran bileşenin çizildiği en dar ve en geniş hâl. */
const narrowest = 320;
const widest = 640;

const filled = (element: Element) => {
  const { backgroundColor, borderTopWidth, borderTopColor } = getComputedStyle(element);
  const clear = /, 0\)$/;
  return !clear.test(backgroundColor) || (parseFloat(borderTopWidth) > 0 && !clear.test(borderTopColor));
};

/** Görünen yazılar ve çizimler. */
function inkOf(root: Element): { element: Element; box: DOMRect }[] {
  const ink: { element: Element; box: DOMRect }[] = [];
  const add = (element: Element, boxes: Iterable<DOMRect>) => {
    if (element.closest('.tg-hidden')) return;
    for (const box of boxes) if (box.width > 1 && box.height > 1) ink.push({ element, box });
  };
  for (const element of root.querySelectorAll('svg, img, input, textarea')) add(element, [element.getBoundingClientRect()]);
  const texts = root.ownerDocument.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const range = root.ownerDocument.createRange();
    range.selectNodeContents(texts.currentNode);
    if (texts.currentNode.textContent?.trim()) add(texts.currentNode.parentElement!, range.getClientRects());
  }
  return ink;
}

function around(boxes: DOMRect[]): DOMRect | undefined {
  if (!boxes.length) return undefined;
  const [left, top] = [Math.min(...boxes.map((box) => box.left)), Math.min(...boxes.map((box) => box.top))];
  return new DOMRect(left, top, Math.max(...boxes.map((box) => box.right)) - left, Math.max(...boxes.map((box) => box.bottom)) - top);
}

/** Kutunun çerçevenin içinde kalan kısmı. */
function within(box: Box, frame: Box): Box {
  const [x, y] = [Math.max(box.x, frame.x), Math.max(box.y, frame.y)];
  const [right, bottom] = [Math.min(box.x + box.width, frame.x + frame.width), Math.min(box.y + box.height, frame.y + frame.height)];
  return right > x && bottom > y ? { x, y, width: right - x, height: bottom - y } : box;
}

/** Parçaları ölçer. `shift`: telefon çerçevesinin içi kendi köşesinden sayılır. `body`: bileşenin göründüğü yer. */
function readParts(root: Element, parts: (Element | null)[], shift: { x: number; y: number }, body: Box): (Part | null)[] {
  const ink = inkOf(root);
  const move = ({ x, y, width, height }: DOMRect) => ({ x: x + shift.x, y: y + shift.y, width, height });
  return parts.map((part) => {
    const box = part?.getBoundingClientRect();
    if (!part || !box?.width) return null;
    // Zemini olmayan parçada çizgi boşluğa değil, görünen yazıya ya da kutuya gider.
    const inside = filled(part) ? [] : [...ink.filter(({ element }) => part.contains(element)).map(({ box: own }) => own), ...[...part.querySelectorAll('*')].filter(filled).map((element) => element.getBoundingClientRect())];
    return { box: move(box), target: within(move(around(inside.filter((own) => own.width > 1)) ?? box), body), avoid: ink.filter(({ element }) => !part.contains(element)).map(({ box: own }) => move(own)) };
  });
}

/** Bundan uzun derlemede tek örnek yeter. */
const tall = 420;

/** Aynı bileşenin birkaç örneği alt alta uzuyorsa, bütün parçaları taşıyan tek örnek kalır. */
function keepOne(root: HTMLElement, selectors: string[]): void {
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
  const [spots, setSpots] = useState<(Spot | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const measure = () => {
    const box = stage.current;
    if (!box) return;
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
      const parts = readParts(inside, doc.parts.map(({ selector }) => inside.querySelector(selector)), shift, phoneBox);
      // Numaralar telefonun kenarında durur.
      setSpots(placeNumbers(parts, { ...phoneBox, x: phoneBox.x + ring, width: phoneBox.width - ring * 2 }, corner, ['left', 'right']));
      return;
    }
    // React Aria listeli alanlarda ilk sıraya görünmeyen bir `template` koyar.
    const live = [...box.querySelectorAll<HTMLElement>('.doc-live > *')].find((element) => element.getClientRects().length > 0);
    if (!live) return;
    live.style.zoom = '';
    live.style.inlineSize = '';
    keepOne(live, doc.parts.map(({ selector }) => selector));
    const room = box.clientWidth - margin * 2;
    // Kabını dolduran ya da kabına göre biçim değiştiren bileşenin kendi genişliği yoktur; ortalanınca sıfıra büzülür.
    const fluid = doc.width || doc.parts.some(({ selector }) => live.querySelector(selector)?.getBoundingClientRect().width === 0) || [live, ...live.querySelectorAll('*')].some((element) => getComputedStyle(element).containerType !== 'normal');
    const width = fluid ? (doc.width ?? Math.min(widest, Math.max(room, narrowest))) : live.getBoundingClientRect().width;
    if (fluid || width > room) live.style.inlineSize = `${width}px`;
    live.style.zoom = String(width > room ? room / width : Math.min(largest, Math.max(1, Math.min(wanted, room) / width)));
    const seen = (scope: ParentNode, selector: string) => [...scope.querySelectorAll(selector)].find((element) => element.getClientRects().length > 0) ?? null;
    const find = (selector: string) => seen(live.parentElement!, selector) ?? seen(document, `body > :not(#storybook-root):not(#storybook-docs) ${selector}`);
    const found = doc.parts.map(({ selector }) => find(selector));
    const corner = frameOf();
    const outer = around([live, ...found.filter((part) => part && !live.contains(part))].map((element) => element!.getBoundingClientRect()))!;
    const body = { x: outer.x - corner.x, y: outer.y - corner.y, width: outer.width, height: outer.height };
    setSpots(placeNumbers(readParts(live, found, { x: -corner.x, y: -corner.y }, body), body, corner));
  };
  useEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (stage.current) observer.observe(stage.current);
    void document.fonts.ready.then(measure);
    // Belirme hareketi ve çizimler geldikten sonra bir kez daha ölçülür.
    const late = window.setTimeout(measure, 1200);
    // Telefon çerçevesi görünür olunca yüklenir; içi çizilene kadar birkaç kez bakılır.
    const frame = stage.current?.querySelector('iframe');
    let looks = 0;
    let looking: number | undefined;
    const look = () => {
      measure();
      if (++looks < 10) looking = window.setTimeout(look, 500);
    };
    frame?.addEventListener('load', look);
    return () => {
      observer.disconnect();
      window.clearTimeout(late);
      window.clearTimeout(looking);
      frame?.removeEventListener('load', look);
    };
    // Ölçüm yalnızca kutunun boyuna bağlıdır; `measure` her çizimde yeni bir işlevdir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="doc-anatomy">
      <div className="doc-anatomy__stage" ref={stage}>
        {phone ? <Phone id={story.id} audience={audience} title={`${story.key}, parçaları`} /> : <LiveView story={story} args={doc.args} audience={audience} />}
        <svg className="doc-anatomy__lines" aria-hidden="true">
          {spots.map((spot, index) => spot && <path key={index} d={`M${spot.at.x} ${spot.at.y}L${spot.to.x} ${spot.to.y}`} data-active={active === index || undefined} />)}
        </svg>
        {spots.map(
          (spot, index) =>
            spot && (
              <span key={index} aria-hidden="true">
                <span className="doc-anatomy__part" data-active={active === index || undefined} style={{ left: spot.box.x, top: spot.box.y, width: spot.box.width, height: spot.box.height }} />
                <span className="doc-anatomy__number" data-active={active === index || undefined} style={{ left: spot.at.x, top: spot.at.y }}>
                  {index + 1}
                </span>
              </span>
            ),
        )}
      </div>
      <ol className="doc-anatomy__list">
        {doc.parts.map((part, index) => (
          <li key={part.name} className="doc-anatomy__item" onPointerEnter={() => setActive(index)} onPointerLeave={() => setActive(null)}>
            <span className="doc-anatomy__number" aria-hidden="true" data-active={active === index || undefined}>
              {index + 1}
            </span>
            <span>
              <strong>{part.name}</strong> {plainCode(part.text)}
              <code className="doc-code doc-anatomy__selector">{part.selector}</code>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
