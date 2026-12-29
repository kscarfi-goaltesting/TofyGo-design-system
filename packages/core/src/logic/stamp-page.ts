import type { PassportStamp, StampMark } from '../components/PassportPage.ts';
import { stampMaxTilt, stampMostDrop, stampSpot } from './stamp.ts';

/** Elle basılan sayfada damgalar ikişer durur. Sayı ekranla değişmez: iz bu yüzden her boyda aynı yere düşer. */
const across = 2;
/** Damganın kendi yerinde aşağı kayabildiği pay, boyunun oranı. İzin anlamı buna bağlıdır: markayla değişmez. */
export const stampRoom = 0.16;

/** Sayfadaki bir yer. `seat` kaçıncı yer olduğudur, okuma sırasıyla. `shift` ve `drop` o yerdeki kayma: 0 sol ve üst uç, 1 sağ ve alt uç. */
export interface StampPlace {
  seat: number;
  shift: number;
  drop: number;
}
export type PlacedStamp = PassportStamp & StampPlace;
/** Kâğıdın eni ve boyu ile damganın eni, piksel. */
export interface StampSheet {
  width: number;
  height: number;
  side: number;
}

export const stampColumn = (seat: number) => seat % across;
export const stampRow = (seat: number) => Math.floor(seat / across);
/** Sayfanın sırası. Yer sayısı basılmış ve boş bütün yerlerdir. */
export const stampRows = (places: number) => Math.max(1, Math.ceil(places / across));

const within = (value: number, most: number) => Math.min(most, Math.max(0, value));
/** Kâğıttaki noktayı o yerin içine çeker. `u` sütun, `v` sıra birimidir. */
const inSeat = (seat: number, u: number, v: number): StampPlace => ({ seat, shift: within(u - stampColumn(seat), 1), drop: within(v - stampRow(seat), 1) });
/** Aynı sayı iki yere yuvarlanmasın: yerin son ucu sonrakinin başına değmez, yukarı yuvarlanan başı da öncekine düşmez. */
const ratio = (at: number, inside: number, count: number) => Math.ceil(((at + Math.min(inside, 0.99)) / count) * 1e4) / 1e4;

/** Yer, saklanan dört sayıya döner. */
export const stampMark = ({ seat, shift, drop }: StampPlace, rows: number, turn: number, ink: number): StampMark => ({
  x: ratio(stampColumn(seat), shift, across),
  y: ratio(stampRow(seat), drop, rows),
  turn: Math.round(Math.min(stampMaxTilt, Math.max(-stampMaxTilt, turn)) * 10) / 10,
  ink: Math.round(within(ink, 1) * 100) / 100,
});

/** Boş yerlerden en yakını. İz sayfanın dışına ve başka damganın üstüne düşmez: orası istenirse yanındaki boş yere oturur. */
export function nearestStampPlace(at: StampPlace, rows: number, taken: readonly StampPlace[]): StampPlace {
  const full = taken.map(({ seat }) => seat);
  if (!full.includes(at.seat)) return at;
  const [u, v] = [stampColumn(at.seat) + at.shift, stampRow(at.seat) + at.drop];
  let best = { place: at, away: Infinity };
  for (let seat = 0; seat < rows * across; seat++) {
    const place = inSeat(seat, u, v);
    const away = full.includes(seat) ? Infinity : Math.hypot(u - stampColumn(seat) - place.shift, v - stampRow(seat) - place.drop);
    if (away < best.away) best = { place, away };
  }
  return best.place;
}

/** Ok tuşu: damga önce kendi yerinde kayar, ucuna gelince o yöndeki en yakın boş yere geçer. */
export function stepStampPlace(from: StampPlace, [dx, dy]: readonly [number, number], rows: number, taken: readonly StampPlace[]): StampPlace {
  const [column, row] = [stampColumn(from.seat), stampRow(from.seat)];
  const inside = inSeat(from.seat, column + from.shift + dx / 2, row + from.drop + dy / 2);
  if (inside.shift !== from.shift || inside.drop !== from.drop) return inside;
  let next = { seat: from.seat, away: Infinity };
  for (let seat = 0; seat < rows * across; seat++) {
    const [x, y] = [stampColumn(seat) - column, stampRow(seat) - row];
    if (x * dx + y * dy > 0 && Math.hypot(x, y) < next.away && !taken.some((place) => place.seat === seat)) next = { seat, away: Math.hypot(x, y) };
  }
  // Yeni yere girdiği uçtan başlar.
  return next.seat === from.seat ? from : { seat: next.seat, shift: dx ? (1 - dx) / 2 : from.shift, drop: dy ? (1 - dy) / 2 : from.drop };
}

/** Damganın sol üst köşesi kâğıdın bu noktasındaysa yeri. İki yerin arası kayma payına sayılır. */
export function stampPlaceAt({ x, y }: { x: number; y: number }, { width, height, side }: StampSheet, rows: number): StampPlace {
  const [wide, high] = [width / across, height / rows];
  const [column, row] = [within(Math.floor((x + side / 2) / wide), across - 1), within(Math.floor((y + side / 2) / high), rows - 1)];
  return { seat: row * across + column, shift: within((x - column * wide) / (wide - side), 1), drop: within((y - row * high) / (stampRoom * side), 1) };
}

/**
 * Sayfadaki her damga kendi yerinde. Önce çocuğun bastıkları yerleşir; izi olmayan damgalar, sonra boş duranlar kalan yerlere
 * sırayla gelir. Dönen liste okuma sırasındadır.
 */
export function arrangeStamps(stamps: readonly PassportStamp[], rows = stampRows(stamps.length)): PlacedStamp[] {
  const placed: PlacedStamp[] = [];
  const rank = ({ mark, stamped }: PassportStamp) => (mark ? 0 : stamped ? 1 : 2);
  for (const stamp of [...stamps].sort((a, b) => rank(a) - rank(b))) {
    const { mark } = stamp;
    const spot = stampSpot(stamps.indexOf(stamp));
    const [u, v] = mark ? [mark.x * across, mark.y * rows] : [0, 0];
    const place = nearestStampPlace(inSeat(within(Math.floor(v), rows - 1) * across + within(Math.floor(u), across - 1), u, v), rows, placed);
    placed.push({ ...stamp, ...place, ...(!mark && { shift: spot.shift, drop: spot.drop / stampMostDrop }) });
  }
  return placed.sort((a, b) => a.seat - b.seat);
}
