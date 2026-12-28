import { boundsOf, flatten, parsePath, subpaths } from '../../icons/build/lib/path.ts';

const number = /^[\s,]*([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/i;
const round = (value: number) => Number(value.toFixed(3));

type Polygons = ReturnType<typeof flatten>;
/** İki parçanın kenarları kesişiyor mu? */
const cross = (one: Polygons, two: Polygons): boolean => {
  const side = ([ax, ay]: readonly [number, number], [bx, by]: readonly [number, number], [x, y]: readonly [number, number]) => Math.sign((bx - ax) * (y - ay) - (by - ay) * (x - ax));
  const edges = (polygons: Polygons) => polygons.flatMap((points) => points.map((point, index) => [point, points[(index + 1) % points.length]!] as const));
  const others = edges(two);
  return edges(one).some(([a, b]) => others.some(([c, d]) => side(a, b, c) * side(a, b, d) < 0 && side(c, d, a) * side(c, d, b) < 0));
};

/**
 * Logonun yolunu harf harf okunur hâle getirir: her harf `M` ile, içindeki delik ya da noktası `m` ile başlar; harfler soldan sağa dizilir.
 * Değişken fontta bir harf üst üste binen birkaç parçadan oluşur; kesişen parçalar aynı harftir.
 * Yalnızca başlangıç noktaları yeniden yazılır, eğriler dosyadaki gibi kalır. Açılış harfleri böyle ayırır, veri iki kez taşınmaz.
 */
export function byLetter(d: string): string {
  const texts = d.match(/m[^m]*/gi) ?? [];
  const parts = subpaths(parsePath(d)).map((segments, index) => {
    const text = texts[index]!;
    let rest = text.slice(1);
    for (let each = 0; each < 2; each++) rest = rest.replace(number, '');
    // `M` ile gelen ek noktalar düz çizgidir; harf büyüklüğü mutlak mı göreli mi olduğunu söyler.
    const line = number.test(rest) ? (text[0] === 'M' ? 'L' : 'l') : '';
    const first = segments[0]!;
    if (first.type !== 'M') throw new Error('Logo yolu M ile başlamıyor');
    const shape = flatten(segments);
    const box = boundsOf(shape);
    return { rest: line + rest.trim(), at: first.to, left: box.x0, right: box.x1, shape };
  });
  const letters: (typeof parts)[] = [];
  for (const part of [...parts].sort((a, b) => b.right - b.left - (a.right - a.left))) {
    const home = letters.find((letter) => Math.min(letter[0]!.right, part.right) - Math.max(letter[0]!.left, part.left) > (part.right - part.left) / 2 || letter.some(({ shape }) => cross(shape, part.shape)));
    if (home) home.push(part);
    else letters.push([part]);
  }
  return letters
    .sort(([a], [b]) => a!.left - b!.left)
    .map((letter) =>
      letter
        .map(({ rest, at }, index) => {
          const from = letter[index - 1]?.at;
          return from ? `m${round(at[0] - from[0])} ${round(at[1] - from[1])}${rest}` : `M${round(at[0])} ${round(at[1])}${rest}`;
        })
        .join(''),
    )
    .join('');
}
