import { useEffect, useRef, useState } from 'react';
import type { ComponentDoc } from '../doc.ts';
import { LiveView, type LiveStory } from './story.tsx';

interface Spot {
  /** Parçanın kutusu, sahneye göre. */
  box: { x: number; y: number; width: number; height: number };
  /** Numaranın yeri. */
  at: { x: number; y: number };
  above: boolean;
}

const gap = 44;
const reach = 40;
/** Küçük bileşen büyütülür ki parçaları seçilsin. */
const wanted = 420;
const largest = 2;

/** Numaraları üst ve alt sıraya dağıtır, üst üste bindirmez. */
function place(boxes: (DOMRect | null)[], stage: DOMRect): (Spot | null)[] {
  const relative = boxes.map((box) => box && { x: box.x - stage.x, y: box.y - stage.y, width: box.width, height: box.height });
  const known = relative.map((box, index) => ({ box, index })).filter((entry): entry is { box: NonNullable<(typeof relative)[number]>; index: number } => Boolean(entry.box?.width));
  if (known.length === 0) return boxes.map(() => null);
  const top = Math.min(...known.map(({ box }) => box.y));
  const bottom = Math.max(...known.map(({ box }) => box.y + box.height));
  const middle = (top + bottom) / 2;
  const rows: Record<'above' | 'below', typeof known> = { above: [], below: [] };
  // Parça hangi yarıdaysa o tarafa; ortadakiler sırayla iki yana.
  for (const entry of [...known].sort((a, b) => a.box.x - b.box.x)) {
    const center = entry.box.y + entry.box.height / 2;
    const near = Math.abs(center - middle) < 4;
    rows[near ? (rows.above.length <= rows.below.length ? 'above' : 'below') : center < middle ? 'above' : 'below'].push(entry);
  }
  const spots: (Spot | null)[] = boxes.map(() => null);
  for (const [side, row] of Object.entries(rows) as ['above' | 'below', typeof known][]) {
    const xs = row.map(({ box }) => box.x + Math.min(box.width / 2, 120));
    for (let i = 1; i < xs.length; i++) xs[i] = Math.max(xs[i]!, xs[i - 1]! + gap);
    const over = (xs.at(-1) ?? 0) - (stage.width - gap / 2);
    if (over > 0) for (let i = xs.length - 1, limit = stage.width - gap / 2; i >= 0; i--, limit -= gap) xs[i] = Math.min(xs[i]!, limit);
    row.forEach(({ box, index }, i) => {
      spots[index] = { box, above: side === 'above', at: { x: Math.max(gap / 2, xs[i]!), y: side === 'above' ? top - reach : bottom + reach } };
    });
  }
  return spots;
}

/** Numaralı parça çizimi. Numaralar gerçek bileşenin üstünde ölçülür, elle yerleştirilmez. */
export function Anatomy({ doc, story, audience }: { doc: ComponentDoc['anatomy']; story: LiveStory; audience: 'child' | 'adult' }) {
  const stage = useRef<HTMLDivElement>(null);
  const [spots, setSpots] = useState<(Spot | null)[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const measure = () => {
    const box = stage.current;
    if (!box) return;
    const live = box.querySelector<HTMLElement>('.doc-live > *');
    if (live) {
      live.style.zoom = '';
      const scale = Math.min(largest, Math.max(1, Math.min(wanted, box.clientWidth - gap * 2) / live.getBoundingClientRect().width));
      live.style.zoom = String(scale);
    }
    const find = (selector: string) => box.querySelector(selector) ?? document.querySelector(`body > :not(#storybook-root):not(#storybook-docs) ${selector}`);
    setSpots(place(doc.parts.map(({ selector }) => find(selector)?.getBoundingClientRect() ?? null), box.getBoundingClientRect()));
  };
  useEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    if (stage.current) observer.observe(stage.current);
    void document.fonts.ready.then(measure);
    // Belirme hareketi ve çizimler geldikten sonra bir kez daha ölçülür.
    const late = window.setTimeout(measure, 1200);
    return () => {
      observer.disconnect();
      window.clearTimeout(late);
    };
    // Ölçüm yalnızca kutunun boyuna bağlıdır; `measure` her çizimde yeni bir işlevdir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="doc-anatomy">
      <div className="doc-anatomy__stage" ref={stage}>
        <LiveView story={story} audience={audience} />
        <svg className="doc-anatomy__lines" aria-hidden="true">
          {spots.map((spot, index) => {
            if (!spot) return null;
            const x = Math.min(Math.max(spot.at.x, spot.box.x + 4), spot.box.x + spot.box.width - 4);
            const y = spot.above ? spot.box.y : spot.box.y + spot.box.height;
            return <path key={index} d={`M${spot.at.x} ${spot.at.y}L${x} ${y}`} data-active={active === index || undefined} />;
          })}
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
              <strong>{part.name}</strong> {part.text}
              <code className="doc-code">{part.selector}</code>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
