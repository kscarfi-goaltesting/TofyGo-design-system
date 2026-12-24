import type { JourneyState } from './journey.ts';

/** Haritadaki bir yer. `x` ve `y` haritanın yüzdesi, `turn` derece. */
export interface Spot {
  x: number;
  y: number;
  turn: number;
}

/** Yolun çizimi. `tall` telefonda aşağı iner, `wide` geniş kapta sağa gider. */
export interface Road {
  width: number;
  height: number;
  stops: Spot[];
  /** İki durak arasındaki izler: `prints[0]` ilk duraktan ikinciye gider. */
  prints: Spot[][];
}

/** İki durak arasındaki iz sayısı. */
export const printsPerRoad = 6;
/** Durağın kutusu ve iz, haritanın biriminde. */
export const stopSize = 96;
export const printSize = 24;
export const tallWidth = 320;
export const wideHeight = 320;

const step = 200;
/** Durağın kenarı ile ilk izin arası. */
const clear = stopSize / 2 + 14;
/** Sol ve sağ ayağın yolun ortasından uzaklığı. */
const foot = 8;

type Point = readonly [number, number];

const toward = (from: Point, to: Point, part: number): Point => [from[0] + (to[0] - from[0]) * part, from[1] + (to[1] - from[1]) * part];
/** Köşeden dönen yolun iki kolu. */
const bend = (from: Point, corner: Point, to: Point) => [from, toward(from, corner, 2 / 3), toward(to, corner, 2 / 3), to] as const;

/** Eğri üstünde eşit aralıkla basılan izler. Sol ve sağ ayak yolun iki yanındadır, her iz gidilen yöne bakar. */
function printsAlong([from, first, second, to]: readonly [Point, Point, Point, Point]): Spot[] {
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
  return Array.from({ length: printsPerRoad }, (_, index) => {
    const wanted = (lengths[fine]! * (index + 0.5)) / printsPerRoad;
    const t = lengths.findIndex((length) => length >= wanted) / fine;
    const [before, here, after] = [at(Math.max(0, t - 0.02)), at(t), at(Math.min(1, t + 0.02))];
    const angle = Math.atan2(after[0] - before[0], before[1] - after[1]);
    const side = index % 2 ? foot : -foot;
    return { x: here[0] + Math.cos(angle) * side, y: here[1] + Math.sin(angle) * side, turn: Math.round((angle * 180) / Math.PI) };
  });
}

/** Duraklar iki yana sırayla dizilir, yol aralarından kıvrılır. */
export function journeyRoad(count: number, shape: 'tall' | 'wide'): Road {
  const last = Math.max(0, count - 1) * step;
  const tall = shape === 'tall';
  const width = tall ? tallWidth : last + 168;
  const height = tall ? last + 148 : wideHeight;
  const stops = Array.from({ length: count }, (_, index): Point => (tall ? [index % 2 ? 236 : 84, 56 + index * step] : [84 + index * step, index % 2 ? 216 : 56]));
  const percent = ({ x, y, turn }: Spot): Spot => ({ x: (x / width) * 100, y: (y / height) * 100, turn });
  return {
    width,
    height,
    stops: stops.map(([x, y]) => percent({ x, y, turn: 0 })),
    prints: stops.slice(1).map((next, index) => {
      const from = stops[index]!;
      if (tall) {
        const way = Math.sign(next[0] - from[0]);
        return printsAlong(bend([from[0] + way * clear, from[1]], [next[0], from[1]], [next[0], next[1] - clear])).map(percent);
      }
      const start: Point = [from[0] + clear, from[1]];
      if (next[1] > from[1]) return printsAlong(bend(start, [next[0], from[1]], [next[0], next[1] - clear])).map(percent);
      // Yukarı çıkan yol alttaki durağın yanından ayrılır, inen yolun izlerine basmaz.
      const end: Point = [next[0] - clear, next[1]];
      return printsAlong([start, [end[0], start[1]], [start[0], end[1]], end]).map(percent);
    }),
  };
}

type Trip = Pick<JourneyState, 'at' | 'to' | 'step' | 'reached'> & { ratio: number };

/** İz yüründü mü? Yalnızca yeni yürünen yol adım adım dolar; geri dönerken izler kalır. */
export function isWalked({ at, to, ratio, reached }: Trip, road: number, print: number): boolean {
  if (road < reached) return true;
  return to !== null && road < to && (road - at) * printsPerRoad + print < ratio * (to - at) * printsPerRoad;
}

/** Durağın damgası basılı mı? Yola çıkılan şehir bitmiştir. */
export const isStamped = ({ at, to, reached }: Trip, index: number): boolean => index < reached || (index === at && to !== null && to > at);

/** Tofy'nin yeri: yürürken sıradaki izin üstünde, dururken durağın üstünde. Damgalı durakta damganın yanında durur. */
export function tofySpot({ width, height, stops, prints }: Road, trip: Trip, steps: number): { x: number; y: number; faces: 1 | -1 } {
  const { at, to } = trip;
  const here = stops[at] ?? { x: 50, y: 50, turn: 0 };
  if (to === null) {
    const next = stops[at + 1] ?? stops[at - 1];
    const faces = next && next.x < here.x ? -1 : 1;
    if (!isStamped(trip, at)) return { x: here.x, y: here.y, faces };
    // Yolun boş bıraktığı yan: telefonda haritanın ortasına doğru, geniş kapta alttaki durağın solu.
    const isWide = height === wideHeight;
    const side = at % 2 ? -1 : 1;
    return { x: here.x + (side * (isWide && at % 2 ? 84 : 76) * 100) / width, y: here.y + ((isWide && at % 2 ? 4 : 52) * 100) / height, faces };
  }
  const forward = to > at;
  const road = prints.slice(Math.min(at, to), Math.max(at, to)).flat();
  const way = forward ? road : [...road].reverse();
  const next = way[Math.min(way.length, Math.ceil((trip.step + 1) * (way.length / steps))) - 1] ?? here;
  const goal = stops[to] ?? here;
  return { x: next.x, y: next.y, faces: goal.x < here.x ? -1 : 1 };
}
