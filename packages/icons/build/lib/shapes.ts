// Yeni ikonların çizim parçaları. Ölçüler 24'lük ızgaradadır.
// Her parça kapalı bir alt yoldur; çizgi bile dolu lekeye çevrilir, SVG'de "stroke" kalmaz.
import {
  parsePath,
  place,
  splitCubic,
  subpaths,
  transformSegments,
  type Point,
  type Segment,
} from './path.ts';

const K = 0.5522847498307936;

const rad = (deg: number) => (deg * Math.PI) / 180;
const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]];
const sub = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const mul = (a: Point, k: number): Point => [a[0] * k, a[1] * k];
const len = (a: Point) => Math.hypot(a[0], a[1]);
const unit = (a: Point): Point => mul(a, 1 / (len(a) || 1));
const left = (a: Point): Point => [a[1], -a[0]];
const cross = (a: Point, b: Point) => a[0] * b[1] - a[1] * b[0];
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1];

/** Bir çember yayını C parçalarına çevirir. Açılar derece, saat yönü artı (y aşağı bakar). */
function arc(c: Point, r: number, from: number, to: number): Segment[] {
  const n = Math.max(1, Math.ceil(Math.abs(to - from) / 90 - 1e-9));
  const step = (to - from) / n;
  const t = (4 / 3) * Math.tan(rad(step) / 4);
  const out: Segment[] = [];
  for (let k = 0; k < n; k++) {
    const a = rad(from + k * step);
    const b = rad(from + (k + 1) * step);
    out.push({
      type: 'C',
      c1: [c[0] + r * (Math.cos(a) - t * Math.sin(a)), c[1] + r * (Math.sin(a) + t * Math.cos(a))],
      c2: [c[0] + r * (Math.cos(b) + t * Math.sin(b)), c[1] + r * (Math.sin(b) - t * Math.cos(b))],
      to: [c[0] + r * Math.cos(b), c[1] + r * Math.sin(b)],
    });
  }
  return out;
}

export function ellipse(cx: number, cy: number, rx: number, ry = rx, rotate = 0): Segment[] {
  const s: Segment[] = [
    { type: 'M', to: [rx, 0] },
    { type: 'C', c1: [rx, ry * K], c2: [rx * K, ry], to: [0, ry] },
    { type: 'C', c1: [-rx * K, ry], c2: [-rx, ry * K], to: [-rx, 0] },
    { type: 'C', c1: [-rx, -ry * K], c2: [-rx * K, -ry], to: [0, -ry] },
    { type: 'C', c1: [rx * K, -ry], c2: [rx, -ry * K], to: [rx, 0] },
    { type: 'Z' },
  ];
  return transformSegments(s, place(1, rotate, cx, cy));
}

export const circle = (cx: number, cy: number, r: number): Segment[] => ellipse(cx, cy, r);

export type Radii = number | readonly [topLeft: number, topRight: number, bottomRight: number, bottomLeft: number];

export function rect(x: number, y: number, w: number, h: number, radius: Radii = 0): Segment[] {
  const [a, b, c, d] = typeof radius === 'number' ? [radius, radius, radius, radius] : radius;
  const s: Segment[] = [{ type: 'M', to: [x + a, y] }, { type: 'L', to: [x + w - b, y] }];
  if (b) s.push(...arc([x + w - b, y + b], b, -90, 0));
  s.push({ type: 'L', to: [x + w, y + h - c] });
  if (c) s.push(...arc([x + w - c, y + h - c], c, 0, 90));
  s.push({ type: 'L', to: [x + d, y + h] });
  if (d) s.push(...arc([x + d, y + h - d], d, 90, 180));
  s.push({ type: 'L', to: [x, y + a] });
  if (a) s.push(...arc([x + a, y + a], a, 180, 270));
  s.push({ type: 'Z' });
  return s;
}

/** Solar'ın imzası olan süper kare: köşeleri yay değil, uzun ve yumuşak. */
export function squircle(x: number, y: number, w: number, h: number): Segment[] {
  const half = 'M-1 0C-1 -.4714 -1 -.7071 -.8536 -.8536C-.7071 -1 -.4714 -1 0 -1C.4714 -1 .7071 -1 .8536 -.8536C1 -.7071 1 -.4714 1 0C1 .4714 1 .7071 .8536 .8536C.7071 1 .4714 1 0 1C-.4714 1 -.7071 1 -.8536 .8536C-1 .7071 -1 .4714 -1 0Z';
  return transformSegments(parsePath(half), [w / 2, 0, 0, h / 2, x + w / 2, y + h / 2]);
}

/** Markanın şehir damgasının dış biçimi: karemsi yuvarlak, eğri kolu yarıçapın %68'i. */
export const stamp = (cx: number, cy: number, r: number): Segment[] =>
  transformSegments(parsePath('M0 -1C.68 -1 1 -.68 1 0C1 .68 .68 1 0 1C-.68 1 -1 .68 -1 0C-1 -.68 -.68 -1 0 -1Z'), [
    r,
    0,
    0,
    r,
    cx,
    cy,
  ]);

export interface StrokeOptions {
  width: number;
  /** Köşelerde orta çizginin yuvarlaklığı */
  radius?: number;
  closed?: boolean;
}

/** Kırık çizgiyi, uçları ve dış köşeleri yuvarlak dolu bir lekeye çevirir. */
export function stroke(points: readonly Point[], { width, radius = 0, closed = false }: StrokeOptions): Segment[] {
  const h = width / 2;
  const n = points.length;
  if (n === 1) return circle(points[0]![0], points[0]![1], h);

  // Bir yönde ilerleyip sol tarafın çizgisini verir.
  const side = (pts: readonly Point[], loop: boolean): Segment[] => {
    const m = pts.length;
    const out: Segment[] = [];
    const push = (p: Point) => out.push({ type: 'L', to: p });
    const last = loop ? m : m - 1;
    if (!loop) push(add(pts[0]!, mul(left(unit(sub(pts[1]!, pts[0]!))), h)));
    for (let k = loop ? 0 : 1; k < last; k++) {
      const p = pts[k]!;
      const u = unit(sub(p, pts[(k - 1 + m) % m]!));
      const v = unit(sub(pts[(k + 1) % m]!, p));
      const turn = cross(u, v);
      if (Math.abs(turn) < 1e-9) {
        push(add(p, mul(left(u), h)));
        continue;
      }
      const theta = Math.acos(Math.max(-1, Math.min(1, dot(u, v))));
      const back = radius * Math.tan(theta / 2);
      const outer = turn > 0; // sol taraf dışta
      const start = sub(p, mul(u, back));
      const center = add(start, mul(left(u), turn > 0 ? -radius : radius));
      const r = outer ? radius + h : radius - h;
      if (r > 1e-6) {
        const s0 = add(start, mul(left(u), h));
        push(s0);
        const a0 = (Math.atan2(s0[1] - center[1], s0[0] - center[0]) * 180) / Math.PI;
        const d = ((theta * 180) / Math.PI) * (turn > 0 ? 1 : -1);
        out.push(...arc(center, r, a0, a0 + d));
      } else {
        // İç köşe keskin kalır: iki iç kenarın kesiştiği yer.
        push(add(p, mul(unit(add(left(u), left(v))), h / Math.cos(theta / 2))));
      }
    }
    if (!loop) push(add(pts[m - 1]!, mul(left(unit(sub(pts[m - 1]!, pts[m - 2]!))), h)));
    return out;
  };

  const forward = side(points, closed);
  const backward = side([...points].reverse(), closed);
  const open = (s: Segment[]): Segment[] => {
    const first = s[0]!;
    if (first.type === 'Z') return s;
    return [{ type: 'M', to: first.to }, ...s.slice(1)];
  };
  if (closed) return [...open(forward), { type: 'Z' }, ...open(backward), { type: 'Z' }];

  const cap = (at: Point, dir: Point): Segment[] => {
    const a = (Math.atan2(left(dir)[1], left(dir)[0]) * 180) / Math.PI;
    return arc(at, h, a, a + 180);
  };
  return [
    ...open(forward),
    ...cap(points[n - 1]!, unit(sub(points[n - 1]!, points[n - 2]!))),
    ...backward.slice(1),
    ...cap(points[0]!, unit(sub(points[0]!, points[1]!))),
    { type: 'Z' },
  ];
}

/** Uçları yuvarlak yay çizgisi. Açılar derece; 0 sağ, 90 aşağı. */
export function arcStroke(cx: number, cy: number, r: number, from: number, to: number, width: number): Segment[] {
  const h = width / 2;
  const c: Point = [cx, cy];
  const at = (radius: number, a: number): Point => [cx + radius * Math.cos(rad(a)), cy + radius * Math.sin(rad(a))];
  return [
    { type: 'M', to: at(r + h, from) },
    ...arc(c, r + h, from, to),
    ...arc(at(r, to), h, to, to + 180),
    ...arc(c, r - h, to, from),
    ...arc(at(r, from), h, from + 180, from + 360),
    { type: 'Z' },
  ];
}

/** Halka. Kalınlık içe ve dışa eşit dağılır. */
export const ring = (cx: number, cy: number, r: number, width: number): Segment[] => [
  ...circle(cx, cy, r + width / 2),
  ...reverse(circle(cx, cy, r - width / 2)),
];

/** Köşeleri yuvarlatılmış çokgen. Üçüncü sayı o köşenin yarıçapıdır, yoksa `radius` geçerlidir. */
export function polygon(corners: readonly (readonly [x: number, y: number, r?: number])[], fallback = 0): Segment[] {
  const n = corners.length;
  const points = corners.map(([x, y]): Point => [x, y]);
  const out: Segment[] = [];
  points.forEach((p, k) => {
    const radius = corners[k]![2] ?? fallback;
    const u = unit(sub(p, points[(k - 1 + n) % n]!));
    const v = unit(sub(points[(k + 1) % n]!, p));
    const turn = cross(u, v);
    const theta = Math.acos(Math.max(-1, Math.min(1, dot(u, v))));
    if (!radius || Math.abs(turn) < 1e-9) {
      out.push({ type: k ? 'L' : 'M', to: p });
      return;
    }
    const start = sub(p, mul(u, radius * Math.tan(theta / 2)));
    const center = add(start, mul(left(u), turn > 0 ? -radius : radius));
    out.push({ type: k ? 'L' : 'M', to: start });
    const a0 = (Math.atan2(start[1] - center[1], start[0] - center[0]) * 180) / Math.PI;
    out.push(...arc(center, radius, a0, a0 + ((theta * 180) / Math.PI) * (turn > 0 ? 1 : -1)));
  });
  out.push({ type: 'Z' });
  return out;
}

export interface PawOptions {
  rotate?: number;
  /** Parmakların boyu. Küçük patide 1,5 birimlik boşluk kalsın diye küçülür; yerleri değişmez */
  toe?: number;
}

/**
 * Markanın patisi: dört parmak ve yastık, `site/kit/pati` içindeki yerleriyle.
 * size: genişlik, birim. Dönen dizide önce dört parmak, sonra yastık vardır.
 */
export function paw(cx: number, cy: number, size: number, { rotate = 0, toe = 1 }: PawOptions = {}): Segment[][] {
  const k = size / 420; // kaynakta pati 30-450 arasında, 420 birim geniş
  const m = place(k, rotate, cx, cy);
  const at = (x: number, y: number, rx: number, ry: number, deg: number) =>
    transformSegments(ellipse(x - 240, y - 199, rx * toe, ry * toe, deg), m);
  return [
    at(76, 160, 46, 54, -24),
    at(182, 86, 44, 58, -6),
    at(298, 86, 44, 58, 6),
    at(404, 160, 46, 54, 24),
    transformSegments(
      transformSegments(
        parsePath(
          'M240 175c96 0 160 58 160 122 0 48-36 73-84 73-28 0-48-12-76-12s-48 12-76 12c-48 0-84-25-84-73 0-64 64-122 160-122z',
        ),
        [1, 0, 0, 1, -240, -199],
      ),
      m,
    ),
  ];
}

/** Alt yolların yönünü çevirir. Delik açmak için: içteki yol dıştakinin tersine döner. */
export function reverse(segments: readonly Segment[]): Segment[] {
  return subpaths(segments).flatMap((sp) => {
    const nodes: { from: Point; seg: Segment }[] = [];
    let at: Point = [0, 0];
    let start: Point = [0, 0];
    for (const s of sp) {
      if (s.type === 'M') start = at = s.to;
      else if (s.type === 'Z') {
        if (len(sub(at, start)) > 1e-9) nodes.push({ from: at, seg: { type: 'L', to: start } });
        at = start;
      } else {
        nodes.push({ from: at, seg: s });
        at = s.to;
      }
    }
    const out: Segment[] = [{ type: 'M', to: at }];
    for (const { from, seg } of nodes.reverse())
      out.push(seg.type === 'C' ? { type: 'C', c1: seg.c2, c2: seg.c1, to: from } : { type: 'L', to: from });
    out.push({ type: 'Z' });
    return out;
  });
}

/** Alt yolun işaretli alanı. Artı değer saat yönü demektir (y aşağı bakar). */
export function signedArea(segments: readonly Segment[]): number {
  let area = 0;
  let at: Point = [0, 0];
  let start: Point = [0, 0];
  const line = (a: Point, b: Point) => {
    area += (a[0] * b[1] - b[0] * a[1]) / 2;
  };
  for (const s of segments) {
    if (s.type === 'M') start = at = s.to;
    else if (s.type === 'L') {
      line(at, s.to);
      at = s.to;
    } else if (s.type === 'C') {
      let p = at;
      for (let k = 1; k <= 16; k++) {
        const [l] = splitCubic(at, s.c1, s.c2, s.to, k / 16);
        const q = l[3]!;
        line(p, q);
        p = q;
      }
      at = s.to;
    } else {
      line(at, start);
      at = start;
    }
  }
  return area;
}

/** Biçimi, delikleriyle birlikte, istenen yöne çevirir. Aynı yöndeki biçimler üst üste gelince birleşir. */
export const orient = (shape: readonly Segment[], direction: 1 | -1): Segment[] => {
  const area = subpaths(shape).reduce((n, sp) => n + signedArea(sp), 0);
  return Math.sign(area) === direction ? [...shape] : reverse(shape);
};

function cubicRoots(a: number, b: number, c: number, d: number): number[] {
  // Kökler [0, 1] içinde aranır: işaret değiştiren aralıklar ikiye bölünür.
  const f = (t: number) => ((a * t + b) * t + c) * t + d;
  const out: number[] = [];
  const n = 64;
  for (let k = 0; k < n; k++) {
    let lo = k / n;
    let hi = (k + 1) / n;
    const flo = f(lo);
    if (flo === 0) {
      out.push(lo);
      continue;
    }
    if (flo * f(hi) >= 0) continue;
    for (let j = 0; j < 60; j++) {
      const mid = (lo + hi) / 2;
      if (f(lo) * f(mid) <= 0) hi = mid;
      else lo = mid;
    }
    out.push((lo + hi) / 2);
  }
  return out.filter((t) => t > 1e-6 && t < 1 - 1e-6);
}

/** Şeklin, `origin` noktasından geçen doğrunun `normal` yönündeki yarısını bırakır. */
export function clipHalfPlane(segments: readonly Segment[], origin: Point, normal: Point): Segment[] {
  const n = unit(normal);
  const dir = left(n);
  const side = (p: Point) => dot(sub(p, origin), n);
  type Piece = { from: Point; seg: Segment & { type: 'L' | 'C' } };
  const kept: Segment[] = [];
  const chains: Piece[][] = [];

  for (const sp of subpaths(segments)) {
    const pieces: Piece[] = [];
    let at: Point = [0, 0];
    let start: Point = [0, 0];
    for (const s of sp) {
      if (s.type === 'M') start = at = s.to;
      else if (s.type === 'Z') {
        if (len(sub(at, start)) > 1e-9) pieces.push({ from: at, seg: { type: 'L', to: start } });
      } else {
        if (s.type === 'L') {
          const a = side(at);
          const b = side(s.to);
          if (a * b < 0) {
            const m = add(at, mul(sub(s.to, at), a / (a - b)));
            pieces.push({ from: at, seg: { type: 'L', to: m } }, { from: m, seg: { type: 'L', to: s.to } });
          } else pieces.push({ from: at, seg: s });
        } else {
          const [p0, p1, p2, p3] = [side(at), side(s.c1), side(s.c2), side(s.to)];
          const roots = cubicRoots(-p0 + 3 * p1 - 3 * p2 + p3, 3 * p0 - 6 * p1 + 3 * p2, -3 * p0 + 3 * p1, p0);
          let rest: Point[] = [at, s.c1, s.c2, s.to];
          let done = 0;
          for (const t of roots) {
            const [l, r] = splitCubic(rest[0]!, rest[1]!, rest[2]!, rest[3]!, (t - done) / (1 - done));
            pieces.push({ from: l[0]!, seg: { type: 'C', c1: l[1]!, c2: l[2]!, to: l[3]! } });
            rest = r;
            done = t;
          }
          pieces.push({ from: rest[0]!, seg: { type: 'C', c1: rest[1]!, c2: rest[2]!, to: rest[3]! } });
        }
        at = s.to;
      }
    }
    const inside = pieces.map(({ from, seg }) => {
      const mid =
        seg.type === 'L' ? mul(add(from, seg.to), 0.5) : splitCubic(from, seg.c1, seg.c2, seg.to, 0.5)[0][3]!;
      return side(mid) >= 0;
    });
    if (inside.every(Boolean)) {
      kept.push(...sp);
      continue;
    }
    if (!inside.some(Boolean)) continue;
    const first = inside.findIndex((v, k) => v && !inside[(k - 1 + inside.length) % inside.length]);
    let chain: Piece[] | null = null;
    for (let k = 0; k < pieces.length; k++) {
      const j = (first + k) % pieces.length;
      if (!inside[j]) {
        chain = null;
        continue;
      }
      if (!chain) chains.push((chain = []));
      chain.push(pieces[j]!);
    }
  }

  // Kesik kenar boyunca uçları sırala; komşu çiftler şeklin içini kapatır.
  const ends = chains.flatMap((c, k) => [
    { chain: k, start: true, at: dot(sub(c[0]!.from, origin), dir) },
    { chain: k, start: false, at: dot(sub(c[c.length - 1]!.seg.to, origin), dir) },
  ]);
  ends.sort((p, q) => p.at - q.at);
  const next = new Map<number, number>();
  for (let k = 0; k + 1 < ends.length; k += 2) {
    const a = ends[k]!;
    const b = ends[k + 1]!;
    if (a.start === b.start) throw new Error('Kesik çizgisi şekli çözülemeyecek bir yerden kesiyor');
    next.set(a.start ? b.chain : a.chain, a.start ? a.chain : b.chain);
  }
  const used = new Set<number>();
  for (let k = 0; k < chains.length; k++) {
    if (used.has(k)) continue;
    let j = k;
    kept.push({ type: 'M', to: chains[k]![0]!.from });
    do {
      used.add(j);
      kept.push(...chains[j]!.map((p) => p.seg));
      j = next.get(j)!;
      if (j !== k) kept.push({ type: 'L', to: chains[j]![0]!.from });
    } while (j !== k);
    kept.push({ type: 'Z' });
  }
  return kept;
}

/** Şekilden, a-b doğrusu boyunca `width` genişliğinde bir bant keser. */
export function cutBand(segments: readonly Segment[], a: Point, b: Point, width: number): Segment[] {
  const n = left(unit(sub(b, a)));
  const h = width / 2;
  return [
    ...clipHalfPlane(segments, add(a, mul(n, h)), n),
    ...clipHalfPlane(segments, sub(a, mul(n, h)), mul(n, -1)),
  ];
}
