// Solar'ın bütün Bold ikonları: arama ve benzerlik için. Paketin kendisi bunlara bağlı değildir.
import { createRequire } from 'node:module';
import { optimize } from 'svgo';
import { flatten, parsePath } from './path.ts';
import { rasterize, type Mask } from './raster.ts';

interface IconifySet {
  icons: Record<string, { body: string }>;
}

export function solarSet(): IconifySet['icons'] {
  const require = createRequire(import.meta.url);
  return (require('@iconify-json/solar/icons.json') as IconifySet).icons;
}

export const solarSvg = (body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">${body}</svg>`;

/** Pakete alınacak hâl: yalnızca yollar, iki ondalık basamak, tek renk. */
export function solarSource(body: string): string {
  const { data } = optimize(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${body}</svg>`, {
    multipass: true,
    plugins: [{ name: 'convertPathData', params: { floatPrecision: 2 } }, 'removeUselessStrokeAndFill', 'collapseGroups'],
  });
  return `${data.replaceAll(' clip-rule="evenodd"', '')}\n`;
}

/** Adında verilen kelimelerden biri geçen Bold ikonlar. */
export const searchSolar = (words: readonly string[]): string[] =>
  Object.keys(solarSet())
    .filter((id) => id.endsWith('-bold') && words.some((w) => id.split('-').includes(w)))
    .map((id) => id.replace(/-bold$/, ''));

const CELLS = 24;

/** Maskeyi 24 × 24 kareye indirir: her karede mürekkep oranı, yani ikonun 24 px'teki görünüşü. */
function coverage(mask: Mask): Float32Array {
  const step = mask.size / CELLS;
  const out = new Float32Array(CELLS * CELLS);
  for (let y = 0; y < mask.size; y++)
    for (let x = 0; x < mask.size; x++)
      out[Math.floor(y / step) * CELLS + Math.floor(x / step)]! += mask.data[y * mask.size + x]! / (step * step);
  return out;
}

export interface Neighbor {
  id: string;
  body: string;
  /** 0 ile 1 arası; 1 aynı leke demektir */
  similarity: number;
}

/** Verilen ikonun 24 px'teki lekesine en çok benzeyen Solar Bold ikonları. */
export function nearestSolar(target: Mask, count = 12): Neighbor[] {
  const mine = coverage(target);
  const total = mine.reduce((a, b) => a + b, 0);
  return Object.entries(solarSet())
    .filter(([id]) => id.endsWith('-bold'))
    .map(([id, { body }]): Neighbor => {
      const shapes = [...body.matchAll(/<path\b[^>]*>/g)].map(([tag]) => ({
        polygons: flatten(parsePath(/\sd="([^"]+)"/.exec(tag)![1]!), 0.1),
        evenOdd: tag.includes('fill-rule="evenodd"'),
      }));
      const other = coverage(rasterize(shapes, 24, 3));
      let diff = 0;
      let sum = 0;
      for (let i = 0; i < other.length; i++) {
        diff += Math.abs(other[i]! - mine[i]!);
        sum += other[i]!;
      }
      return { id, body, similarity: 1 - diff / (sum + total) };
    })
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, count);
}
