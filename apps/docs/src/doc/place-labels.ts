import type { Box, Point } from './place.ts';

/** Etiketi olan parça. Kutular bileşenin sol üst köşesinden sayılır. */
export interface Tagged {
  /** Etiketin bağlanabileceği yerler: iki yandaki paydan hangisi kolaysa. */
  targets: readonly Box[];
  /** Etiketin boyu. */
  size: { width: number; height: number };
  /** Çizgisi hangi yönlere çıkabilir? Kenardaki ölçü (yükseklik) kendi yanına çıkar. */
  sides: readonly Way[];
}
export type Way = 'up' | 'down' | 'left' | 'right';
export interface Tag { box: Box; line: [Point, Point]; way: Way; /** Yazı çizginin hangi yanında. */ flag: 'start' | 'end' }

/** İki etiketin arası, çizgi ile yazının arası ve bileşene en yakın etiketin uzaklığı. */
const apart = 12;
const beside = 10;
const near = 24;
const stops = [0.5, 0.2, 0.8];

const overlap = (a: Box, b: Box, room = 0) => a.x < b.x + b.width + room && b.x < a.x + a.width + room && a.y < b.y + b.height + room && b.y < a.y + a.height + room;
const boxOf = ([from, to]: readonly [Point, Point]): Box => ({ x: Math.min(from.x, to.x), y: Math.min(from.y, to.y), width: Math.abs(from.x - to.x), height: Math.abs(from.y - to.y) });

/**
 * Ölçü etiketlerini bileşenin çevresine dizer. Her etiket bir bayraktır: dik bir çizgi parçasına iner, yazı çizginin yanında durur.
 * Çizgiler yalnızca dik gider, yazılar birbirine ve bileşene değmez. İkisi birden olmuyorsa en az bozanı seçer.
 * `view`: sahnenin sol ve sağ kenarı.
 */
export function placeLabels(tags: readonly Tagged[], body: Box, avoid: readonly Box[], view: { left: number; right: number }): Tag[] {
  const inset = (size: number, stop: number) => Math.max(Math.min(4, size / 2), Math.min(size - Math.min(4, size / 2), size * stop));
  const options = tags.map(({ targets, size, sides }) =>
    targets.flatMap((target) =>
      sides.flatMap((way) =>
        stops.flatMap((stop) =>
          [0, 1, 2, 3].flatMap((row) =>
            (['start', 'end'] as const).flatMap((flag) => {
              const flat = way === 'left' || way === 'right';
              // Yana çıkan çizginin yazısı ucundadır; satırı ve yönü değişmez.
              if (flat && (row > 0 || flag === 'end')) return [];
              const x = target.x + inset(target.width, stop);
              const y = target.y + inset(target.height, stop);
              const far = near + row * (size.height + apart);
              const line: [Point, Point] = {
                up: [{ x, y: body.y - far - size.height }, { x, y: target.y }] as [Point, Point],
                down: [{ x, y: body.y + body.height + far + size.height }, { x, y: target.y + target.height }] as [Point, Point],
                left: [{ x: body.x - near, y }, { x: target.x, y }] as [Point, Point],
                right: [{ x: body.x + body.width + near, y }, { x: target.x + target.width, y }] as [Point, Point],
              }[way];
              const [tip] = line;
              const box: Box = flat
                ? { ...size, x: way === 'left' ? tip.x - beside - size.width : tip.x + beside, y: y - size.height / 2 }
                : { ...size, x: flag === 'start' ? tip.x + beside : tip.x - beside - size.width, y: way === 'up' ? tip.y : tip.y - size.height };
              const outside = Math.max(0, view.left - box.x) + Math.max(0, box.x + size.width - view.right);
              const covered = avoid.filter((other) => overlap(boxOf(line), other, -1) && !overlap(target, other, -1)).length;
              const length = Math.abs(line[0].x - line[1].x) + Math.abs(line[0].y - line[1].y);
              // Yazı bileşenin ortasına doğru değil, dışına doğru uzar.
              const inward = !flat && (flag === 'start') !== x >= body.x + body.width / 2 ? 14 : 0;
              return [{ tag: { box, line, way, flag }, bar: boxOf(line), cost: length + covered * 260 + (outside > 0 ? 3000 + outside * 40 : 0) + Math.abs(stop - 0.5) * 12 + inward }];
            }),
          ),
        ),
      ),
    ),
  );
  type Option = (typeof options)[number][number];
  const clash = (one: Option, other: Option) =>
    (overlap(one.tag.box, other.tag.box, apart) ? 4000 : 0) + (overlap(one.bar, other.tag.box, 6) ? 1500 : 0) + (overlap(other.bar, one.tag.box, 6) ? 1500 : 0) + (overlap(one.bar, other.bar, 2) ? 900 : 0);
  /** Sırayla herkes öbürlerinin yerine bakıp en iyi yerini alır. Sonuç başlama sırasına bağlıdır; bu yüzden birkaç sıra denenir. */
  const settle = (turns: number[]) => {
    const placed: (Option | undefined)[] = tags.map(() => undefined);
    const around = (one: Option, index: number) => placed.reduce((sum, other, at) => (other && at !== index ? sum + clash(one, other) : sum), 0);
    for (let round = 0; round < 8; round++) {
      let moved = false;
      for (const index of turns) {
        let best: Option | undefined;
        let least = Number.POSITIVE_INFINITY;
        for (const choice of options[index]!) {
          const sum = choice.cost + around(choice, index);
          if (sum < least) [best, least] = [choice, sum];
        }
        if (best && best !== placed[index]) {
          placed[index] = best;
          moved = true;
        }
      }
      if (!moved) break;
    }
    const list = placed.map((one) => one!);
    return {
      tags: list.map(({ tag }) => tag),
      cost: list.reduce((sum, one, index) => sum + one.cost + around(one, index) / 2, 0),
      /** Bir ad başka bir adın ya da çizginin üstünde mi. */
      covered: list.some((one, index) => list.some((other, at) => at !== index && (overlap(one.tag.box, other.tag.box) || overlap(one.bar, other.tag.box, 1)))),
    };
  };
  const plain = tags.map((_, index) => index);
  const across = [...plain].sort((a, b) => tags[a]!.targets[0]!.x - tags[b]!.targets[0]!.x);
  const down = [...plain].sort((a, b) => tags[a]!.targets[0]!.y - tags[b]!.targets[0]!.y);
  const orders = [plain, across, down].flatMap((turns) => [turns, [...turns].reverse()]);
  let best = orders.map(settle).reduce((one, next) => (next.cost < one.cost ? next : one));
  // Bir ad hâlâ örtülüyorsa aynı sıralar başka bir etiketten başlatılır.
  for (let start = 1; best.covered && start < tags.length; start++)
    for (const turns of orders) {
      const next = settle([...turns.slice(start), ...turns.slice(0, start)]);
      if (next.cost < best.cost) best = next;
    }
  return best.tags;
}
