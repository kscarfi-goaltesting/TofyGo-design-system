// Küçük bir kukla: parçalar bir kez yazılır; Lottie, canlı SVG ve duran kare aynı tanımdan çıkar.

/** Kübik eğrilerden oluşan kapalı yol: başlangıç noktası ve her parça için altı sayı. */
export interface Shape {
  start: [number, number];
  curves: number[][];
  fill: string;
}
export type Ease = [number, number, number, number];
/** Zaman (ms), değer ve oradan sonrakine giden eğri */
export type Key<T> = [at: number, value: T, ease?: Ease];
export interface Tracks {
  move?: Key<[number, number]>[];
  rotate?: Key<number>[];
  scale?: Key<[number, number]>[];
}
export interface Part {
  id: string;
  /** Dönme ve büyüme noktası */
  at: [number, number];
  shapes?: Shape[];
  /** Bu parçayla birlikte kıpırdayanlar. Sıra alttan üstedir. */
  parts?: Part[];
}
export interface Clip {
  name: string;
  duration: number;
  loop: boolean;
  /** Duruşun alındığı an (ms) */
  still: number;
  tracks: Record<string, Tracks>;
}
export const SIZE = 512;
const FPS = 60;

const round = (v: number, digits = 1): number => Number(v.toFixed(digits)) + 0;

/** `M`, `L`, `C`, `Q` ve `Z` okur; hepsi mutlak koordinattır. */
export function path(d: string, fill: string): Shape {
  const tokens = d.match(/[MLCQZ]|-?\d*\.?\d+/g) ?? [];
  let index = 0;
  const next = (): number => Number(tokens[index++]);
  let [x, y] = [0, 0];
  let start: [number, number] = [0, 0];
  const curves: number[][] = [];
  const line = (tx: number, ty: number): void => void curves.push([x + (tx - x) / 3, y + (ty - y) / 3, x + ((tx - x) * 2) / 3, y + ((ty - y) * 2) / 3, tx, ty]);
  for (let command = ''; index < tokens.length; ) {
    if (/[MLCQZ]/.test(tokens[index]!)) command = tokens[index++]!;
    if (command === 'M') [x, y] = start = [next(), next()];
    else if (command === 'Z') {
      if (Math.hypot(start[0] - x, start[1] - y) > 0.05) line(...start);
      break;
    } else if (command === 'L') {
      const to = [next(), next()] as const;
      line(...to);
      [x, y] = to;
    } else {
      let points = [next(), next(), next(), next()];
      if (command === 'C') points = [...points, next(), next()];
      else {
        const [cx, cy, tx, ty] = points as [number, number, number, number];
        points = [x + ((cx - x) * 2) / 3, y + ((cy - y) * 2) / 3, tx + ((cx - tx) * 2) / 3, ty + ((cy - ty) * 2) / 3, tx, ty];
      }
      curves.push(points);
      [x, y] = [points[4]!, points[5]!];
    }
  }
  return { start, curves, fill };
}
const K = 0.5523;
export const ellipse = (cx: number, cy: number, rx: number, ry: number, fill: string): Shape => ({
  start: [cx, cy - ry],
  curves: [
    [cx + rx * K, cy - ry, cx + rx, cy - ry * K, cx + rx, cy],
    [cx + rx, cy + ry * K, cx + rx * K, cy + ry, cx, cy + ry],
    [cx - rx * K, cy + ry, cx - rx, cy + ry * K, cx - rx, cy],
    [cx - rx, cy - ry * K, cx - rx * K, cy - ry, cx, cy - ry],
  ],
  fill,
});
/** Şekli bir noktanın çevresinde döndürür. */
export function turn({ start, curves, fill }: Shape, degrees: number, [ox, oy]: [number, number], paint = fill): Shape {
  const [s, c] = [Math.sin((degrees * Math.PI) / 180), Math.cos((degrees * Math.PI) / 180)];
  const at = (x: number, y: number): [number, number] => [ox + (x - ox) * c - (y - oy) * s, oy + (x - ox) * s + (y - oy) * c];
  return { start: at(...start), curves: curves.map((p) => [0, 2, 4].flatMap((i) => at(p[i]!, p[i + 1]!))), fill: paint };
}
/** Bütün parçaları bir noktaya doğru küçültür. */
export const shrink = (parts: Part[], by: number, [ox, oy]: [number, number]): Part[] => {
  const at = (x: number, y: number): [number, number] => [ox + (x - ox) * by, oy + (y - oy) * by];
  return parts.map((part) => ({
    ...part,
    at: at(...part.at).map((v) => round(v)) as [number, number],
    ...(part.shapes && { shapes: part.shapes.map(({ start, curves, fill }) => ({ start: at(...start), curves: curves.map((p) => [0, 2, 4].flatMap((i) => at(p[i]!, p[i + 1]!))), fill })) }),
    ...(part.parts && { parts: shrink(part.parts, by, [ox, oy]) }),
  }));
};
export const toPath = ({ start, curves }: Shape): string => `M${start.map((v) => round(v)).join(' ')}${curves.map((p) => `C${p.map((v) => round(v)).join(' ')}`).join('')}Z`;

const LINEAR: Ease = [0, 0, 1, 1];
function bezier([x1, y1, x2, y2]: Ease, x: number): number {
  let t = x;
  const at = (a: number, b: number, u: number): number => 3 * a * u * (1 - u) ** 2 + 3 * b * u ** 2 * (1 - u) + u ** 3;
  for (let low = 0, high = 1, i = 0; i < 40; i++) {
    t = (low + high) / 2;
    if (at(x1, x2, t) < x) low = t;
    else high = t;
  }
  return at(y1, y2, t);
}
function valueAt(keys: Key<number | [number, number]>[] | undefined, time: number, rest: number[]): number[] {
  if (!keys?.length) return rest;
  const list = (v: number | [number, number]): number[] => (Array.isArray(v) ? v : [v]);
  const next = keys.findIndex(([at]) => at > time);
  if (next === 0) return list(keys[0]![1]);
  if (next < 0) return list(keys.at(-1)![1]);
  const [from, to] = [keys[next - 1]!, keys[next]!];
  const progress = bezier(from[2] ?? LINEAR, (time - from[0]) / (to[0] - from[0]));
  return list(from[1]).map((v, i) => v + (list(to[1])[i]! - v) * progress);
}

/** Anahtar anlar tam kareye oturur: Lottie kareyle, canlı SVG saniyeyle sayar, ikisi ancak böyle aynı duruşu çizer. */
export const onFrames = (clip: Clip): Clip => {
  const snap = (ms: number): number => (Math.round((ms * FPS) / 1000) * 1000) / FPS;
  const keys = <T>(list: Key<T>[] | undefined) => list?.map(([at, ...rest]) => [snap(at), ...rest] as Key<T>);
  return {
    ...clip,
    still: snap(clip.still),
    tracks: Object.fromEntries(Object.entries(clip.tracks).map(([part, { move, rotate, scale }]) => [part, { ...(move && { move: keys(move)! }), ...(rotate && { rotate: keys(rotate)! }), ...(scale && { scale: keys(scale)! }) }])),
  };
};

const walk = (parts: Part[], visit: (part: Part, parent?: Part) => void, parent?: Part): void =>
  parts.forEach((part) => {
    visit(part, parent);
    walk(part.parts ?? [], visit, part);
  });

export function toLottie(parts: Part[], clip: Clip, brand: string): string {
  const frame = (ms: number): number => Math.round((ms * FPS) / 1000);
  const all: { part: Part; parent?: Part }[] = [];
  walk(parts, (part, parent) => void all.push({ part, ...(parent && { parent }) }));
  const index = new Map(all.map(({ part }, i) => [part.id, all.length - i]));
  const animated = (keys: Key<number | [number, number]>[] | undefined, value: (v: number[]) => number[], rest: number[]): object => {
    const list = (v: number | [number, number]): number[] => value(Array.isArray(v) ? v : [v]);
    if (!keys?.length) return { a: 0, k: rest.length === 1 ? rest[0] : rest };
    return {
      a: 1,
      k: keys.map(([at, v, ease = LINEAR], i) => {
        const s = list(v);
        if (i === keys.length - 1) return { t: frame(at), s };
        const same = (n: number): number[] => s.map(() => n);
        return { t: frame(at), s, o: { x: same(ease[0]), y: same(ease[1]) }, i: { x: same(ease[2]), y: same(ease[3]) } };
      }),
    };
  };
  const colour = (hex: string): number[] => [1, 3, 5].map((i) => round(parseInt(hex.slice(i, i + 2), 16) / 255, 3));
  const layers = all.map(({ part, parent }) => {
    const { move, rotate, scale } = clip.tracks[part.id] ?? {};
    const [x, y] = part.at;
    const groups = [...(part.shapes ?? [])].reverse().map(({ start, curves, fill }) => {
      const points = [start, ...curves.slice(0, -1).map((p) => [p[4]!, p[5]!])];
      return {
        ty: 'gr',
        it: [
          {
            ty: 'sh',
            ks: {
              a: 0,
              k: {
                c: true,
                v: points.map((p) => p.map((v) => round(v))),
                i: points.map(([px, py], n) => { const p = curves.at(n - 1)!; return [round(p[2]! - px!), round(p[3]! - py!)]; }),
                o: points.map(([px, py], n) => { const p = curves[n]!; return [round(p[0]! - px!), round(p[1]! - py!)]; }),
              },
            },
          },
          { ty: 'fl', c: { a: 0, k: colour(fill) }, o: { a: 0, k: 100 }, r: 1 },
          { ty: 'tr', p: { a: 0, k: [0, 0] }, a: { a: 0, k: [0, 0] }, s: { a: 0, k: [100, 100] }, r: { a: 0, k: 0 }, o: { a: 0, k: 100 } },
        ],
      };
    });
    return {
      ddd: 0, ind: index.get(part.id), ty: groups.length ? 4 : 3, nm: part.id, ...(parent && { parent: index.get(parent.id) }), sr: 1, ip: 0, op: frame(clip.duration), st: 0, bm: 0,
      ks: {
        o: { a: 0, k: groups.length ? 100 : 0 },
        r: animated(rotate, (v) => v, [0]),
        p: animated(move, ([dx, dy]) => [round(x + dx!), round(y + dy!), 0], [x, y, 0]),
        a: { a: 0, k: [x, y, 0] },
        s: animated(scale, ([sx, sy]) => [round(sx! * 100, 2), round(sy! * 100, 2), 100], [100, 100, 100]),
      },
      ...(groups.length && { shapes: groups }),
    };
  });
  return `${JSON.stringify({ v: '5.13.0', fr: FPS, ip: 0, op: frame(clip.duration), w: SIZE, h: SIZE, nm: `${brand}-${clip.name}`, ddd: 0, assets: [], layers: layers.reverse() })}\n`;
}

const draw = (parts: Part[], open: (part: Part) => string): string =>
  parts.map((part) => `<g${open(part)}>${(part.shapes ?? []).map((shape) => `<path fill="${shape.fill}" d="${toPath(shape)}"/>`).join('')}${draw(part.parts ?? [], open)}</g>`).join('');
const pose = (tracks: Tracks | undefined, time: number) => {
  const [dx, dy] = valueAt(tracks?.move, time, [0, 0]) as [number, number];
  const [angle] = valueAt(tracks?.rotate, time, [0]) as [number];
  const [sx, sy] = valueAt(tracks?.scale, time, [1, 1]) as [number, number];
  return { dx, dy, angle, sx, sy };
};

/** O andaki duruş, düz SVG. */
export function toStill(parts: Part[], clip: Clip, title: string, time = clip.still): string {
  const open = (part: Part): string => {
    const { dx, dy, angle, sx, sy } = pose(clip.tracks[part.id], time);
    const [x, y] = part.at;
    const steps = [
      ...(dx || dy ? [`translate(${round(dx)} ${round(dy)})`] : []),
      ...(angle % 360 ? [`rotate(${round(angle % 360)} ${x} ${y})`] : []),
      ...(sx !== 1 || sy !== 1 ? [`translate(${x} ${y}) scale(${round(sx, 3)} ${round(sy, 3)}) translate(${-x} ${-y})`] : []),
    ];
    return steps.length ? ` transform="${steps.join(' ')}"` : '';
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" role="img"><title>${title}</title>${draw(parts, open)}</svg>\n`;
}

/** Kıpırdayan SVG. Azaltılmış harekette onun yerine duran kare görünür. */
export function toLive(parts: Part[], clip: Clip, title: string): string {
  const id = `ds-${clip.name}`;
  const rules: string[] = [];
  walk(parts, (part) => {
    const tracks = clip.tracks[part.id];
    if (!tracks) return;
    const name = `${id}-${part.id}`;
    const run: string[] = [];
    const add = (property: 'translate' | 'rotate' | 'scale', keys: Key<number | [number, number]>[] | undefined, write: (v: number[]) => string): void => {
      if (!keys?.length) return;
      run.push(`${name}-${property[0]} ${clip.duration}ms ${clip.loop ? 'infinite' : 'both'}`);
      const steps = keys.map(([at, v, ease = LINEAR], i) => `${round((at / clip.duration) * 100, 3)}%{${property}:${write(Array.isArray(v) ? v : [v])}${i < keys.length - 1 ? `;animation-timing-function:cubic-bezier(${ease.join(',')})` : ''}}`);
      if (keys.at(-1)![0] < clip.duration) steps.push(`100%{${property}:${write([keys.at(-1)![1]].flat())}}`);
      rules.push(`@keyframes ${name}-${property[0]}{${steps.join('')}}`);
    };
    add('translate', tracks.move, ([x, y]) => `${round(x!)}px ${round(y!)}px`);
    add('rotate', tracks.rotate, ([a]) => `${round(a!)}deg`);
    add('scale', tracks.scale, ([x, y]) => `${round(x!, 3)} ${round(y!, 3)}`);
    rules.push(`.${name}{transform-origin:${part.at.map((v) => `${v}px`).join(' ')};animation:${run.join(',')}}`);
  });
  const style = `.${id}-still{display:none}@media(prefers-reduced-motion:reduce){.${id}-live{display:none}.${id}-still{display:inline}}${rules.join('')}`;
  const still = toStill(parts, clip, title).replace(/^.*?<\/title>/s, '').replace(/<\/svg>\s*$/, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" role="img"><title>${title}</title><style>${style}</style><g class="${id}-live">${draw(parts, (part) => (clip.tracks[part.id] ? ` class="${id}-${part.id}"` : ''))}</g><g class="${id}-still">${still}</g></svg>\n`;
}
