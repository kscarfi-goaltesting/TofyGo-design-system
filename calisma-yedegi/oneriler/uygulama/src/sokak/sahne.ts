// Markanın Londra çiziminden, çizgisine dokunmadan bir gece sahnesi: aynı yollar, aynı paletin gece tonları.
// Camlar çizimde zaten ayrı parçadır; burada yalnızca hangisinin cam olduğu bulunur ve rengi ayrı verilir.
import london from '@cizim/scene/london.svg?raw';

interface Pane { d: string; x: number; y: number }
/** Yolun kapladığı kutu. Çizimin yolları yalnızca M, L, H, V, C, S ve küçük harflilerini kullanır. */
function boxOf(d: string): [number, number, number, number] {
  const tokens = d.match(/[A-Za-z]|-?\d*\.?\d+/g) ?? [];
  const xs: number[] = [];
  const ys: number[] = [];
  let [x, y, i, command] = [0, 0, 0, ''];
  const next = () => Number(tokens[i++]);
  while (i < tokens.length) {
    if (/[A-Za-z]/.test(tokens[i]!)) command = tokens[i++]!;
    const relative = command === command.toLowerCase();
    const kind = command.toLowerCase();
    if (kind === 'z') continue;
    if (kind === 'h') x = next() + (relative ? x : 0);
    else if (kind === 'v') y = next() + (relative ? y : 0);
    else {
      const values = Array.from({ length: kind === 'c' ? 6 : kind === 's' ? 4 : 2 }, next);
      const [endX, endY] = values.slice(-2) as [number, number];
      [x, y] = [endX + (relative ? x : 0), endY + (relative ? y : 0)];
      if (command === 'M') command = 'L';
      if (command === 'm') command = 'l';
    }
    xs.push(x);
    ys.push(y);
  }
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

const paths = [...london.matchAll(/<path fill="(#[0-9a-f]+)"[^>]*?\sd="([^"]+)"/g)].map(([, color, d]) => ({ color: color!, parts: d!.match(/M[^M]*/g)! }));
const ink = '#3a2462';
/** Sokak lambası çizimin ortasındadır; ışık oradan yayılır. */
export const lamp = { x: 4660, y: 1040 };
const panes: Pane[] = [];
const glass: string[] = [];

/** Çizimin gündüz rengi ile gece karşılığı. İkisi de markanın paletindendir. */
export const night: Record<string, string> = { '#fff4e0': 'line', '#b596e9': 'wall', '#ffd966': 'house', '#8350da': 'leaf', '#f2695a': 'post', '#3a2462': 'dark' };

export const layers = paths.map(({ color, parts }) => ({
  color: night[color]!,
  d: parts
    .filter((part) => {
      const [left, top, right, bottom] = boxOf(part);
      const [width, height] = [right - left, bottom - top];
      const x = (left + right) / 2;
      const y = (top + bottom) / 2;
      // Lambanın iki camı.
      if (color === '#ffd966' && top > 880 && bottom < 1200) return void glass.push(part);
      const upstairs = top > 1360 && bottom < 1760 && width < 120;
      const downstairs = top > 2040 && bottom < 2510 && width < 130 && height > 90 && left > 1600;
      if (color === ink && (upstairs || downstairs)) return void panes.push({ d: part, x, y });
      return true;
    })
    .join(''),
}));
export const lampGlass = glass.join('');
/** Camlar lambaya yakınlık sırasıyla. */
export const windows = panes.sort((a, b) => Math.hypot(a.x - lamp.x, a.y - lamp.y) - Math.hypot(b.x - lamp.x, b.y - lamp.y));
