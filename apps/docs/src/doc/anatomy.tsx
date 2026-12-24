import { useEffect, useRef, useState } from 'react';
import type { ComponentDoc } from '../doc.ts';
import { Phone } from './stage.tsx';
import { plainCode } from './tables.tsx';
import { LiveView, type LiveStory } from './story.tsx';

interface Spot {
  /** Parçanın kutusu, sahneye göre. */
  box: { x: number; y: number; width: number; height: number };
  /** Numaranın yeri. */
  at: { x: number; y: number };
  /** Çizginin parçaya değdiği yer. */
  to: { x: number; y: number };
}

const gap = 44;
const reach = 40;
/** Numara, en dıştaki parçadan bundan fazla uzaklaşmaz. */
const farthest = 96;
/** Küçük bileşen büyütülür ki parçaları seçilsin. */
const wanted = 420;
const largest = 2;

/** Kutuları sahnenin sol üst köşesine göre yazar. */
const inStage = (boxes: (DOMRect | null)[], stage: DOMRect) => boxes.map((box) => box && { x: box.x - stage.x, y: box.y - stage.y, width: box.width, height: box.height });

/** Telefonda numaralar çerçevenin kenarında, parçanın hizasında durur: ekranın içindeki yazıyı örtmez. */
function placeBeside(boxes: (DOMRect | null)[], stage: DOMRect, phone: DOMRect): (Spot | null)[] {
  const edges = { left: phone.x - stage.x, right: phone.right - stage.x };
  const last = { left: -Infinity, right: -Infinity };
  const spots: (Spot | null)[] = boxes.map(() => null);
  const known = inStage(boxes, stage).flatMap((box, index) => (box?.width ? [{ box, index }] : []));
  for (const { box, index } of known.sort((a, b) => a.box.y - b.box.y)) {
    const y = box.y + box.height / 2;
    const near = box.x + box.width / 2 <= (edges.left + edges.right) / 2 + 4 ? 'left' : 'right';
    const far = near === 'left' ? 'right' : 'left';
    const side = y - last[near] < gap && last[far] < last[near] ? far : near;
    const at = { x: edges[side], y: Math.max(y, last[side] + gap) };
    last[side] = at.y;
    spots[index] = { box, at, to: { x: side === 'left' ? box.x : box.x + box.width, y } };
  }
  return spots;
}

/** Bütün parçaları içine alan en küçük öğe: bileşenin kendisi. */
function around(parts: (Element | null)[]): DOMRect | undefined {
  const known = parts.filter((part) => part !== null);
  let whole = known[0];
  while (whole && !known.every((part) => whole!.contains(part))) whole = whole.parentElement ?? undefined;
  return whole?.getBoundingClientRect();
}

/** Numaraları bileşenin üstüne ve altına dağıtır; birbirine ve bileşene bindirmez. */
function place(boxes: (DOMRect | null)[], stage: DOMRect, whole: DOMRect | undefined): (Spot | null)[] {
  const relative = inStage(boxes, stage);
  const known = relative.map((box, index) => ({ box, index })).filter((entry): entry is { box: NonNullable<(typeof relative)[number]>; index: number } => Boolean(entry.box?.width));
  if (known.length === 0) return boxes.map(() => null);
  const first = Math.min(...known.map(({ box }) => box.y));
  const last = Math.max(...known.map(({ box }) => box.y + box.height));
  const middle = (first + last) / 2;
  // Bileşen parçalarından çok uzunsa (kayan bir liste) numara parçanın yanında kalır.
  const top = whole ? Math.max(whole.y - stage.y, first - farthest) : first;
  const bottom = whole ? Math.min(whole.bottom - stage.y, last + farthest) : last;
  const rows: Record<'above' | 'below', typeof known> = { above: [], below: [] };
  // Parça hangi yarıdaysa o tarafa; ortadakiler sırayla iki yana.
  for (const entry of [...known].sort((a, b) => a.box.x - b.box.x)) {
    const center = entry.box.y + entry.box.height / 2;
    const near = Math.abs(center - middle) < 4;
    rows[near ? (rows.above.length <= rows.below.length ? 'above' : 'below') : center < middle ? 'above' : 'below'].push(entry);
  }
  const spots: (Spot | null)[] = boxes.map(() => null);
  for (const [side, row] of Object.entries(rows) as ['above' | 'below', typeof known][]) {
    const xs = row.map(({ box }) => box.x + Math.min(box.width / 2, 160));
    for (let i = 1; i < xs.length; i++) xs[i] = Math.max(xs[i]!, xs[i - 1]! + gap);
    const over = (xs.at(-1) ?? 0) - (stage.width - gap / 2);
    if (over > 0) for (let i = xs.length - 1, limit = stage.width - gap / 2; i >= 0; i--, limit -= gap) xs[i] = Math.min(xs[i]!, limit);
    row.forEach(({ box, index }, i) => {
      const above = side === 'above';
      const x = Math.max(gap / 2, xs[i]!);
      spots[index] = { box, at: { x, y: above ? top - reach : bottom + reach }, to: { x: Math.min(Math.max(x, box.x + 4), box.x + box.width - 4), y: above ? box.y : box.y + box.height } };
    });
  }
  return spots;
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
    if (frame) {
      // Yayında önizleme aynı adrestedir ve içi ölçülür. Geliştirirken ayrı sunucudadır: numaralar yalnızca listede kalır.
      const inside = frame.contentDocument;
      const at = frame.getBoundingClientRect();
      const boxes = doc.parts.map(({ selector }) => {
        const part = inside?.querySelector(selector)?.getBoundingClientRect();
        return part?.width ? new DOMRect(at.x + frame.clientLeft + part.x, at.y + frame.clientTop + part.y, part.width, part.height) : null;
      });
      setSpots(placeBeside(boxes, box.getBoundingClientRect(), at));
      return;
    }
    const live = box.querySelector<HTMLElement>('.doc-live > *');
    if (live) {
      live.style.zoom = '';
      const scale = Math.min(largest, Math.max(1, Math.min(wanted, box.clientWidth - gap * 2) / live.getBoundingClientRect().width));
      live.style.zoom = String(scale);
    }
    const find = (selector: string) => box.querySelector(selector) ?? document.querySelector(`body > :not(#storybook-root):not(#storybook-docs) ${selector}`);
    const parts = doc.parts.map(({ selector }) => find(selector));
    setSpots(place(parts.map((part) => part?.getBoundingClientRect() ?? null), box.getBoundingClientRect(), around(parts)));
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
        {phone ? <Phone id={story.id} audience={audience} title={`${story.key}, parçaları`} /> : <LiveView story={story} audience={audience} />}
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
