import type { Box, Point } from './place.ts';
import type { ScreenPart, SeenScreen } from './screen-parts-read.ts';

/** Cihazın çerçevesi (px). Numara onun üstünde durur, ekranın içini örtmez. */
export const rim = 8;
/** Yazı boyuyla büyüyen ölçüler (rem): adın eni, boyu, iki adın arası ve numaraya giden çizgi. */
const label = { width: 13.5, height: 3, gap: 0.5, line: 2.75 };
/** İki numaranın ortaları arasında en az bu kadar yer kalır (px). */
const apart = 36;
/** Bundan dar cihazda numara hep çerçevededir: ekranın içinde boş yer yoktur. */
const handheld = 600;
/** Parça çerçeveye bu kadar yakınsa numarası çerçevededir (px). */
const near = 40;
/** Dairenin yarısı ve uzaktaki parçanın kenarına uzaklığı (px): numara parçanın hemen dışındadır. */
const radius = 16;
const lift = radius + 4;
/** Komşu parçanın kenarına bundan az değen numara onu örtmüş sayılmaz (px). */
const brush = 4;
/** Birkaç parça taşıyan kabın numarası üst kenarından bu kadar aşağıdadır (px). Ortada dursa içindekilerden birininki sanılırdı. */
const high = 20;
/** Aradaki fark bundan azsa iki numara aynı hizadadır: soldaki önce gelir. */
const level = 16;

type Side = 'left' | 'right';
interface Spot extends Point { side: Side; framed: boolean; cost: number }
export interface Mark {
  part: ScreenPart;
  /** Numaranın ortası, cihazın dış köşesinden. */
  at: Point;
  /** Yanda duran adın kutusu ve çizginin ona değdiği yer. Yanda yer yoksa adlar cihazın altındadır. */
  label?: Box & { from: Point };
}
interface Device { width: number; height: number; scale: number }

/** Cihazın iki yanında bir adla çizgisi kadar yer var mı? `spare`: cihazın dışında kalan genişlik. */
export const fitsBeside = (spare: number, rem: number) => spare / 2 >= (label.width + label.line) * rem;

const holdsBox = (outer: Box, inner: Box) => outer.x <= inner.x + 1 && outer.y <= inner.y + 1 && outer.x + outer.width >= inner.x + inner.width - 1 && outer.y + outer.height >= inner.y + inner.height - 1;
/** Nokta kutunun içinde mi ya da kenarına bu kadar yakın mı? */
const touches = ({ x, y, width, height }: Box, at: Point, room: number) => at.x + room > x && at.x - room < x + width && at.y + room > y && at.y - room < y + height;

/**
 * Numaranın durabileceği yerler, kolayı önde. Parça çerçeveye yakınsa numara çerçevededir, uzaksa parçanın hemen dışında.
 * Uzun parçada numara kenar boyunca kayabilir; aynı parçadan birkaç tane varsa ilk üçünden birine gelir.
 */
function spotsOf(part: ScreenPart, { parts, rest, lines }: SeenScreen, { width, scale }: Device, beside: boolean): Spot[] {
  const end = rim * 2 + width * scale;
  const phone = beside || width < handheld;
  return part.boxes
    .slice(0, 3)
    .flatMap((box, turn) => {
      const [left, right, top, tall] = [rim + box.x * scale, rim + (box.x + box.width) * scale, rim + box.y * scale, box.height * scale];
      const middle = tall / 2;
      const others = [...parts.filter((other) => other !== part).flatMap(({ boxes }) => boxes), ...rest];
      const downs = [...new Set([part.holds ? Math.min(high, middle) : middle, Math.min(high, middle), Math.max(tall - high, middle)])];
      // Ekranın içinde duran numara ne komşu bileşenin ne de bir yazının üstüne gelsin.
      const inside = (x: number, y: number) => {
        const at = { x: (x - rim) / scale, y: (y - rim) / scale };
        const over = others.reduce((sum, other) => sum + (holdsBox(other, box) || !touches(other, at, (radius - brush) / scale) ? 0 : touches(other, at, 0) ? 60 : 30), 0);
        return turn * 12 + over + (lines.some((line) => touches(line, at, radius / scale)) ? 40 : 0);
      };
      const beyond: Spot[] = phone ? [] : [{ side: 'left', framed: false, x: left + lift, y: top + tall + lift, cost: 48 + inside(left + lift, top + tall + lift) }];
      return (['left', 'right'] as const)
        .flatMap((side) => {
          const away = side === 'left' ? left - rim : end - rim - right;
          const framed = phone || away <= near;
          const x = framed ? (side === 'left' ? rim / 2 : end - rim / 2) : side === 'left' ? left - lift : right + lift;
          return downs.map((down, step): Spot => ({ side, framed, x, y: top + down, cost: step * 6 + (framed ? turn * 12 + away / 10 : (side === 'left' ? 30 : 36) + inside(x, top + down)) }));
        })
        .concat(beyond);
    })
    .sort((a, b) => a.cost - b.cost);
}

/** Bütün numaraların birlikte en iyi yeri. Yarım kalan dizilişin bedeli bulunanı geçince o yol bırakılır. */
function choose(options: Spot[][]): Spot[] {
  let best = options.map(([first]) => first!);
  let least = Infinity;
  /** Kalan parçaların en ucuz hâli. */
  const rest = options.map((_, index) => options.slice(index).reduce((sum, [first]) => sum + first!.cost, 0));
  const place = (taken: Spot[], sum: number) => {
    if (sum + (rest[taken.length] ?? 0) >= least) return;
    const choices = options[taken.length];
    if (!choices) return void ([best, least] = [taken, sum]);
    for (const spot of choices)
      place(
        [...taken, spot],
        taken.reduce((cost, other) => {
          const space = Math.hypot(spot.x - other.x, spot.y - other.y);
          return cost + (space < apart ? 100 + apart - space : 0) + (spot.side === other.side ? 1 : 0);
        }, sum + spot.cost),
      );
  };
  place([], 0);
  return best;
}

/** Yukarıdan aşağı dizili yerleri en az `gap` kadar ayırır: önce aşağı iter, alttan taşanı yukarı alır. */
function spread(spots: { y: number }[], gap: number, first: number, last: number): void {
  let edge = first;
  for (const spot of spots) {
    spot.y = Math.max(spot.y, edge);
    edge = spot.y + gap;
  }
  edge = last;
  for (const spot of [...spots].reverse()) {
    spot.y = Math.min(spot.y, edge);
    edge = spot.y - gap;
  }
}

/**
 * Numaraların ve adların yeri. Numara yukarıdan aşağı, aynı hizada soldan sağa artar.
 * `top`: sağdaki ilk adın başlayabileceği yer; üstünde sahnenin anahtarı durur.
 */
export function placeParts(seen: SeenScreen, device: Device, { beside, rem, top }: { beside: boolean; rem: number; top: number }): Mark[] {
  const [wide, tall] = [rim * 2 + device.width * device.scale, rim * 2 + device.height * device.scale];
  // Yukarıdan aşağı yerleşir: eşit yerlerde ilk numara sola, sonraki sağa gelir.
  const falling = [...seen.parts].sort((a, b) => a.boxes[0]!.y - b.boxes[0]!.y);
  const marks = choose(falling.map((part) => spotsOf(part, seen, device, beside))).map((spot, index) => ({ part: falling[index]!, spot: { ...spot } }));
  const column = (side: Side) => marks.filter(({ spot }) => spot.framed && spot.side === side).sort((a, b) => a.spot.y - b.spot.y);
  for (const side of ['left', 'right'] as const) spread(column(side).map(({ spot }) => spot), apart, rim * 2, tall - rim * 2);
  const rows: (typeof marks)[] = [];
  for (const mark of marks.sort((a, b) => a.spot.y - b.spot.y)) {
    const row = rows.at(-1);
    if (row && mark.spot.y - row[0]!.spot.y < level) row.push(mark);
    else rows.push([mark]);
  }
  const ordered = rows.flatMap((row) => row.sort((a, b) => a.spot.x - b.spot.x));
  if (!beside) return ordered.map(({ part, spot: { x, y } }) => ({ part, at: { x, y } }));

  const [width, height] = [label.width * rem, label.height * rem];
  const labels = new Map<ScreenPart, NonNullable<Mark['label']>>();
  for (const side of ['left', 'right'] as const) {
    const spots = column(side).map(({ part, spot }) => ({ part, y: spot.y }));
    spread(spots, height + label.gap * rem, (side === 'right' ? top : 0) + height / 2, tall - height / 2);
    const x = side === 'left' ? -label.line * rem - width : wide + label.line * rem;
    for (const { part, y } of spots) labels.set(part, { x, y: y - height / 2, width, height, from: { x: side === 'left' ? x + width : x, y } });
  }
  return ordered.map(({ part, spot: { x, y } }) => ({ part, at: { x, y }, label: labels.get(part)! }));
}
