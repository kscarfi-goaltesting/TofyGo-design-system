// SVG yol verisini okur, düzleştirir, döndürür ve yazar. Bağımlılığı yoktur.

export type Point = readonly [number, number];
export type Segment =
  | { type: 'M'; to: Point }
  | { type: 'L'; to: Point }
  | { type: 'C'; c1: Point; c2: Point; to: Point }
  | { type: 'Z' };

/** Yol verisini mutlak M, L, C ve Z parçalarına çevirir. Yaylar ve ikinci derece eğriler C olur. */
export function parsePath(d: string): Segment[] {
  const out: Segment[] = [];
  let i = 0;
  let cmd = '';
  let x = 0;
  let y = 0;
  let sx = 0;
  let sy = 0;
  let lastC: Point | null = null;
  let lastQ: Point | null = null;

  const skip = () => {
    while (i < d.length && /[\s,]/.test(d[i]!)) i++;
  };
  const num = (): number => {
    skip();
    const m = /^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/.exec(d.slice(i, i + 32));
    if (!m) throw new Error(`Yol verisi okunamadı: konum ${i}, "${d.slice(i, i + 12)}"`);
    i += m[0].length;
    return Number(m[0]);
  };
  const flag = (): number => {
    skip();
    const c = d[i++];
    if (c !== '0' && c !== '1') throw new Error(`Yay bayrağı 0 ya da 1 olmalı: konum ${i}`);
    return Number(c);
  };
  const more = () => {
    skip();
    return i < d.length && /[-+.\d]/.test(d[i]!);
  };

  while (true) {
    skip();
    if (i >= d.length) break;
    if (/[a-zA-Z]/.test(d[i]!)) cmd = d[i++]!;
    else if (!cmd) throw new Error('Yol verisi komutla başlamalı');
    const rel = cmd === cmd.toLowerCase();
    const ox = rel ? x : 0;
    const oy = rel ? y : 0;
    switch (cmd.toUpperCase()) {
      case 'M': {
        x = ox + num();
        y = oy + num();
        sx = x;
        sy = y;
        out.push({ type: 'M', to: [x, y] });
        cmd = rel ? 'l' : 'L';
        lastC = lastQ = null;
        break;
      }
      case 'L':
        x = ox + num();
        y = oy + num();
        out.push({ type: 'L', to: [x, y] });
        lastC = lastQ = null;
        break;
      case 'H':
        x = ox + num();
        out.push({ type: 'L', to: [x, y] });
        lastC = lastQ = null;
        break;
      case 'V':
        y = oy + num();
        out.push({ type: 'L', to: [x, y] });
        lastC = lastQ = null;
        break;
      case 'C': {
        const c1: Point = [ox + num(), oy + num()];
        const c2: Point = [ox + num(), oy + num()];
        x = ox + num();
        y = oy + num();
        out.push({ type: 'C', c1, c2, to: [x, y] });
        lastC = c2;
        lastQ = null;
        break;
      }
      case 'S': {
        const c1: Point = lastC ? [2 * x - lastC[0], 2 * y - lastC[1]] : [x, y];
        const c2: Point = [ox + num(), oy + num()];
        x = ox + num();
        y = oy + num();
        out.push({ type: 'C', c1, c2, to: [x, y] });
        lastC = c2;
        lastQ = null;
        break;
      }
      case 'Q':
      case 'T': {
        const q: Point =
          cmd.toUpperCase() === 'Q'
            ? [ox + num(), oy + num()]
            : lastQ
              ? [2 * x - lastQ[0], 2 * y - lastQ[1]]
              : [x, y];
        const from: Point = [x, y];
        x = ox + num();
        y = oy + num();
        out.push({
          type: 'C',
          c1: [from[0] + (2 / 3) * (q[0] - from[0]), from[1] + (2 / 3) * (q[1] - from[1])],
          c2: [x + (2 / 3) * (q[0] - x), y + (2 / 3) * (q[1] - y)],
          to: [x, y],
        });
        lastQ = q;
        lastC = null;
        break;
      }
      case 'A': {
        const rx = num();
        const ry = num();
        const rot = num();
        const large = flag();
        const sweep = flag();
        const from: Point = [x, y];
        x = ox + num();
        y = oy + num();
        out.push(...arcToCubics(from, rx, ry, rot, large, sweep, [x, y]));
        lastC = lastQ = null;
        break;
      }
      case 'Z':
        out.push({ type: 'Z' });
        x = sx;
        y = sy;
        cmd = '';
        lastC = lastQ = null;
        break;
      default:
        throw new Error(`Bilinmeyen yol komutu: ${cmd}`);
    }
    if (cmd && !more()) {
      skip();
      if (i < d.length && !/[a-zA-Z]/.test(d[i]!)) throw new Error(`Yol verisi bozuk: konum ${i}`);
    }
  }
  return out;
}

function arcToCubics(
  from: Point,
  rx0: number,
  ry0: number,
  rot: number,
  large: number,
  sweep: number,
  to: Point,
): Segment[] {
  let rx = Math.abs(rx0);
  let ry = Math.abs(ry0);
  if (!rx || !ry || (from[0] === to[0] && from[1] === to[1])) return [{ type: 'L', to }];
  const phi = (rot * Math.PI) / 180;
  const cos = Math.cos(phi);
  const sin = Math.sin(phi);
  const dx = (from[0] - to[0]) / 2;
  const dy = (from[1] - to[1]) / 2;
  const x1 = cos * dx + sin * dy;
  const y1 = -sin * dx + cos * dy;
  const l = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry);
  if (l > 1) {
    rx *= Math.sqrt(l);
    ry *= Math.sqrt(l);
  }
  const sign = large === sweep ? -1 : 1;
  const top = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1;
  const k = sign * Math.sqrt(Math.max(0, top / (rx * rx * y1 * y1 + ry * ry * x1 * x1)));
  const cx1 = (k * rx * y1) / ry;
  const cy1 = (-k * ry * x1) / rx;
  const cx = cos * cx1 - sin * cy1 + (from[0] + to[0]) / 2;
  const cy = sin * cx1 + cos * cy1 + (from[1] + to[1]) / 2;
  const a0 = Math.atan2((y1 - cy1) / ry, (x1 - cx1) / rx);
  let da = Math.atan2((-y1 - cy1) / ry, (-x1 - cx1) / rx) - a0;
  if (sweep && da < 0) da += 2 * Math.PI;
  if (!sweep && da > 0) da -= 2 * Math.PI;
  const n = Math.max(1, Math.ceil(Math.abs(da) / (Math.PI / 2) - 1e-9));
  const step = da / n;
  const t = (4 / 3) * Math.tan(step / 4);
  const at = (a: number, px: number, py: number): Point => [
    cx + cos * rx * (Math.cos(a) + px * -Math.sin(a)) - sin * ry * (Math.sin(a) + py * Math.cos(a)),
    cy + sin * rx * (Math.cos(a) + px * -Math.sin(a)) + cos * ry * (Math.sin(a) + py * Math.cos(a)),
  ];
  const out: Segment[] = [];
  for (let s = 0; s < n; s++) {
    const a = a0 + s * step;
    const b = a + step;
    out.push({ type: 'C', c1: at(a, t, t), c2: at(b, -t, -t), to: s === n - 1 ? to : at(b, 0, 0) });
  }
  return out;
}

export type Polygon = Point[];

const lerp = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export function splitCubic(p0: Point, c1: Point, c2: Point, p1: Point, t: number): [Point[], Point[]] {
  const a = lerp(p0, c1, t);
  const b = lerp(c1, c2, t);
  const c = lerp(c2, p1, t);
  const e = lerp(a, b, t);
  const f = lerp(b, c, t);
  const m = lerp(e, f, t);
  return [
    [p0, a, e, m],
    [m, f, c, p1],
  ];
}

/** Eğrileri kısa doğrulara böler. Her alt yol kapalı bir çokgen olur. */
export function flatten(segments: readonly Segment[], tolerance = 0.005): Polygon[] {
  const polys: Polygon[] = [];
  let current: Point[] = [];
  let start: Point = [0, 0];
  let at: Point = [0, 0];
  const close = () => {
    if (current.length > 2) polys.push(current);
    current = [];
  };
  for (const s of segments) {
    if (s.type === 'M') {
      close();
      current = [s.to];
      start = at = s.to;
    } else if (s.type === 'L') {
      if (!current.length) current = [at];
      current.push(s.to);
      at = s.to;
    } else if (s.type === 'C') {
      if (!current.length) current = [at];
      const d1 = Math.hypot(s.c1[0] - at[0], s.c1[1] - at[1]);
      const d2 = Math.hypot(s.c2[0] - s.c1[0], s.c2[1] - s.c1[1]);
      const d3 = Math.hypot(s.to[0] - s.c2[0], s.to[1] - s.c2[1]);
      const n = Math.max(2, Math.ceil(Math.sqrt((d1 + d2 + d3) / tolerance) / 4));
      for (let k = 1; k <= n; k++) {
        const t = k / n;
        const u = 1 - t;
        current.push([
          u * u * u * at[0] + 3 * u * u * t * s.c1[0] + 3 * u * t * t * s.c2[0] + t * t * t * s.to[0],
          u * u * u * at[1] + 3 * u * u * t * s.c1[1] + 3 * u * t * t * s.c2[1] + t * t * t * s.to[1],
        ]);
      }
      at = s.to;
    } else {
      close();
      at = start;
    }
  }
  close();
  return polys;
}

export interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

export function boundsOf(polys: readonly Polygon[]): Box {
  const box: Box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  for (const poly of polys)
    for (const [x, y] of poly) {
      if (x < box.x0) box.x0 = x;
      if (y < box.y0) box.y0 = y;
      if (x > box.x1) box.x1 = x;
      if (y > box.y1) box.y1 = y;
    }
  return box;
}

/** [a b c d e f] sırasıyla SVG matrix() değerleri. */
export type Matrix = readonly [number, number, number, number, number, number];

export function transformSegments(segments: readonly Segment[], m: Matrix): Segment[] {
  const f = ([x, y]: Point): Point => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  return segments.map((s): Segment => {
    if (s.type === 'Z') return s;
    if (s.type === 'C') return { type: 'C', c1: f(s.c1), c2: f(s.c2), to: f(s.to) };
    return { type: s.type, to: f(s.to) };
  });
}

/** Ölçekler, döndürür, sonra taşır. Dönüş ve ölçek (0, 0) çevresindedir. */
export function place(scale: number, degrees: number, x: number, y: number): Matrix {
  const a = (degrees * Math.PI) / 180;
  return [scale * Math.cos(a), scale * Math.sin(a), -scale * Math.sin(a), scale * Math.cos(a), x, y];
}

const fmt = (n: number, p: number) => {
  const s = (Math.round(n * 10 ** p) / 10 ** p).toString();
  return s === '-0' ? '0' : s;
};

export function toPathData(segments: readonly Segment[], precision = 3): string {
  const p = (q: Point) => `${fmt(q[0], precision)} ${fmt(q[1], precision)}`;
  return segments
    .map((s) => (s.type === 'Z' ? 'Z' : s.type === 'C' ? `C${p(s.c1)} ${p(s.c2)} ${p(s.to)}` : `${s.type}${p(s.to)}`))
    .join('');
}

/** Alt yolları ayırır; her biri M ile başlar. */
export function subpaths(segments: readonly Segment[]): Segment[][] {
  const out: Segment[][] = [];
  for (const s of segments) {
    if (s.type === 'M') out.push([]);
    out[out.length - 1]?.push(s);
  }
  return out;
}
