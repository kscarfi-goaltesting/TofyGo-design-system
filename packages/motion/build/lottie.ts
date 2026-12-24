import { type Path, segmentCount } from './geometry.ts';
import type { Joint, Layer, Motion, Shape, Transform } from './ir.ts';
import type { Track } from './track.ts';

/** Yollar onda bir piksel duyarlıkta tam sayı yazılır, katman %10 ölçeklenir: aynı duyarlık, daha az karakter. */
const UNIT = 10;
const whole = (v: number): number => Math.round(v * UNIT) + 0;
const fixed = (v: number, digits: number): number => Number(v.toFixed(digits)) + 0;

const colour = (hex: string): number[] => [1, 3, 5].map((i) => fixed(parseInt(hex.slice(i, i + 2), 16) / 255, 3));

interface LottieShape {
  c: boolean;
  v: number[][];
  i: number[][];
  o: number[][];
}
/** Kübik yolu Lottie'nin düğüm + göreli tutamak biçimine çevirir. */
export const lottieShape = (d: Path, open: boolean): LottieShape => {
  const n = segmentCount(d);
  const p = (at: number): number[] => [whole(d[at]!), whole(d[at + 1]!)];
  const rel = (at: number, base: number[]): number[] => [whole(d[at]!) - base[0]!, whole(d[at + 1]!) - base[1]!].map((v) => v + 0);
  const v = Array.from({ length: open ? n + 1 : n }, (_, i) => p(i * 6));
  return {
    c: !open,
    v,
    i: v.map((base, i) => (open && i === 0 ? [0, 0] : rel((i === 0 ? n - 1 : i - 1) * 6 + 4, base))),
    o: v.map((base, i) => (open && i === n ? [0, 0] : rel(i * 6 + 2, base))),
  };
};

const timing = (track: Track, scalar: boolean, value: (v: number[]) => unknown): object => {
  if (track.length === 1) return { a: 0, k: value(track[0]!.v) };
  const wrap = (v: number): number | number[] => (scalar ? [v] : v);
  return {
    a: 1,
    k: track.map((key, i) => {
      if (i === track.length - 1) return { t: key.t, s: value(key.v) };
      const [x1, y1, x2, y2] = key.ease ?? [0, 0, 1, 1];
      return { t: key.t, s: value(key.v), o: { x: wrap(x1), y: wrap(y1) }, i: { x: wrap(x2), y: wrap(y2) } };
    }),
  };
};
const pathProperty = (shape: Shape): object => {
  const convert = (v: number[]): LottieShape => lottieShape(v, shape.open === true);
  if (shape.path.length === 1) return { a: 0, k: convert(shape.path[0]!.v) };
  return timing(shape.path, false, (v) => [convert(v)]);
};
const vector = (track: Track, digits: number, map = (v: number): number => v): object =>
  timing(track, true, (v) => [...v.map((x) => fixed(map(x), digits)), 0]);
const scaleProperty = (track: Track, by: number): object => timing(track, true, (v) => [...v.map((x) => fixed(x * by, 3)), 100]);
const number = (track: Track, digits: number, map = (v: number): number => v): object => {
  if (track.length === 1) return { a: 0, k: fixed(map(track[0]!.v[0]!), digits) };
  return timing(track, true, (v) => [fixed(map(v[0]!), digits)]);
};
const still = (k: unknown): object => ({ a: 0, k });

const transformProperty = (t: Transform | undefined, by: number, opacity?: Track): object => ({
  o: opacity ? number(opacity, 1) : still(100),
  r: t?.rotation ? number(t.rotation, 3) : still(0),
  p: t ? vector(t.position, 2) : still([0, 0, 0]),
  a: t ? still([...t.anchor.map((v) => fixed(v / by, 2)), 0]) : still([0, 0, 0]),
  s: t?.scale ? scaleProperty(t.scale, by) : still([100 * by, 100 * by, 100]),
});

const shapeLayer = (layer: Layer, index: number, parent: number | undefined, frames: number): object => ({
  ty: 4,
  nm: layer.name,
  ind: index,
  ...(parent === undefined ? {} : { parent }),
  ks: transformProperty(layer.transform, 1 / UNIT, layer.opacity),
  ...(layer.clip
    ? { hasMask: true, masksProperties: [{ inv: false, mode: 'a', pt: pathProperty(layer.clip), o: still(100), x: still(0) }] }
    : {}),
  // Lottie'de listenin başındaki grup üsttedir.
  shapes: [...layer.groups].reverse().map((group) => ({
    ty: 'gr',
    it: [
      ...group.shapes.map((shape) => ({ ty: 'sh', ks: pathProperty(shape) })),
      group.fill
        ? { ty: 'fl', c: still([...colour(group.fill), 1]), o: still(100), r: 1 }
        : { ty: 'st', c: still([...colour(group.stroke!), 1]), o: still(100), w: number(group.width!, 0, (v) => v * UNIT), lc: 2, lj: 2 },
      { ty: 'tr', p: still([0, 0]), a: still([0, 0]), s: still([100, 100]), r: still(0), o: still(100) },
    ],
  })),
  ip: layer.from,
  // Son karede de görünsün diye hareketin sonuna kadar süren katman bir kare fazla yazılır.
  op: layer.to >= frames ? frames + 1 : layer.to,
  st: 0,
});

const joint = (j: Joint, index: number, parent: number | undefined, frames: number): object => ({
  ty: 3,
  nm: j.name,
  ind: index,
  ...(parent === undefined ? {} : { parent }),
  ks: transformProperty(j, 1),
  ip: 0,
  op: frames + 1,
  st: 0,
});

export const toLottie = (motion: Motion): object => {
  const index = new Map(motion.joints.map((j, i) => [j.name, i + 1]));
  const parentOf = (name: string | undefined): number | undefined => (name ? index.get(name) : undefined);
  const first = motion.joints.length + 1;
  return {
    v: '5.13.0',
    fr: motion.fps,
    ip: 0,
    op: motion.frames,
    w: motion.width,
    h: motion.height,
    nm: `TofyGo-${motion.name}`,
    ddd: 0,
    assets: [],
    layers: [
      ...[...motion.layers].reverse().map((l, i) => shapeLayer(l, first + i, parentOf(l.parent), motion.frames)),
      ...motion.joints.map((j) => joint(j, index.get(j.name)!, parentOf(j.parent), motion.frames)),
    ],
    markers: (motion.markers ?? []).map((m) => ({ tm: m.from, cm: m.name, dr: m.frames })),
  };
};
