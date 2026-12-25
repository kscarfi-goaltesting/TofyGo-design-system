/**
 * Yol sadeleştirici.
 *
 * Kitteki büyük çizimler, iki birimde bir nokta bırakan izleme programından çıktı: tek sahnede
 * otuz binden fazla küçük eğri var. Burada aynı eğri, daha az parçayla yeniden yazılır.
 * Çizim yeniden çizilmez: her yeni parça, özgün eğriye verilen paydan (`tolerance`) uzaklaşamaz.
 * Sonucun aynı göründüğünü `test/art/appearance.test.ts` tarayıcıda ölçer.
 *
 * Yöntem: özgün eğriyi sık örnekle, köşeleri bul, köşeler arasına en uzun kübik eğrileri uydur
 * (Philip J. Schneider, "An Algorithm for Automatically Fitting Digitized Curves", 1990).
 */

interface Point {
  readonly x: number;
  readonly y: number;
}

type Segment =
  | { readonly kind: 'line'; readonly to: Point }
  | { readonly kind: 'curve'; readonly c1: Point; readonly c2: Point; readonly to: Point };

export interface Subpath {
  readonly start: Point;
  readonly segments: readonly Segment[];
  readonly closed: boolean;
}

export interface SimplifyOptions {
  /** Yeni eğrinin özgün eğriden uzaklaşabileceği en büyük mesafe, yolun kendi biriminde. */
  readonly tolerance: number;
  /** Ondalık basamak sayısı. */
  readonly precision: number;
  /** Bu açıdan (derece) keskin dönüş köşe sayılır ve yumuşatılmaz. */
  readonly cornerAngle?: number;
  /** Dönüşün ölçüldüğü yarım pencere, yolun kendi biriminde. */
  readonly cornerWindow?: number;
}

const sub = (a: Point, b: Point): Point => ({ x: a.x - b.x, y: a.y - b.y });
const dot = (a: Point, b: Point): number => a.x * b.x + a.y * b.y;
const length = (a: Point): number => Math.hypot(a.x, a.y);
const distance = (a: Point, b: Point): number => Math.hypot(a.x - b.x, a.y - b.y);
const unit = (a: Point): Point => {
  const l = length(a);
  return l === 0 ? { x: 0, y: 0 } : { x: a.x / l, y: a.y / l };
};
const along = (p: Point, direction: Point, amount: number): Point => ({
  x: p.x + direction.x * amount,
  y: p.y + direction.y * amount,
});

/** Yalnızca büyük harfli M, C, L ve Z ile yazılmış yolları okur; başka komut görürse `null` döner. */
export function parsePath(d: string): Subpath[] | null {
  if (/[^MCLZ\d\s.,\-+eE]/.test(d)) return null;
  const tokens = d.match(/[MCLZ]|-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi);
  if (tokens === null) return null;
  const result: Subpath[] = [];
  let start: Point | null = null;
  let segments: Segment[] = [];
  let index = 0;
  let command = '';
  const number = (): number => {
    const value = Number(tokens[index]);
    index += 1;
    if (Number.isNaN(value)) throw new Error('Yolda sayı bekleniyordu.');
    return value;
  };
  const point = (): Point => {
    const x = number();
    const y = number();
    return { x, y };
  };
  const finish = (closed: boolean): void => {
    if (start !== null && segments.length > 0) result.push({ start, segments, closed });
    segments = [];
  };
  while (index < tokens.length) {
    const token = tokens[index] as string;
    if (/[A-Z]/i.test(token) && !/^\d/.test(token)) {
      command = token;
      index += 1;
      if (command === 'Z') {
        finish(true);
        continue;
      }
    }
    if (command === 'M') {
      finish(false);
      start = point();
      command = 'L';
    } else if (command === 'L') {
      segments.push({ kind: 'line', to: point() });
    } else if (command === 'C') {
      const c1 = point();
      const c2 = point();
      segments.push({ kind: 'curve', c1, c2, to: point() });
    } else {
      return null;
    }
  }
  finish(false);
  return result;
}

const cubicAt = (a: Point, b: Point, c: Point, d: Point, t: number): Point => {
  const s = 1 - t;
  const w0 = s * s * s;
  const w1 = 3 * s * s * t;
  const w2 = 3 * s * t * t;
  const w3 = t * t * t;
  return {
    x: w0 * a.x + w1 * b.x + w2 * c.x + w3 * d.x,
    y: w0 * a.y + w1 * b.y + w2 * c.y + w3 * d.y,
  };
};

/** Eğriyi en çok `step` aralıklı noktalara çevirir. */
function sample(path: Subpath, step: number): Point[] {
  const points: Point[] = [path.start];
  let from = path.start;
  for (const segment of path.segments) {
    const span = distance(from, segment.to);
    const count = Math.max(1, Math.ceil(span / step));
    for (let i = 1; i <= count; i += 1) {
      const t = i / count;
      points.push(
        segment.kind === 'curve'
          ? cubicAt(from, segment.c1, segment.c2, segment.to, t)
          : { x: from.x + (segment.to.x - from.x) * t, y: from.y + (segment.to.y - from.y) * t },
      );
    }
    from = segment.to;
  }
  const clean: Point[] = [];
  for (const p of points) {
    const last = clean[clean.length - 1];
    if (last === undefined || distance(last, p) > 1e-6) clean.push(p);
  }
  return clean;
}

/** Köşelerin sırası. Kapalı yolda uçlar birbirine bağlanır. */
function findCorners(points: readonly Point[], closed: boolean, angle: number, window: number): number[] {
  const n = points.length;
  const limit = Math.cos((angle * Math.PI) / 180);
  const walk = (from: number, direction: 1 | -1): Point => {
    const origin = points[from] as Point;
    let index = from;
    let current = origin;
    for (let steps = 0; steps < n; steps += 1) {
      let next = index + direction;
      if (closed) next = (next + n) % n;
      if (next < 0 || next >= n) return current;
      current = points[next] as Point;
      index = next;
      if (distance(origin, current) >= window) return current;
    }
    return current;
  };
  const sharpness = points.map((p, i) => {
    if (!closed && (i === 0 || i === n - 1)) return 1;
    return dot(unit(sub(p, walk(i, -1))), unit(sub(walk(i, 1), p)));
  });
  const corners: number[] = [];
  for (let i = 0; i < n; i += 1) {
    const value = sharpness[i] as number;
    if (value >= limit) continue;
    let sharpest = true;
    for (const direction of [1, -1] as const) {
      let index = i;
      for (let steps = 0; steps < n; steps += 1) {
        let next = index + direction;
        if (closed) next = (next + n) % n;
        if (next < 0 || next >= n || next === i) break;
        if (distance(points[next] as Point, points[i] as Point) > window) break;
        const other = sharpness[next] as number;
        if (other < value || (other === value && next < i)) sharpest = false;
        index = next;
      }
    }
    if (sharpest) corners.push(i);
  }
  return corners;
}

/** `index` noktasındaki yön: iki yana birkaç nokta bakılır, tek noktanın titremesi yönü bozmaz. */
function tangentAt(points: readonly Point[], index: number, first: number, last: number, reach: number): Point {
  let a = index;
  let b = index;
  const origin = points[index] as Point;
  while (a > first && distance(points[a] as Point, origin) < reach) a -= 1;
  while (b < last && distance(points[b] as Point, origin) < reach) b += 1;
  return unit(sub(points[b] as Point, points[a] as Point));
}

interface Fit {
  readonly c1: Point;
  readonly c2: Point;
  readonly error: number;
}

/** `first`-`last` arasındaki noktalara, uç yönleri belli tek kübik eğri uydurur. */
function fitCubic(points: readonly Point[], first: number, last: number, t1: Point, t2: Point, target: number): Fit {
  const p0 = points[first] as Point;
  const p3 = points[last] as Point;
  const chord = distance(p0, p3);
  const count = last - first + 1;
  const u = new Float64Array(count);
  for (let i = 1; i < count; i += 1) {
    u[i] = (u[i - 1] as number) + distance(points[first + i] as Point, points[first + i - 1] as Point);
  }
  const total = u[count - 1] as number;
  for (let i = 1; i < count; i += 1) u[i] = (u[i] as number) / total;

  let best: Fit = {
    c1: along(p0, t1, chord / 3),
    c2: along(p3, t2, chord / 3),
    error: Number.POSITIVE_INFINITY,
  };
  for (let round = 0; round < 12; round += 1) {
    let c00 = 0;
    let c01 = 0;
    let c11 = 0;
    let x0 = 0;
    let x1 = 0;
    for (let i = 0; i < count; i += 1) {
      const t = u[i] as number;
      const s = 1 - t;
      const b0 = s * s * s;
      const b1 = 3 * s * s * t;
      const b2 = 3 * s * t * t;
      const b3 = t * t * t;
      const p = points[first + i] as Point;
      const a1x = t1.x * b1;
      const a1y = t1.y * b1;
      const a2x = t2.x * b2;
      const a2y = t2.y * b2;
      c00 += a1x * a1x + a1y * a1y;
      c01 += a1x * a2x + a1y * a2y;
      c11 += a2x * a2x + a2y * a2y;
      const rx = p.x - (p0.x * (b0 + b1) + p3.x * (b2 + b3));
      const ry = p.y - (p0.y * (b0 + b1) + p3.y * (b2 + b3));
      x0 += a1x * rx + a1y * ry;
      x1 += a2x * rx + a2y * ry;
    }
    const determinant = c00 * c11 - c01 * c01;
    let alpha1 = determinant === 0 ? 0 : (x0 * c11 - x1 * c01) / determinant;
    let alpha2 = determinant === 0 ? 0 : (c00 * x1 - c01 * x0) / determinant;
    const small = 1e-4 * chord;
    if (!(alpha1 > small)) alpha1 = chord / 3;
    if (!(alpha2 > small)) alpha2 = chord / 3;
    const longest = total * 1.4;
    alpha1 = Math.min(alpha1, longest);
    alpha2 = Math.min(alpha2, longest);
    const c1 = along(p0, t1, alpha1);
    const c2 = along(p3, t2, alpha2);

    let error = 0;
    for (let i = 1; i < count - 1; i += 1) {
      const p = points[first + i] as Point;
      const t = u[i] as number;
      const q = cubicAt(p0, c1, c2, p3, t);
      // Newton adımı: noktaya en yakın yeri bul.
      const s = 1 - t;
      const d1x = 3 * (s * s * (c1.x - p0.x) + 2 * s * t * (c2.x - c1.x) + t * t * (p3.x - c2.x));
      const d1y = 3 * (s * s * (c1.y - p0.y) + 2 * s * t * (c2.y - c1.y) + t * t * (p3.y - c2.y));
      const d2x = 6 * (s * (c2.x - 2 * c1.x + p0.x) + t * (p3.x - 2 * c2.x + c1.x));
      const d2y = 6 * (s * (c2.y - 2 * c1.y + p0.y) + t * (p3.y - 2 * c2.y + c1.y));
      const ex = q.x - p.x;
      const ey = q.y - p.y;
      const denominator = d1x * d1x + d1y * d1y + ex * d2x + ey * d2y;
      let next = denominator === 0 ? t : t - (ex * d1x + ey * d1y) / denominator;
      if (!(next >= 0 && next <= 1)) next = t;
      const nearest = cubicAt(p0, c1, c2, p3, next);
      const miss = Math.min(Math.hypot(ex, ey), distance(nearest, p));
      if (miss > error) error = miss;
      u[i] = next;
    }
    if (error < best.error) best = { c1, c2, error };
    if (error <= target) break;
    if (round > 3 && error > target * 6) break;
  }
  return best;
}

/** Noktaların tek doğru parçasına en büyük uzaklığı. */
function lineError(points: readonly Point[], first: number, last: number): number {
  const a = points[first] as Point;
  const b = points[last] as Point;
  const direction = unit(sub(b, a));
  const span = distance(a, b);
  let worst = 0;
  for (let i = first + 1; i < last; i += 1) {
    const p = sub(points[i] as Point, a);
    const position = Math.max(0, Math.min(span, dot(p, direction)));
    const miss = Math.hypot(p.x - direction.x * position, p.y - direction.y * position);
    if (miss > worst) worst = miss;
  }
  return worst;
}

/** İki köşe arasını, payın izin verdiği en uzun parçalarla geçer. */
function fitRun(points: readonly Point[], first: number, last: number, tolerance: number, reach: number): Segment[] {
  const segments: Segment[] = [];
  let from = first;
  let incoming: Point | null = null;
  while (from < last) {
    const start: Point = incoming ?? tangentAt(points, from, from, last, reach);
    const attempt = (to: number): { segment: Segment; out: Point } | null => {
      const end = points[to] as Point;
      const out = to === last ? tangentAt(points, to, from, to, reach) : tangentAt(points, to, first, last, reach);
      if (lineError(points, from, to) <= tolerance * 0.6) {
        const straight = unit(sub(end, points[from] as Point));
        // Doğru parçası, komşu eğriyle görünür bir kırık yapmayacaksa yeterlidir.
        const calm = to - from < 3 || (dot(straight, start) > 0.985 && dot(straight, out) > 0.985);
        if (calm) return { segment: { kind: 'line', to: end }, out };
      }
      const fit = fitCubic(points, from, to, start, { x: -out.x, y: -out.y }, tolerance);
      return fit.error <= tolerance ? { segment: { kind: 'curve', c1: fit.c1, c2: fit.c2, to: end }, out } : null;
    };
    let good = from + 1;
    let found = attempt(good);
    let stride = 4;
    let bad = last + 1;
    while (good < last) {
      const next = Math.min(last, good + stride);
      const result = attempt(next);
      if (result === null) {
        bad = next;
        break;
      }
      good = next;
      found = result;
      stride *= 2;
    }
    while (bad - good > 1 && bad <= last) {
      const middle = (good + bad) >> 1;
      const result = attempt(middle);
      if (result === null) bad = middle;
      else {
        good = middle;
        found = result;
      }
    }
    if (found === null) {
      segments.push({ kind: 'line', to: points[good] as Point });
      incoming = null;
    } else {
      segments.push(found.segment);
      incoming = found.out;
    }
    from = good;
  }
  return segments;
}

function simplifySubpath(path: Subpath, options: Required<SimplifyOptions>): Subpath {
  const step = Math.max(options.tolerance * 2.5, 0.25);
  let points = sample(path, step);
  const head = points[0] as Point;
  const tail = points[points.length - 1] as Point;
  const closed = path.closed || distance(head, tail) < 1e-3;
  if (closed && points.length > 1 && distance(head, tail) < 1e-3) points = points.slice(0, -1);
  if (points.length < 4) return { ...path, closed };

  const corners = findCorners(points, closed, options.cornerAngle, options.cornerWindow);
  if (closed) {
    // Kapalı yol bir köşeden başlar; köşe yoksa özgün başlangıcından.
    const first = corners[0] ?? 0;
    points = [...points.slice(first), ...points.slice(0, first), points[first] as Point];
    const total = points.length - 1;
    const stops = corners.length > 0 ? [...corners.map((c) => c - first), total] : [0, total];
    const segments: Segment[] = [];
    for (let i = 0; i + 1 < stops.length; i += 1) {
      segments.push(...fitRun(points, stops[i] as number, stops[i + 1] as number, options.tolerance, options.cornerWindow));
    }
    return { start: points[0] as Point, segments, closed: true };
  }
  const stops = [0, ...corners.filter((c) => c > 0 && c < points.length - 1), points.length - 1];
  const segments: Segment[] = [];
  for (let i = 0; i + 1 < stops.length; i += 1) {
    segments.push(...fitRun(points, stops[i] as number, stops[i + 1] as number, options.tolerance, options.cornerWindow));
  }
  return { start: points[0] as Point, segments, closed: false };
}

/** Yolu en kısa biçimde yazar. Yuvarlama hatası birikmesin diye fark, yuvarlanmış konumdan alınır. */
export function writePath(paths: readonly Subpath[], precision: number): string {
  const scale = 10 ** precision;
  const round = (value: number): number => Math.round(value * scale);
  let output = '';
  let command = '';
  const number = (value: number): string => {
    let text = String(value / scale);
    if (text.startsWith('0.')) text = text.slice(1);
    else if (text.startsWith('-0.')) text = `-${text.slice(2)}`;
    return text;
  };
  const write = (letter: string, values: readonly number[]): void => {
    const repeat = letter === command && letter !== 'M';
    if (!repeat) {
      output += letter;
      command = letter;
    }
    values.forEach((value, i) => {
      const text = number(value);
      const glued = (i === 0 && !repeat) || text.startsWith('-');
      // ".5.3" iki ayrı sayıdır: önceki sayının noktası varsa araya boşluk gerekmez.
      const dotted = text.startsWith('.') && /\.\d*$/.test(output);
      output += glued || dotted ? text : ` ${text}`;
    });
  };
  let x = 0;
  let y = 0;
  for (const path of paths) {
    const sx = round(path.start.x);
    const sy = round(path.start.y);
    write('M', [sx, sy]);
    x = sx;
    y = sy;
    for (const [i, segment] of path.segments.entries()) {
      const tx = round(segment.to.x);
      const ty = round(segment.to.y);
      if (segment.kind === 'line') {
        const last = i === path.segments.length - 1;
        if (last && path.closed && tx === sx && ty === sy) continue;
        if (tx === x && ty === y) continue;
        if (ty === y) write('h', [tx - x]);
        else if (tx === x) write('v', [ty - y]);
        else write('l', [tx - x, ty - y]);
      } else {
        const c1x = round(segment.c1.x) - x;
        const c1y = round(segment.c1.y) - y;
        const c2x = round(segment.c2.x) - x;
        const c2y = round(segment.c2.y) - y;
        write('c', [c1x, c1y, c2x, c2y, tx - x, ty - y]);
      }
      x = tx;
      y = ty;
    }
    if (path.closed) {
      output += 'z';
      command = 'z';
    }
  }
  return output;
}

export interface SimplifyResult {
  readonly d: string;
  /** Önceki ve sonraki parça sayısı. */
  readonly before: number;
  readonly after: number;
}

/** Yolu sadeleştirir; elle yazılmış yollara (yay, göreli komut) dokunmaz ve `null` döner. */
export function simplifyPath(d: string, options: SimplifyOptions): SimplifyResult | null {
  const paths = parsePath(d);
  if (paths === null) return null;
  const settings = { cornerAngle: 38, cornerWindow: Math.max(2.2, options.tolerance * 6), ...options };
  const simplified = paths.map((path) => simplifySubpath(path, settings));
  return {
    d: writePath(simplified, options.precision),
    before: paths.reduce((sum, p) => sum + p.segments.length, 0),
    after: simplified.reduce((sum, p) => sum + p.segments.length, 0),
  };
}
