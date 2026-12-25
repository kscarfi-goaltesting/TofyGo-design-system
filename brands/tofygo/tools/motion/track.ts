/** cubic-bezier(x1, y1, x2, y2) */
export type Ease = readonly [number, number, number, number];
export interface Key {
  /** Kare. */
  t: number;
  v: number[];
  /** Bu anahtardan sonrakine geçiş. Yoksa doğrusal. */
  ease?: Ease;
}
/** Tek anahtar: durağan. */
export type Track = Key[];

const solve = (x1: number, x2: number, x: number): number => {
  let t = x;
  for (let i = 0; i < 6; i++) {
    const u = 1 - t;
    const fx = 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t - x;
    if (Math.abs(fx) < 1e-7) return t;
    const dx = 3 * u * u * x1 + 6 * u * t * (x2 - x1) + 3 * t * t * (1 - x2);
    if (Math.abs(dx) < 1e-6) break;
    const next = t - fx / dx;
    if (next < 0 || next > 1) break;
    t = next;
  }
  let lo = 0;
  let hi = 1;
  t = x;
  for (let i = 0; i < 40; i++) {
    const u = 1 - t;
    if (3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t < x) lo = t;
    else hi = t;
    t = (lo + hi) / 2;
  }
  return t;
};

export const ease = (e: Ease | undefined, x: number): number => {
  if (!e) return x;
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const t = solve(e[0], e[2], x);
  const u = 1 - t;
  return 3 * u * u * t * e[1] + 3 * u * t * t * e[3] + t * t * t;
};

export const valueAt = (track: Track, frame: number): number[] => {
  const first = track[0]!;
  if (track.length === 1 || frame <= first.t) return first.v;
  for (let i = 1; i < track.length; i++) {
    const b = track[i]!;
    if (frame > b.t) continue;
    const a = track[i - 1]!;
    const u = ease(a.ease, (frame - a.t) / (b.t - a.t));
    return a.v.map((v, j) => v + (b.v[j]! - v) * u);
  }
  return track[track.length - 1]!.v;
};

const round3 = (v: number): number => Math.round(v * 1000) / 1000;

/** u[k] ilerlemesini en iyi anlatan cubic-bezier. x1 ve x2 aranır, y1 ve y2 en küçük karelerle bulunur. */
const fitEase = (xs: number[], us: number[], limit: number): Ease | null => {
  const n = xs.length;
  let best: Ease = [0.333, 0.333, 0.667, 0.667];
  let bestError = Infinity;
  const attempt = (x1: number, x2: number): number => {
    let a = 0;
    let b = 0;
    let c = 0;
    let p = 0;
    let q = 0;
    const ts = new Array<number>(n);
    for (let k = 0; k < n; k++) {
      const t = solve(x1, x2, xs[k]!);
      ts[k] = t;
      const v = 1 - t;
      const f = 3 * v * v * t;
      const g = 3 * v * t * t;
      const r = us[k]! - t * t * t;
      a += f * f;
      b += f * g;
      c += g * g;
      p += f * r;
      q += g * r;
    }
    a += 1e-9;
    c += 1e-9;
    const det = a * c - b * b;
    let y1: number;
    let y2: number;
    if (Math.abs(det) < 1e-12) {
      // Tek örnek: iki bilinmeyen aynı doğrultuda; ikisini eşit tut.
      y1 = y2 = (p + q) / (a + 2 * b + c);
    } else {
      y1 = (p * c - q * b) / det;
      y2 = (a * q - b * p) / det;
    }
    y1 = Math.min(6, Math.max(-6, y1));
    y2 = Math.min(6, Math.max(-6, y2));
    let error = 0;
    for (let k = 0; k < n; k++) {
      const t = ts[k]!;
      const v = 1 - t;
      const e = Math.abs(3 * v * v * t * y1 + 3 * v * t * t * y2 + t * t * t - us[k]!);
      if (e > error) error = e;
    }
    if (error < bestError) {
      bestError = error;
      best = [x1, y1, x2, y2];
    }
    return error;
  };
  for (const [x1, x2] of [[0.33, 0.67], [0.6, 0.4], [0.1, 0.4], [0.6, 0.9], [0.15, 0.85], [0.9, 0.1]] as const) {
    attempt(x1, x2);
    if (bestError < limit * 0.5) break;
  }
  let [x1, , x2] = best;
  for (let step = 0.16; step > 0.004 && bestError > limit * 0.5; ) {
    const before = bestError;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]] as const)
      attempt(Math.min(1, Math.max(0, x1 + dx * step)), Math.min(1, Math.max(0, x2 + dy * step)));
    if (bestError >= before * 0.999) step /= 2;
    x1 = best[0];
    x2 = best[2];
  }
  return bestError <= limit ? [round3(best[0]), round3(best[1]), round3(best[2]), round3(best[3])] : null;
};

/**
 * Sapmanın gözle görülen payını ölçer. Bir yolda denetim noktasının değil, eğrinin üstündeki noktaların kayması önemlidir;
 * nokta eğri boyunca kayarsa çizim değişmez. Bu yüzden sapma eğriye dik yönde tam, eğri boyunca `slide` ağırlığıyla sayılır.
 */
export interface Metric {
  /** Örnek başına, eğri üstünde noktalar: x, y, x, y … */
  points: Float64Array[];
  /** Örnek başına, her noktanın birim normali ve boyuna ağırlığı: nx, ny, w … */
  axes: Float64Array[];
  /** Örnek başına, en hızlı noktanın bir karede aldığı yol. */
  speed: number[];
}

const SLIDE = 0.3;
const SAMPLES = [0.25, 0.5, 0.75, 1];

export const pathMetric = (times: readonly number[], paths: number[][], open: boolean): Metric => {
  const segments = (paths[0]!.length - 2) / 6;
  const points: Float64Array[] = [];
  const axes: Float64Array[] = [];
  for (const d of paths) {
    const pts = new Float64Array((segments * SAMPLES.length + 1) * 2);
    const ax = new Float64Array((segments * SAMPLES.length + 1) * 3);
    let n = 0;
    const put = (x: number, y: number, tx: number, ty: number, weight: number): void => {
      const m = Math.hypot(tx, ty);
      pts[n * 2] = x;
      pts[n * 2 + 1] = y;
      ax[n * 3] = m > 1e-9 ? -ty / m : 1;
      ax[n * 3 + 1] = m > 1e-9 ? tx / m : 0;
      ax[n * 3 + 2] = m > 1e-9 ? weight : 1;
      n++;
    };
    const direction = (s: number, end: boolean): [number, number] => {
      const at = s * 6;
      for (const k of end ? [4, 2, 0] : [2, 4, 6]) {
        const from = end ? k : 0;
        const to = end ? 6 : k;
        const x = d[at + to]! - d[at + from]!;
        const y = d[at + to + 1]! - d[at + from + 1]!;
        const m = Math.hypot(x, y);
        if (m > 1e-6) return [x / m, y / m];
      }
      return [0, 0];
    };
    const [sx, sy] = direction(0, false);
    put(d[0]!, d[1]!, sx, sy, 1);
    for (let s = 0; s < segments; s++) {
      const at = s * 6;
      for (const t of SAMPLES) {
        const u = 1 - t;
        const a = u * u * u;
        const b = 3 * u * u * t;
        const c = 3 * u * t * t;
        const e = t * t * t;
        const x = a * d[at]! + b * d[at + 2]! + c * d[at + 4]! + e * d[at + 6]!;
        const y = a * d[at + 1]! + b * d[at + 3]! + c * d[at + 5]! + e * d[at + 7]!;
        if (t < 1) {
          const dx = u * u * (d[at + 2]! - d[at]!) + 2 * u * t * (d[at + 4]! - d[at + 2]!) + t * t * (d[at + 6]! - d[at + 4]!);
          const dy = u * u * (d[at + 3]! - d[at + 1]!) + 2 * u * t * (d[at + 5]! - d[at + 3]!) + t * t * (d[at + 7]! - d[at + 5]!);
          put(x, y, dx, dy, SLIDE);
          continue;
        }
        const [px, py] = direction(s, true);
        const following = s + 1 < segments ? s + 1 : open ? -1 : 0;
        const [qx, qy] = following < 0 ? [0, 0] : direction(following, false);
        // Köşede ve açık yolun ucunda her yöndeki kayma görünür.
        const smooth = px * qx + py * qy > 0.98;
        put(x, y, smooth ? px + qx : 0, smooth ? py + qy : 0, SLIDE);
      }
    }
    points.push(pts);
    axes.push(ax);
  }
  const speed = points.map((_, i) => {
    const before = Math.max(0, i - 1);
    const after = Math.min(points.length - 1, i + 1);
    const a = points[before]!;
    const b = points[after]!;
    let max = 0;
    for (let j = 0; j < a.length; j += 2) max = Math.max(max, Math.hypot(b[j]! - a[j]!, b[j + 1]! - a[j + 1]!));
    return after > before ? max / (times[after]! - times[before]!) : 0;
  });
  return { points, axes, speed };
};

/**
 * Hızlı geçen bir parçada küçük kayma görülmez: karenin yedide biri kadar gecikmeye denk gelen sapma da kabul edilir,
 * ama toplam hiçbir zaman bir pikseli aşmaz.
 */
const HASTE = 0.15;
const HASTE_LIMIT = 0.65;
/** Uymayan kaç örnekten sonra aramadan vazgeçilir. Bir eğri birkaç örnekte uymayıp sonra yeniden uyabilir. */
const PATIENCE = 6;

const SEARCH_SAMPLES = 40;
/** Eğrinin iki örnek arasında düz çizgiden en çok sapması, piksel; ve bakılan yerler. */
const STRAY = 0.5;
const BETWEEN = [0.15, 0.5, 0.85];

export interface FitOptions {
  /** Anahtar konması zorunlu kareler: tekrar eden bir tur her seferinde aynı anahtarlarla yazılsın diye. */
  breaks?: readonly number[];
  metric?: Metric;
}

/**
 * Örnekleri en az anahtara indirir. İki anahtar arasında bütün sayılar aynı eğriyle ilerler (Lottie'nin kuralı).
 * Hiçbir örnekte sapma `tolerance` ile hız payının toplamını aşmaz. `times` örneklerin karesidir, eşit aralıklı olmayabilir.
 */
export const fitTrack = (times: readonly number[], values: number[][], tolerance: number, { breaks = [], metric }: FitOptions = {}): Track => {
  const n = values.length - 1;
  const points = metric?.points ?? values.map((v) => Float64Array.from(v));
  const axes = metric?.axes;
  const size = points[0]!.length;
  const allowed = values.map((_, k) => tolerance + (metric ? Math.min(HASTE_LIMIT, metric.speed[k]! * HASTE) : 0));

  /** k örneğinin, a örneğine göre ağırlıklı farkını `out` içine yazar. */
  const difference = (k: number, a: Float64Array, b: Float64Array, out: Float64Array): void => {
    if (!axes) {
      for (let j = 0; j < size; j++) out[j] = b[j]! - a[j]!;
      return;
    }
    const axis = axes[k]!;
    for (let j = 0, q = 0; j < size; j += 2, q += 3) {
      const x = b[j]! - a[j]!;
      const y = b[j + 1]! - a[j + 1]!;
      const nx = axis[q]!;
      const ny = axis[q + 1]!;
      out[j] = x * nx + y * ny;
      out[j + 1] = (y * nx - x * ny) * axis[q + 2]!;
    }
  };

  // Bütün örnekler ortadaki bir değere yeterince yakınsa parça durağandır.
  const low = values[0]!.slice();
  const high = values[0]!.slice();
  for (const v of values)
    for (let j = 0; j < v.length; j++) {
      if (v[j]! < low[j]!) low[j] = v[j]!;
      if (v[j]! > high[j]!) high[j] = v[j]!;
    }
  if (low.every((v, j) => high[j]! - v <= tolerance)) return [{ t: times[0]!, v: low.map((v, j) => (v + high[j]!) / 2) }];

  const c = new Float64Array(size);
  const d = new Float64Array(size);
  const segment = (a: number, b: number): Ease | 'linear' | null => {
    const A = points[a]!;
    const B = points[b]!;
    const xs: number[] = [];
    const us: number[] = [];
    let linear = true;
    let limit = Infinity;
    const from = times[a]!;
    const span = times[b]! - from;
    for (let k = a + 1; k < b; k++) {
      difference(k, A, points[k]!, c);
      difference(k, A, B, d);
      let dot = 0;
      let own = 0;
      let maxD = 0;
      for (let j = 0; j < size; j++) {
        dot += c[j]! * d[j]!;
        own += d[j]! * d[j]!;
        const m = Math.abs(d[j]!);
        if (m > maxD) maxD = m;
      }
      const u = own > 1e-9 ? dot / own : 0;
      const x = (times[k]! - from) / span;
      for (let j = 0; j < size; j++) {
        if (Math.abs(c[j]! - u * d[j]!) > allowed[k]!) return null;
        if (linear && Math.abs(c[j]! - x * d[j]!) > allowed[k]!) linear = false;
      }
      if (maxD > 1e-6) limit = Math.min(limit, allowed[k]! / maxD);
      xs.push(x);
      us.push(u);
    }
    if (linear) return 'linear';
    if (limit === Infinity) return null;
    // Uzun parçada eğri seyrek örnekle aranır; bulunan eğri aşağıda bütün örneklerde sınanır.
    const stride = Math.ceil(xs.length / SEARCH_SAMPLES);
    const thin = (all: number[]): number[] => (stride > 1 ? all.filter((_, k) => k % stride === 0) : all);
    const fitted = fitEase(thin(xs), thin(us), limit);
    if (!fitted) return null;
    let before = 0;
    let width = 0;
    for (let k = a + 1; k <= b; k++) {
      const at = (times[k]! - from) / span;
      const u = k < b ? ease(fitted, at) : 1;
      difference(k, A, points[k]!, c);
      difference(k, A, B, d);
      let maxD = 0;
      for (let j = 0; j < size; j++) {
        if (Math.abs(c[j]! - u * d[j]!) > allowed[k]! && k < b) return null;
        maxD = Math.max(maxD, Math.abs(d[j]!));
      }
      width = Math.max(width, maxD);
      // İki örneğin arasında eğri savrulmasın: gerçek hareket orada düz çizgiye yarım pikselden yakındır.
      const last = (times[k - 1]! - from) / span;
      for (const part of BETWEEN) if (Math.abs(ease(fitted, last + (at - last) * part) - (before + (u - before) * part)) * width > allowed[k]! + STRAY) return null;
      before = u;
    }
    return fitted;
  };

  const keys: Track = [];
  let a = 0;
  while (a < n) {
    let to = a + 1;
    let how: Ease | 'linear' = 'linear';
    let misses = 0;
    const end = Math.min(n, ...breaks.map((t) => times.indexOf(t)).filter((at) => at > a));
    for (let b = a + 2; b <= end && misses < PATIENCE; b++) {
      const fit = segment(a, b);
      if (fit) {
        to = b;
        how = fit;
        misses = 0;
      } else misses++;
    }
    keys.push({ t: times[a]!, v: values[a]!, ...(how === 'linear' ? {} : { ease: how }) });
    a = to;
  }
  keys.push({ t: times[n]!, v: values[n]! });
  return keys;
};
