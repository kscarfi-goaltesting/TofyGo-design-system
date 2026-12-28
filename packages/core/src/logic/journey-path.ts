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
  /** Karakterin karesi: haritanın en büyük figürüdür, yola ve adlara değmeden durabildiği en büyük boydur. */
  character: number;
  /** Duraklardan birinin yanında duran karakterin ayağının indiği en alt çizgi. Harita bundan kısa olmaz. */
  floor: number;
  stops: Spot[];
  /** İki durak arasındaki izler: `prints[0]` ilk duraktan ikinciye gider. Alt sıraya dönen yolda iki katıdır. */
  prints: Spot[][];
  /** Damgalı durakta karakterin durduğu yer: yolun boş bıraktığı yan. */
  beside: Pick<Spot, 'x' | 'y'>[];
}

/** İki durak arasındaki iz sayısı. */
export const printsPerRoad = 6;

/** Geniş yolun sütunu. Bileşenin token'ı bu birimin ekrandaki en büyük hâlini söyler. */
export const roadColumn = 280;

type Point = readonly [number, number];

/** Karakterin karesinde ayağın altı saydamdır: beden ortadan bu kadar aşağı iner. */
const feet = 0.42;
const floorOf = (beside: Road['beside'], character: number) => Math.max(0, ...beside.map(({ y }) => y + character * feet));

/** Durağın adı durağının en çok bu katı kadar genişler; karakter bu payın dışında durur. */
export const stopNameRoom = 1.75;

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

/**
 * Telefonda duraklar iki yana sırayla dizilir, yol dışarıdan dolanıp aşağı iner. Kıvrımın içinde karakterin yeri kalır:
 * adın en geniş hâlinin yanında, yolun iç tarafında. Yazı ne kadar büyürse büyüsün adla karakter yan yanadır.
 */
function tallRoad(count: number): Road {
  const width = 320;
  const stop = 96;
  const step = 224;
  const character = 144;
  // Yol damgaya bu uzaklıkta başlar ve biter.
  const reach = stop / 2 + 14;
  const stops = Array.from({ length: count }, (_, index): Spot => ({ x: index % 2 ? width - 84 : 84, y: stop / 2 + index * step, turn: 0 }));
  // Son duraktan yol çıkmaz: karakter yukarıda, damganın hizasında durur.
  const beside = stops.map(({ x, y }, index) => ({ x: x + (index % 2 ? -122 : 122), y: y + (index === count - 1 ? 44 : 80) }));
  return {
    width,
    height: Math.max(0, count - 1) * step + stop,
    stop,
    print: 24,
    character,
    floor: floorOf(beside, character),
    stops,
    prints: stops.slice(1).map((next, index) => {
      const from = stops[index]!;
      const way = Math.sign(next.x - from.x);
      const corner: Point = [next.x + way * 44, from.y];
      return printsAlong([[from.x + way * reach, from.y], corner, corner, [next.x + way * 28, next.y - reach + 1]], 8 * way);
    }),
    beside,
  };
}

/** Sıralar dengeli dolar: beş şehir 3 + 2, yedi şehir 4 + 3. */
const columnsOf = (count: number) => (count <= 4 ? Math.max(2, count) : count <= 6 || count === 9 ? 3 : 4);

/** Geniş kapta duraklar bir yukarı bir aşağı dizilir. Sıra bitince yol dışarıdan döner, alt sırada geri gelir. */
function wideRoad(count: number): Road {
  const stop = 160;
  const character = 192;
  const reach = stop / 2 + 22;
  // Üstteki duraktan yol omuz hizasının altından çıkar, alttakine üstünden varır: karakterin ayağı ve başı ize değmez.
  const shoulder = 18;
  const foot = 11;
  const columns = columnsOf(count);
  const side = count > columns ? 88 : 0;
  const width = columns * roadColumn + side * 2;
  // Üstte 76 birim boştur: ilk sıradaki karakter damgadan yüksek durur.
  const places = Array.from({ length: count }, (_, index) => {
    const line = Math.floor(index / columns);
    const way = line % 2 ? -1 : 1;
    const at = way === 1 ? index % columns : columns - 1 - (index % columns);
    const low = at % 2 === 1;
    return { x: count === 1 ? width / 2 : side + (at + 0.5) * roadColumn, y: 76 + stop / 2 + line * 320 + (low ? 120 : 0), way, low, line };
  });
  // Üstteki durağın üst köşesi, alttakinin yolun geldiği yandaki alt köşesi hep boştur. Altta karakter uzun adın da dışında kalır.
  const beside = places.map(({ x, y, way, low }) => (low ? { x: x - way * 130, y: y + 83 } : { x: x + way * 122, y: y - 93 }));
  return {
    width,
    height: Math.max(...places.map(({ y }) => y), 0) + stop / 2,
    stop,
    print: 32,
    character,
    floor: floorOf(beside, character),
    stops: places.map(({ x, y }) => ({ x, y, turn: 0 })),
    prints: places.slice(1).map((next, index) => {
      const from = places[index]!;
      const start: Point = [from.x + from.way * reach, from.y + (from.low ? 0 : shoulder)];
      const landing = next.y - (next.low ? shoulder : 0);
      if (from.line !== next.line) {
        const out = start[0] + from.way * 128;
        return printsAlong([start, [out, start[1]], [out, landing], [start[0], landing]], foot * from.way, printsPerRoad * 2);
      }
      const end: Point = [next.x - from.way * reach, landing];
      return printsAlong([start, [end[0], start[1]], [start[0], end[1]], end], foot * from.way);
    }),
    beside,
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

/** Karakterin yeri: yürürken sıradaki izin üstünde, dururken durağın üstünde. Damgalı durakta damganın yanında durur. */
export function characterSpot({ stops, prints, beside, print }: Road, trip: Trip, steps: number): { x: number; y: number; faces: 1 | -1 } {
  const { at, to } = trip;
  const here = stops[at] ?? { x: 0, y: 0, turn: 0 };
  if (to === null) {
    const next = stops[at + 1] ?? stops[at - 1];
    const { x, y } = (isStamped(trip, at) && beside[at]) || here;
    return { x, y, faces: next && next.x < here.x ? -1 : 1 };
  }
  const road = prints.slice(Math.min(at, to), Math.max(at, to)).flat();
  const way = to > at ? road : [...road].reverse();
  // Yüzü attığı adıma dönüktür: birden çok durak geçerken yol bir sağa bir sola kıvrılır. Yana bir iz kadar bile gitmeyen adımda yönü değişmez.
  let last: Pick<Spot, 'x' | 'y'> = here;
  let faces: 1 | -1 = (stops[to] ?? here).x < here.x ? -1 : 1;
  for (let step = 0; step <= trip.step; step += 1) {
    const next = way[Math.min(way.length, Math.ceil((step + 1) * (way.length / steps))) - 1] ?? last;
    if (Math.abs(next.x - last.x) > print) faces = next.x < last.x ? -1 : 1;
    last = next;
  }
  return { x: last.x, y: last.y, faces };
}
