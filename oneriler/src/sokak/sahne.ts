// Markanın çiziminden, çizgisine dokunmadan bir gece sahnesi: aynı yollar, gece renkleriyle.
// Burada hiçbir çizimin adı, rengi ve yeri yazmaz. Hepsi çizimin yanındaki gece dosyasındadır, ikisi de markanındır.
import day from '@cizim/scene/london.svg?raw';
import night from './gece.json';

type Box = [left: number, top: number, right: number, bottom: number];
/** Yolun kapladığı kutu. Çizimin yolları yalnızca M, L, H, V, C, S ve küçük harflilerini kullanır. */
function boxOf(d: string): Box {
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

/** Gece ayrıca çizilen parçalar: gök ışığın altında kalır, camlar tek tek yanar. */
const apart: Record<string, { d: string; box: Box }[]> = { sky: [], lamp: [], panes: [] };
const nameOf = (color: string, [left, top, right, bottom]: Box) =>
  night.parts.find(({ color: of, within: [x, y, toX, toY], narrower = Infinity, taller = 0 }) =>
    of === color && left >= x! && top >= y! && right <= toX! && bottom <= toY! && right - left < narrower && bottom - top > taller)?.name;

export const layers = [...day.matchAll(/<path fill="(#[0-9a-f]+)"[^>]*?\sd="([^"]+)"/g)].map(([, color, path]) => ({
  fill: night.colors[color as keyof typeof night.colors],
  d: path!
    .match(/M[^M]*/g)!
    .filter((d) => {
      const box = boxOf(d);
      const name = nameOf(color!, box);
      if (name) apart[name]!.push({ d, box });
      return !name;
    })
    .join(''),
}));

export const { sky, light, glass, size } = night;
export const lamp = apart.lamp!.map(({ d }) => d).join('');
const away = ({ box: [left, top, right, bottom] }: { box: Box }) => Math.hypot((left + right) / 2 - light.x, (top + bottom) / 2 - light.y);
/** Camlar lambaya yakınlık sırasıyla. */
export const windows = apart.panes!.sort((a, b) => away(a) - away(b)).map(({ d }) => d);

/**
 * Kartın boyuna göre kesit. Lamba hep içeridedir, iki sıra pencere hep bütündür.
 * Kart genişledikçe sokak uzar; yükseldikçe önce gök, sonra kaldırım açılır.
 */
export function viewOf(width: number, height: number): string {
  const [wide] = size as [number, number];
  const { sky: top, lamp: cap, panes: sill, tallest } = night.view;
  // Bir pencerenin gözü en az 10 piksel kalsın diye bir piksele en çok 11 birim düşer.
  const near = Math.max(sill - cap, Math.min(tallest, height * 11));
  const down = Math.min((wide * height) / width, near);
  const across = (down * width) / height;
  const left = Math.min(Math.max(light.x - across / 2, 0), wide - across);
  return [left, Math.max(top, sill - down), across, down].map(Math.round).join(' ');
}
