import type { JourneyState } from './journey.ts';

/** Haritadaki bir yer, yolun kendi biriminde. `turn` derece. */
export interface Spot {
  x: number;
  y: number;
  turn: number;
}

/** Yolun çizimi. `tall` telefonda aşağı iner, `wide` geniş kapta sıra sıra kıvrılır. Kap daralınca hepsi birlikte küçülür. */
export interface Road {
  width: number;
  /** En alttaki durağın altına kadar. Durağın adı bunun altına yazılır. */
  height: number;
  /** Durağın ve izin boyu. */
  stop: number;
  print: number;
  stops: Spot[];
  /** İki durak arasındaki izler: `prints[0]` ilk duraktan ikinciye gider. Alt sıraya dönen yolda iki katıdır. */
  prints: Spot[][];
  /** Damgalı durakta Tofy'nin durduğu yer: yolun boş bıraktığı yan. */
  beside: Pick<Spot, 'x' | 'y'>[];
}

/** İki durak arasındaki iz sayısı. */
export const printsPerRoad = 6;

const tall = { width: 320, stop: 96, print: 24, step: 200, foot: 8, clear: 14 };
const wide = { column: 280, stop: 160, print: 32, row: 320, drop: 120, foot: 11, clear: 22, turn: 88 };
/** Geniş yolun sütunu. Bileşenin token'ı bu birimin ekrandaki en büyük hâlini söyler. */
export const roadColumn = wide.column;

type Point = readonly [number, number];

const toward = (from: Point, to: Point, part: number): Point => [from[0] + (to[0] - from[0]) * part, from[1] + (to[1] - from[1]) * part];
/** Köşeden dönen yolun iki kolu. */
const bend = (from: Point, corner: Point, to: Point) => [from, toward(from, corner, 2 / 3), toward(to, corner, 2 / 3), to] as const;

/** Eğri üstünde eşit aralıkla basılan izler. Sol ve sağ ayak yolun iki yanındadır, her iz gidilen yöne bakar. */
function printsAlong([from, first, second, to]: readonly [Point, Point, Point, Point], foot: number, count = printsPerRoad): Spot[] {
  const at = (t: number): Point => {
    const [a, b, c, d] = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t ** 2 * (1 - t), t ** 3];
    return [a * from[0] + b * first[0] + c * second[0] + d * to[0], a * from[1] + b * first[1] + c * second[1] + d * to[1]];
  };
  const fine = 60;
  const lengths = [0];
  for (let i = 1; i <= fine; i += 1) {
    const [a, b] = [at((i - 1) / fine), at(i / fine)];
    lengths.push(lengths[i - 1]! + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  return Array.from({ length: count }, (_, index) => {
    const wanted = (lengths[fine]! * (index + 0.5)) / count;
    const t = lengths.findIndex((length) => length >= wanted) / fine;
    const [before, here, after] = [at(Math.max(0, t - 0.02)), at(t), at(Math.min(1, t + 0.02))];
    const angle = Math.atan2(after[0] - before[0], before[1] - after[1]);
    const side = index % 2 ? foot : -foot;
    return { x: here[0] + Math.cos(angle) * side, y: here[1] + Math.sin(angle) * side, turn: Math.round((angle * 180) / Math.PI) };
  });
}

/** Telefonda duraklar iki yana sırayla dizilir, yol aralarından aşağı kıvrılır. */
function tallRoad(count: number): Road {
  const { width, stop, print, step, foot } = tall;
  const reach = stop / 2 + tall.clear;
  const stops = Array.from({ length: count }, (_, index): Spot => ({ x: index % 2 ? width - 84 : 84, y: stop / 2 + index * step, turn: 0 }));
  return {
    width,
    height: Math.max(0, count - 1) * step + stop,
    stop,
    print,
    stops,
    prints: stops.slice(1).map((next, index) => {
      const from = stops[index]!;
      const way = Math.sign(next.x - from.x);
      return printsAlong(bend([from.x + way * reach, from.y], [next.x, from.y], [next.x, next.y - reach]), foot);
    }),
    // Yol dışarıdan döner; haritanın ortası boş kalır.
    beside: stops.map(({ x, y }, index) => ({ x: x + (index % 2 ? -76 : 76), y: y + 60 })),
  };
}

/** Sıralar dengeli dolar: beş şehir 3 + 2, yedi şehir 4 + 3. */
const columnsOf = (count: number) => (count <= 4 ? Math.max(2, count) : count <= 6 || count === 9 ? 3 : 4);

/** Geniş kapta duraklar bir yukarı bir aşağı dizilir. Sıra bitince yol dışarıdan döner, alt sırada geri gelir. */
function wideRoad(count: number): Road {
  const { column, stop, print, row, drop, foot, turn } = wide;
  const reach = stop / 2 + wide.clear;
  const columns = columnsOf(count);
  const side = count > columns ? turn : 0;
  const width = columns * column + side * 2;
  const places = Array.from({ length: count }, (_, index) => {
    const line = Math.floor(index / columns);
    const way = line % 2 ? -1 : 1;
    const at = way === 1 ? index % columns : columns - 1 - (index % columns);
    const low = at % 2 === 1;
    return { x: count === 1 ? width / 2 : side + (at + 0.5) * column, y: stop / 2 + line * row + (low ? drop : 0), way, low, line };
  });
  return {
    width,
    height: Math.max(...places.map(({ y }) => y), 0) + stop / 2,
    stop,
    print,
    stops: places.map(({ x, y }) => ({ x, y, turn: 0 })),
    prints: places.slice(1).map((next, index) => {
      const from = places[index]!;
      const start: Point = [from.x + from.way * reach, from.y];
      if (from.line !== next.line) {
        const out = start[0] + from.way * 128;
        return printsAlong([start, [out, from.y], [out, next.y], [start[0], next.y]], foot, printsPerRoad * 2);
      }
      const end: Point = [next.x - from.way * reach, next.y];
      return printsAlong([start, [end[0], start[1]], [start[0], end[1]], end], foot);
    }),
    // Üstteki durağın üst köşesi, alttakinin yolun geldiği yandaki alt köşesi hep boştur.
    beside: places.map(({ x, y, way, low }) => (low ? { x: x - way * 118, y: y + 64 } : { x: x + way * 118, y: y - 50 })),
  };
}

export const journeyRoad = (count: number, shape: 'tall' | 'wide'): Road => (shape === 'tall' ? tallRoad(count) : wideRoad(count));

type Trip = Pick<JourneyState, 'at' | 'to' | 'step' | 'reached'> & { ratio: number };

/** İz yüründü mü? Yalnızca yeni yürünen yol adım adım dolar; geri dönerken izler kalır. `count` o yoldaki iz sayısı. */
export function isWalked({ at, to, ratio, reached }: Trip, road: number, print: number, count = printsPerRoad): boolean {
  if (road < reached) return true;
  return to !== null && road < to && road - at + print / count < ratio * (to - at);
}

/** Durağın damgası basılı mı? Yola çıkılan şehir bitmiştir. */
export const isStamped = ({ at, to, reached }: Trip, index: number): boolean => index < reached || (index === at && to !== null && to > at);

/** Tofy'nin yeri: yürürken sıradaki izin üstünde, dururken durağın üstünde. Damgalı durakta damganın yanında durur. */
export function tofySpot({ stops, prints, beside }: Road, trip: Trip, steps: number): { x: number; y: number; faces: 1 | -1 } {
  const { at, to } = trip;
  const here = stops[at] ?? { x: 0, y: 0, turn: 0 };
  if (to === null) {
    const next = stops[at + 1] ?? stops[at - 1];
    const { x, y } = (isStamped(trip, at) && beside[at]) || here;
    return { x, y, faces: next && next.x < here.x ? -1 : 1 };
  }
  const road = prints.slice(Math.min(at, to), Math.max(at, to)).flat();
  const way = to > at ? road : [...road].reverse();
  const next = way[Math.min(way.length, Math.ceil((trip.step + 1) * (way.length / steps))) - 1] ?? here;
  const goal = stops[to] ?? here;
  return { x: next.x, y: next.y, faces: goal.x < here.x ? -1 : 1 };
}
