/** Kübik yol: [x, y, x1,y1,x2,y2,x,y, …]. Uzunluk her zaman 2 + 6 × parça sayısı. */
export type Path = number[];
export type Point = [number, number];

export const segmentCount = (path: Path): number => (path.length - 2) / 6;

export const mapPath = (path: Path, f: (x: number, y: number) => Point): Path => {
  const out = new Array<number>(path.length);
  for (let i = 0; i < path.length; i += 2) {
    const [x, y] = f(path[i]!, path[i + 1]!);
    out[i] = x;
    out[i + 1] = y;
  }
  return out;
};

const cubicAt = (p: Path, at: number, t: number): Point => {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return [
    a * p[at]! + b * p[at + 2]! + c * p[at + 4]! + d * p[at + 6]!,
    a * p[at + 1]! + b * p[at + 3]! + c * p[at + 5]! + d * p[at + 7]!,
  ];
};

/** Yolun üstünden eşit aralıklı parametreyle noktalar. */
export const samplePath = (path: Path, perSegment: number): Point[] => {
  const out: Point[] = [[path[0]!, path[1]!]];
  for (let s = 0; s < segmentCount(path); s++)
    for (let k = 1; k <= perSegment; k++) out.push(cubicAt(path, s * 6, k / perSegment));
  return out;
};

export const area = (path: Path): number => {
  const pts = samplePath(path, 6);
  let sum = 0;
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length]!;
    sum += a[0] * b[1] - b[0] * a[1];
  });
  return sum / 2;
};

const unit = (x: number, y: number): Point => {
  const m = Math.hypot(x, y);
  return m > 1e-9 ? [x / m, y / m] : [0, 0];
};

/** Bir parçanın ucundaki yön. Tutamak uca yapışıksa sıradaki denetim noktasına bakılır. */
const tangent = (path: Path, segment: number, end: 0 | 1): Point => {
  const at = segment * 6;
  const from = end ? 6 : 0;
  const px = path[at + from]!;
  const py = path[at + from + 1]!;
  const order = end ? [4, 2, 0] : [2, 4, 6];
  for (const k of order) {
    const dx = path[at + k]! - px;
    const dy = path[at + k + 1]! - py;
    if (Math.hypot(dx, dy) > 1e-6) return unit(dx, dy);
  }
  return [0, 0];
};

/**
 * [from, to) aralığındaki parçaları tek kübik eğriyle anlatır (Schneider). Uçlar ve uçlardaki yönler korunur.
 * @returns yeni parçanın altı sayısı ve en büyük sapma
 */
const mergeSegments = (path: Path, from: number, to: number): { d: number[]; error: number } => {
  if (to - from === 1) return { d: path.slice(from * 6 + 2, from * 6 + 8), error: 0 };
  const pts: Point[] = [[path[from * 6]!, path[from * 6 + 1]!]];
  for (let s = from; s < to; s++) for (let k = 1; k <= 5; k++) pts.push(cubicAt(path, s * 6, k / 5));
  const n = pts.length - 1;
  const a = pts[0]!;
  const b = pts[n]!;
  const ta = tangent(path, from, 0);
  const tb = tangent(path, to - 1, 1);
  const chord = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const len = [0];
  for (let i = 1; i <= n; i++) len.push(len[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  const total = len[n]!;
  if (total < 1e-6) return { d: [a[0], a[1], b[0], b[1], b[0], b[1]], error: 0 };
  const u = len.map((v) => v / total);
  let c1: Point = a;
  let c2: Point = b;
  let error = Infinity;
  for (let round = 0; round < 6; round++) {
    let c00 = 0;
    let c01 = 0;
    let c11 = 0;
    let x0 = 0;
    let x1 = 0;
    for (let i = 0; i <= n; i++) {
      const t = u[i]!;
      const v = 1 - t;
      const b0 = v * v * v;
      const b1 = 3 * v * v * t;
      const b2 = 3 * v * t * t;
      const b3 = t * t * t;
      const p = pts[i]!;
      const rx = p[0] - (a[0] * (b0 + b1) + b[0] * (b2 + b3));
      const ry = p[1] - (a[1] * (b0 + b1) + b[1] * (b2 + b3));
      c00 += b1 * b1;
      c01 += b1 * b2 * (ta[0] * tb[0] + ta[1] * tb[1]);
      c11 += b2 * b2;
      x0 += b1 * (ta[0] * rx + ta[1] * ry);
      x1 += b2 * (tb[0] * rx + tb[1] * ry);
    }
    // Düz parçalarda tutamak boyu belirsizdir; kirişin üçte birine doğru hafifçe çekilir ki kareden kareye oynamasın.
    const pull = 1e-4 * (c00 + c11);
    c00 += pull;
    c11 += pull;
    x0 += (pull * chord) / 3;
    x1 += (pull * chord) / 3;
    const det = c00 * c11 - c01 * c01;
    let l0 = det > 1e-12 ? (x0 * c11 - x1 * c01) / det : chord / 3;
    let l1 = det > 1e-12 ? (c00 * x1 - c01 * x0) / det : chord / 3;
    if (l0 < 0) l0 = 0;
    if (l1 < 0) l1 = 0;
    c1 = [a[0] + ta[0] * l0, a[1] + ta[1] * l0];
    c2 = [b[0] + tb[0] * l1, b[1] + tb[1] * l1];
    const q: Path = [a[0], a[1], c1[0], c1[1], c2[0], c2[1], b[0], b[1]];
    error = 0;
    for (let i = 1; i < n; i++) {
      const t = u[i]!;
      const v = 1 - t;
      const p = pts[i]!;
      const [bx, by] = cubicAt(q, 0, t);
      const ex = bx - p[0];
      const ey = by - p[1];
      const dx = 3 * (v * v * (c1[0] - a[0]) + 2 * v * t * (c2[0] - c1[0]) + t * t * (b[0] - c2[0]));
      const dy = 3 * (v * v * (c1[1] - a[1]) + 2 * v * t * (c2[1] - c1[1]) + t * t * (b[1] - c2[1]));
      const ddx = 6 * (v * (c2[0] - 2 * c1[0] + a[0]) + t * (b[0] - 2 * c2[0] + c1[0]));
      const ddy = 6 * (v * (c2[1] - 2 * c1[1] + a[1]) + t * (b[1] - 2 * c2[1] + c1[1]));
      error = Math.max(error, Math.hypot(ex, ey));
      const den = dx * dx + dy * dy + ex * ddx + ey * ddy;
      if (Math.abs(den) > 1e-9) u[i] = Math.min(1, Math.max(0, t - (ex * dx + ey * dy) / den));
    }
  }
  return { d: [c1[0], c1[1], c2[0], c2[1], b[0], b[1]], error };
};

/**
 * Aynı yolun bütün karelerine uyan en az düğümü seçer: bir düğüm atılırsa hiçbir karede sapma `tolerance` değerini aşmaz.
 * Düğümler her karede aynıdır, yani yol kareler arasında kırılmadan dönüşür.
 */
export const chooseKnots = (frames: Path[], tolerance: number): number[] => {
  const count = segmentCount(frames[0]!);
  const step = Math.max(1, Math.floor(frames.length / 40));
  const probe = frames.filter((_, i) => i % step === 0 || i === frames.length - 1);
  const knots = [0];
  let from = 0;
  while (from < count) {
    let to = from + 1;
    for (let next = from + 2; next <= Math.min(count, from + 14); next++) {
      if (probe.every((path) => mergeSegments(path, from, next).error <= tolerance)) to = next;
      else break;
    }
    knots.push(to);
    from = to;
  }
  return knots;
};

export const applyKnots = (path: Path, knots: number[]): Path => {
  const out = [path[0]!, path[1]!];
  for (let i = 1; i < knots.length; i++) out.push(...mergeSegments(path, knots[i - 1]!, knots[i]!).d);
  return out;
};

/** Bir noktanın kapalı yolun içinde olup olmadığı. */
export const contains = (polygon: Point[], [x, y]: Point): boolean => {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i]!;
    const [xj, yj] = polygon[j]!;
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};

/** 2×3 dönüşüm: [a, b, c, d, e, f] → x' = a·x + c·y + e, y' = b·x + d·y + f. */
export type Matrix = [number, number, number, number, number, number];
export const identity: Matrix = [1, 0, 0, 1, 0, 0];
export const multiply = (m: Matrix, n: Matrix): Matrix => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];
export const invert = (m: Matrix): Matrix => {
  const det = m[0] * m[3] - m[1] * m[2];
  return [
    m[3] / det,
    -m[1] / det,
    -m[2] / det,
    m[0] / det,
    (m[2] * m[5] - m[3] * m[4]) / det,
    (m[1] * m[4] - m[0] * m[5]) / det,
  ];
};
export const transform = (path: Path, m: Matrix): Path =>
  m === identity ? path : mapPath(path, (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]);
/** Lottie sırası: çapa noktası, ölçek (%), dönme (derece), konum. */
export const compose = (
  position: readonly number[],
  rotation: number,
  scale: readonly number[],
  anchor: readonly number[],
): Matrix => {
  const r = (rotation * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  const sx = scale[0]! / 100;
  const sy = scale[1]! / 100;
  const m: Matrix = [c * sx, s * sx, -s * sy, c * sy, 0, 0];
  m[4] = position[0]! - m[0] * anchor[0]! - m[2] * anchor[1]!;
  m[5] = position[1]! - m[1] * anchor[0]! - m[3] * anchor[1]!;
  return m;
};
