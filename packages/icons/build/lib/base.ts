// Tariflerin üzerine kurulabileceği hazır çizimler: pakete alınmış Solar ve marka ikonları.
import { readFileSync } from 'node:fs';
import { flatten, parsePath, subpaths, transformSegments, type Point, type Polygon, type Segment } from './path.ts';
import { reverse, signedArea } from './shapes.ts';

const root = new URL('../../source/', import.meta.url);

export interface SourcePath {
  d: string;
  evenOdd: boolean;
}

export interface SourceSvg {
  size: number;
  paths: SourcePath[];
}

const attribute = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];

/** SVG'deki yolları okur. Yol dışında bir çizim öğesi, dönüşüm ya da çizgi varsa hata verir. */
export function readSvg(text: string, label: string): SourceSvg {
  const body = text.replace(/<!--[\s\S]*?-->/g, '').replace(/<\?xml[^>]*\?>/, '');
  const viewBox = /viewBox="0 0 (\d+) (\d+)"/.exec(body);
  if (!viewBox || viewBox[1] !== viewBox[2]) throw new Error(`${label}: viewBox "0 0 n n" olmalı`);
  const foreign = body.match(/<(?!\/|svg\b|path\b|title\b|g\b|defs\/?>)[a-zA-Z]+/g);
  if (foreign) throw new Error(`${label}: yalnızca <path> kullanılır, bulunan: ${[...new Set(foreign)].join(', ')}`);
  if (/\stransform=/.test(body)) throw new Error(`${label}: transform kullanılmaz; dışa aktarmadan önce düzleştir`);
  if (/\sstroke="(?!none)/.test(body)) throw new Error(`${label}: çizgi (stroke) kullanılmaz; dolu yola çevir`);
  const paths = [...body.matchAll(/<path\b[^>]*>/g)].map(([tag]): SourcePath => {
    const d = attribute(tag, 'd');
    if (!d) throw new Error(`${label}: d değeri olmayan yol var`);
    return { d, evenOdd: attribute(tag, 'fill-rule') === 'evenodd' };
  });
  if (!paths.length) throw new Error(`${label}: yol yok`);
  return { size: Number(viewBox[1]), paths };
}

const inside = ([x, y]: Point, poly: Polygon): boolean => {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i]!;
    const [xj, yj] = poly[j]!;
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};

/** evenodd çizimi nonzero'ya çevirir: içteki yol, onu saran yolun tersine döner. */
function toNonZero(segments: Segment[]): Segment[] {
  const all = subpaths(segments);
  const polys = all.map((sp) => flatten(sp, 0.02)[0] ?? []);
  return all.flatMap((sp, k) => {
    const probe = polys[k]![0];
    if (!probe) return [];
    const depth = polys.filter((p, j) => j !== k && inside(probe, p)).length;
    return Math.sign(signedArea(sp)) === (depth % 2 ? -1 : 1) ? sp : reverse(sp);
  });
}

function load(folder: string, name: string, scale: number): Segment[][] {
  const { paths } = readSvg(readFileSync(new URL(`${folder}/${name}.svg`, root), 'utf8'), name);
  return paths.map((p) => {
    const s = transformSegments(parsePath(p.d), [scale, 0, 0, scale, 0, 0]);
    return p.evenOdd ? toNonZero(s) : s;
  });
}

/** Pakete alınmış bir Solar ikonunun yolları (`source/solar`). */
export const solar = (name: string): Segment[][] => load('solar', name, 1);

/** Bir marka ikonunun alt yolları, 24'lük ızgarada (`source/tofygo`). */
export const brand = (name: string): Segment[][] => load('tofygo', name, 0.25).flatMap((s) => subpaths(s));
