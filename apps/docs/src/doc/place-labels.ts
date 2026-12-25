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
 * `room`: bileşenin sağında ve solunda kalan yer.
 */
export function placeLabels(tags: readonly Tagged[], body: Box, avoid: readonly Box[], room: number): Tag[] {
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
              const outside = Math.max(0, body.x - room - box.x) + Math.max(0, box.x + size.width - (body.x + body.width + room));
              const covered = avoid.filter((other) => overlap(boxOf(line), other, -1) && !overlap(target, other, -1)).length;
              const length = Math.abs(line[0].x - line[1].x) + Math.abs(line[0].y - line[1].y);
              // Yazı bileşenin ortasına doğru değil, dışına doğru uzar.
              const inward = !flat && (flag === 'start') !== x >= body.x + body.width / 2 ? 14 : 0;
              return [{ tag: { box, line, way, flag }, cost: length + covered * 260 + (outside > 0 ? 3000 + outside * 40 : 0) + Math.abs(stop - 0.5) * 12 + inward }];
            }),
          ),
        ),
      ),
    ),
  );
  const clash = (tag: Tag, other: Tag) =>
    (overlap(tag.box, other.box, apart) ? 4000 : 0) + (overlap(boxOf(tag.line), other.box, 6) ? 1500 : 0) + (overlap(boxOf(other.line), tag.box, 6) ? 1500 : 0) + (overlap(boxOf(tag.line), boxOf(other.line), 2) ? 900 : 0);
  /** Sırayla herkes öbürlerinin yerine bakıp en iyi yerini alır. Sonuç başlama sırasına bağlıdır; bu yüzden birkaç sıra denenir. */
  const settle = (turns: number[]) => {
    const placed: ({ tag: Tag; cost: number } | undefined)[] = tags.map(() => undefined);
    const around = (tag: Tag, index: number) => placed.reduce((sum, other, at) => (other && at !== index ? sum + clash(tag, other.tag) : sum), 0);
    for (let round = 0; round < 8; round++) {
      let moved = false;
      for (const index of turns) {
        let best: { tag: Tag; cost: number; sum: number } | undefined;
        for (const choice of options[index]!) {
          const sum = choice.cost + around(choice.tag, index);
          if (!best || sum < best.sum) best = { ...choice, sum };
        }
        if (best && best.tag !== placed[index]?.tag) {
          placed[index] = best;
          moved = true;
        }
      }
      if (!moved) break;
    }
    const list = placed.map((one) => one!);
    return { tags: list.map(({ tag }) => tag), cost: list.reduce((sum, { tag, cost }, index) => sum + cost + around(tag, index) / 2, 0) };
  };
  const plain = tags.map((_, index) => index);
  const across = [...plain].sort((a, b) => tags[a]!.targets[0]!.x - tags[b]!.targets[0]!.x);
  const down = [...plain].sort((a, b) => tags[a]!.targets[0]!.y - tags[b]!.targets[0]!.y);
  return [plain, across, down].flatMap((turns) => [turns, [...turns].reverse()]).map(settle).reduce((best, next) => (next.cost < best.cost ? next : best)).tags;
}
