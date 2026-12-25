// Markanın amblemi, ikon ızgarasında: `brands/<id>/emblem/emblem.json`.
import type { Segment as Piece } from '../../../brand/build/read.ts';
import { boundsOf, flatten, parsePath, place, transformSegments, type Segment } from './path.ts';
import { ellipse } from './shapes.ts';

export interface EmblemOptions {
  rotate?: number;
  /** Dört parçanın boyu. Küçük amblemde 1,5 birimlik boşluk kalsın diye küçülür; yerleri değişmez */
  segment?: number;
}

export interface Emblem {
  /** `size`: uzun kenar, birim. */
  (cx: number, cy: number, size: number, options?: EmblemOptions): Segment[][];
  /** Eni boyundan büyük mü? Yatay amblem göze ortada görünsün diye biraz aşağıda durur. */
  readonly wide: boolean;
}

export interface EmblemDrawing {
  base?: string | undefined;
  segments: readonly Piece[];
  /** Çizimin görünen kutusu. Verilmezse hesaplanır. */
  box?: { x: number; y: number; width: number; height: number };
}

/** Parçayı kendi ortasında küçültür ve döndürür. */
const pieceOf = ({ cx, cy, rx, ry, rotate, d }: Piece, scale: number): Segment[] =>
  d ? transformSegments(transformSegments(parsePath(d), [1, 0, 0, 1, -cx, -cy]), place(scale, rotate, cx, cy)) : ellipse(cx, cy, rx * scale, ry * scale, rotate);

export function emblemOf({ base, segments, box }: EmblemDrawing): Emblem {
  const body = base ? parsePath(base) : undefined;
  const seen = () => {
    const { x0, y0, x1, y1 } = boundsOf([...segments.map((s) => pieceOf(s, 1)), ...(body ? [body] : [])].flatMap((s) => flatten(s, 0.1)));
    return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
  };
  const { x, y, width, height } = box ?? seen();
  const center: [number, number, number, number, number, number] = [1, 0, 0, 1, -(x + width / 2), -(y + height / 2)];
  const draw = (cx: number, cy: number, size: number, { rotate = 0, segment = 1 }: EmblemOptions = {}): Segment[][] => {
    const matrix = place(size / Math.max(width, height), rotate, cx, cy);
    return [...segments.map((s) => pieceOf(s, segment)), ...(body ? [body] : [])].map((s) => transformSegments(transformSegments(s, center), matrix));
  };
  return Object.assign(draw, { wide: width > height * 1.1 });
}
