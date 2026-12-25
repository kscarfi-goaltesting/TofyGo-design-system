import { boundsOf, flatten, parsePath, subpaths } from '../../icons/build/lib/path.ts';

const number = /^[\s,]*([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/i;
const round = (value: number) => Number(value.toFixed(3));

/**
 * Logonun yolunu harf harf okunur hâle getirir: her harf `M` ile, içindeki delik ya da noktası `m` ile başlar; harfler soldan sağa dizilir.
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
    const box = boundsOf(flatten(segments));
    return { rest: line + rest.trim(), at: first.to, left: box.x0, right: box.x1 };
  });
  const letters: (typeof parts)[] = [];
  for (const part of [...parts].sort((a, b) => b.right - b.left - (a.right - a.left))) {
    const home = letters.find(([whole]) => Math.min(whole!.right, part.right) - Math.max(whole!.left, part.left) > (part.right - part.left) / 2);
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
