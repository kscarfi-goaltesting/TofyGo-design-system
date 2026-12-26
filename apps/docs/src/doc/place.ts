export interface Box { x: number; y: number; width: number; height: number }
export interface Point { x: number; y: number }

export interface Part {
  /** Parçanın kutusu. */
  box: Box;
  /** Çizginin değeceği yer: parçanın görünen kısmı. */
  target: Box;
  /** Çizginin üstünden geçmemesi gereken yazılar ve çizimler. */
  avoid: Box[];
  /** Öbür numaraların dolu ya da çerçeveli kutuları. Yakınında başka yer varken çizgi üstlerinden geçmez. */
  over?: Box[];
  /** Kutusu kesik çerçeveyle çizilen grup. */
  group?: boolean;
  /** İçinde boş yer olan parçada (saydam paylı çizim, bir ucunda yazı öbür ucunda anahtar olan satır) kenardan içeri doğru görünen ilk nokta. O hizada hiçbir şey yoksa boş döner. */
  reach?: (edge: Point, side: Side) => Point | undefined;
}
const sides = ['top', 'bottom', 'left', 'right'] as const;
export type Side = (typeof sides)[number];
export interface Spot { box: Box; at: Point; to: Point; side: Side; group?: boolean | undefined }

/** Numaranın yarıçapı, bileşene uzaklığı ve iki numaranın arası. */
export const radius = 14;
export const ring = 36;
const apart = 34;
const stops = [0.5, 0.3, 0.7, 0.15, 0.85];
const shifts = [0, -1, 1, -2, 2].map((step) => step * apart);

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const grown = ({ x, y, width, height }: Box, by: number): Box => ({ x: x - by, y: y - by, width: width + by * 2, height: height + by * 2 });

/** Doğru parçası kutunun içinden geçiyor mu. */
function crosses(from: Point, to: Point, { x, y, width, height }: Box): boolean {
  let [start, end] = [0, 1];
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  for (const [step, room] of [[-dx, from.x - x], [dx, x + width - from.x], [-dy, from.y - y], [dy, y + height - from.y]] as const) {
    if (step === 0) {
      if (room < 0) return false;
    } else if (step < 0) start = Math.max(start, room / step);
    else end = Math.min(end, room / step);
  }
  return start <= end;
}

/** Grubun içinde öbür parça da var mı. */
const holds = ({ group, box }: Spot, { box: other }: Spot) => !!group && other.x + other.width / 2 >= box.x && other.x + other.width / 2 <= box.x + box.width && other.y + other.height / 2 >= box.y && other.y + other.height / 2 <= box.y + box.height;

/** İki çizgi kesişiyor mu. */
function meet(a: Spot, b: Spot): boolean {
  const turn = (p: Point, q: Point, r: Point) => Math.sign((q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x));
  return turn(a.at, a.to, b.at) !== turn(a.at, a.to, b.to) && turn(b.at, b.to, a.at) !== turn(b.at, b.to, a.to);
}

/**
 * Numaraları bileşenin dışına, dört yanına dizer ve çizgiyle parçasına bağlar.
 * Çizgi başka bir yazının ve numaralı parçanın üstünden geçmez, boşlukta bitmez; numaralar birbirine değmez. Hepsi birden olmuyorsa en az bozanı seçer.
 * `beside`: yandaki numaranın bileşene uzaklığı. Telefonda numara bileşene yaklaşır, bileşen küçülmez.
 */
export function placeNumbers(parts: (Part | null)[], body: Box, stage: { width: number; height: number }, { allowed = sides, beside = ring }: { allowed?: readonly Side[]; beside?: number } = {}): (Spot | null)[] {
  const line: Record<Side, number> = { top: body.y - ring, bottom: body.y + body.height + ring, left: body.x - beside, right: body.x + body.width + beside };
  /** Kolay yer önde durur: aramada sonrakilere bakılmadan geçilir. */
  const options = parts.map((part) => {
    if (!part) return [];
    const { box, target, avoid, over = [], group, reach } = part;
    return allowed.flatMap((side) =>
      stops.flatMap((stop) =>
        shifts.map((shift) => {
          const flat = side === 'top' || side === 'bottom';
          const inset = (size: number) => Math.min(6, size / 2);
          const along = flat ? target.x + Math.max(inset(target.width), Math.min(target.width - inset(target.width), target.width * stop)) : target.y + Math.max(inset(target.height), Math.min(target.height - inset(target.height), target.height * stop));
          const edge = { top: target.y, bottom: target.y + target.height, left: target.x, right: target.x + target.width }[side];
          const rim = flat ? { x: along, y: edge } : { x: edge, y: along };
          const met = reach ? reach(rim, side) : rim;
          const to = met ?? rim;
          const at = flat ? { x: along + shift, y: line[side] } : { x: line[side], y: along + shift };
          const outside = at.x < radius || at.y < radius || at.x > stage.width - radius || at.y > stage.height - radius;
          const covered = avoid.filter((other) => crosses(at, to, grown(other, 1))).length;
          const passed = over.filter((other) => crosses(at, to, other)).length;
          return { spot: { box, at, to, side, group }, cost: distance(at, to) + covered * 300 + passed * 120 + Math.abs(shift) * 1.5 + Math.abs(stop - 0.5) * 20 + (met ? 0 : 1200) + (outside ? 5000 : 0) };
        }),
      ),
    ).sort((a, b) => a.cost - b.cost);
  });
  type Option = (typeof options)[number][number];
  const clash = (placed: (Option | null)[], spot: Spot, index: number) =>
    placed.reduce((sum, one, at) => {
      if (!one || at === index) return sum;
      const other = one.spot;
      const near = distance(spot.at, other.at) < apart ? 3000 : 0;
      const over = crosses(spot.at, spot.to, grown({ ...other.at, width: 0, height: 0 }, radius + 2)) || crosses(other.at, other.to, grown({ ...spot.at, width: 0, height: 0 }, radius + 2)) ? 1500 : 0;
      // Grubun numarası ile içindekinin numarası aynı kenardan çıkarsa ikisi aynı yeri gösterir sanılır.
      const alike = spot.side === other.side && (holds(spot, other) || holds(other, spot)) ? 250 : 0;
      return sum + near + over + alike + (meet(spot, other) ? 800 : 0);
    }, 0);
  /** Her tur, öbürlerinin yerine bakıp her numaraya en iyi yeri yeniden arar. Sonuç başlama sırasına bağlıdır; bu yüzden birkaç sıra denenir. */
  const settle = (turns: number[]) => {
    const placed: (Option | null)[] = parts.map(() => null);
    for (let round = 0; round < 6; round++) {
      let moved = false;
      for (const index of turns) {
        let best: Option | null = null;
        let least = Number.POSITIVE_INFINITY;
        for (const choice of options[index]!) {
          if (choice.cost >= least) break;
          const cost = choice.cost + clash(placed, choice.spot, index);
          if (cost < least) [best, least] = [choice, cost];
        }
        if (best && best !== placed[index]) {
          placed[index] = best;
          moved = true;
        }
      }
      if (!moved) break;
    }
    return { spots: placed.map((one) => one && one.spot), cost: placed.reduce((sum, one, index) => (one ? sum + one.cost + clash(placed, one.spot, index) / 2 : sum), 0) };
  };
  const plain = parts.map((_, index) => index);
  const by = (axis: 'x' | 'y') => [...plain].sort((a, b) => (parts[a]?.target[axis] ?? 0) - (parts[b]?.target[axis] ?? 0));
  return [plain, by('x'), by('y')].flatMap((turns) => [turns, [...turns].reverse()]).map(settle).reduce((best, next) => (next.cost < best.cost ? next : best)).spots;
}
