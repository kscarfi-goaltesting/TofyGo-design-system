import type { CSSProperties } from 'react';
import { useReducedMotion } from '@ds/react';
import waves from 'virtual:ds/waves';

const { span, steps, top, peaks } = waves;
const heights = new Map(Object.entries(peaks).map(([name, letters]) => [name, [...letters].map((letter) => Number.parseInt(letter, 36) / top)]));
/** Markanın en yüksek tepesi çizginin tamamını doldurur. */
const highest = Math.max(...[...heights.values()].flat());

/** Dalganın dış çizgisi. Eni `steps`, boyu 2'dir; sessiz yerde ince bir çizgi kalır. */
function outline(levels: readonly number[]): string {
  const edge = (side: 1 | -1) => levels.map((level, index) => `${index + 0.5} ${+(1 - side * Math.max(1 / 32, level / highest)).toFixed(3)}`);
  return `M0 1L${edge(1).join('L')}L${levels.length} 1L${edge(-1).reverse().join('L')}Z`;
}

type Place = CSSProperties & Record<`--_${string}`, number>;

/**
 * Bir sesin izi. Bütün izler aynı uzunluktaki çizgidedir, yan yana gelince karşılaştırılır.
 * `beats`: vuruşların yeri, sesin başından ms. `left`: çalarken sesin bitmesine kalan süre; imleç onunla yürür.
 */
export function Wave({ name, length, beats, left }: { name: string; length: number; beats: readonly number[]; left?: number }) {
  const calm = useReducedMotion();
  const levels = heights.get(name);
  return (
    <span className="doc-wave" data-longer={length > span || undefined} role="img" aria-label={`${length} milisaniye, ${beats.length ? `${beats.length} vuruş` : 'vuruşu yok'}`}>
      {levels && (
        <svg viewBox={`0 0 ${steps} 2`} preserveAspectRatio="none" aria-hidden="true">
          <path d={outline(levels)} />
        </svg>
      )}
      {beats.map((beat) => (
        <i key={beat} style={{ '--_at': beat / span } as Place} />
      ))}
      {left && !calm ? <b style={{ '--_at': (length - left) / span, '--_to': length / span, '--_left': left } as Place} /> : null}
    </span>
  );
}

/** Dalga nasıl okunur: her cümlenin yanında anlattığı parça durur. */
const keys = [
  { part: 'line', text: `Çizginin tamamı ${(span / 1000).toLocaleString('tr')} saniyedir.` },
  { part: 'height', text: 'Dalga yükseldikçe ses de yükselir.' },
  { part: 'beat', text: 'Alttaki işaretler vuruştur.' },
];
export const WaveKey = () => (
  <ul className="doc-wave-key">
    {keys.map(({ part, text }) => (
      <li key={part}>
        <span className="doc-wave" data-part={part} aria-hidden="true">
          {part !== 'line' && (
            <svg viewBox="0 0 24 2" preserveAspectRatio="none">
              <path d="M0 1L2 .1L5 .45L9 .7L14 .88L20 .96L24 1L20 1.04L14 1.12L9 1.3L5 1.55L2 1.9Z" />
            </svg>
          )}
          {part === 'beat' && <i style={{ '--_at': 0.05 } as Place} />}
        </span>
        {text}
      </li>
    ))}
  </ul>
);
