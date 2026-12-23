import { type Path, segmentCount } from './geometry.ts';
import { type Drawn, type Joint, type Layer, type Motion, type Shape, drawAt } from './ir.ts';
import type { Track } from './track.ts';
import { STAGE } from './tofy.ts';

const short = (v: number, digits = 1): string => {
  const text = (Number(v.toFixed(digits)) + 0).toString();
  return text.replace(/^(-?)0\./, '$1.');
};
/** Sayıları en az karakterle yan yana dizer: eksi işareti ayırıcı yerine geçer. */
const join = (values: number[]): string => values.map((v) => short(v)).reduce((out, v) => (out && !v.startsWith('-') ? `${out} ${v}` : out + v), '');

/** Göreli kübik eğriler. Yuvarlama hatası birikmesin diye her fark yazılmış noktadan alınır. */
export const svgPath = (d: Path, open: boolean): string => {
  const r = (v: number): number => Math.round(v * 10) / 10;
  let x = r(d[0]!);
  let y = r(d[1]!);
  let out = `M${join([x, y])}`;
  let last = '';
  for (let s = 0; s < segmentCount(d); s++) {
    const at = s * 6 + 2;
    const p = Array.from({ length: 6 }, (_, i) => r(d[at + i]!));
    const text = join(p.map((v, i) => v - (i % 2 ? y : x)));
    out += last !== 'c' ? `c${text}` : text.startsWith('-') ? text : ` ${text}`;
    last = 'c';
    x = p[4]!;
    y = p[5]!;
  }
  return open ? out : `${out}z`;
};

const paint = (e: { fill?: string; stroke?: string; width?: number }): string =>
  e.fill
    ? ` fill="${e.fill}"`
    : ` fill="none" stroke="${e.stroke}" stroke-width="${short(e.width!)}" stroke-linecap="round" stroke-linejoin="round"`;

/** Ardışık aynı boyalı çizgiler ve kesme yolları toplanarak bir karenin SVG içeriği. */
export const drawnMarkup = (items: Drawn[], prefix: string): string => {
  const clips: string[] = [];
  let out = '';
  let open: { head: string; d: string } | null = null;
  const flush = (): void => {
    if (open) out += `<path${open.head} d="${open.d}"/>`;
    open = null;
  };
  for (const e of items) {
    let extra = '';
    if (e.clip) {
      const d = svgPath(e.clip, false);
      let id = clips.indexOf(d);
      if (id < 0) id = clips.push(d) - 1;
      extra = ` clip-path="url(#${prefix}${id})"`;
    }
    if (e.opacity < 1) extra += ` opacity="${short(e.opacity, 3)}"`;
    const head = paint(e) + extra;
    const d = svgPath(e.d, e.open);
    if (open && open.head === head && e.stroke) open.d += d;
    else {
      flush();
      open = { head, d };
    }
  }
  flush();
  const defs = clips.map((d, i) => `<clipPath id="${prefix}${i}"><path d="${d}"/></clipPath>`).join('');
  return defs ? `<defs>${defs}</defs>${out}` : out;
};

const openTag = (extra = ''): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${STAGE} ${STAGE}"${extra}>`;

/** Duran kare: renkleri ve oranı iskeletten, alt metni liste dosyasından. */
export const stillSvg = (motion: Motion, frame = motion.still): string =>
  `${openTag()}${drawnMarkup(drawAt(motion, frame), `tg-${motion.name}-`)}</svg>`;

// ---- Canlı SVG (SMIL) ----

const seconds = (frames: number, fps: number): string => `${short(frames / fps, 3)}s`;

interface Clock {
  fps: number;
  frames: number;
  loop: boolean;
}

const animate = (tag: string, attribute: string, track: Track, clock: Clock, value: (v: number[]) => string, extra = ''): string => {
  if (track.length === 1) return '';
  const keys = track.slice();
  const times: number[] = [];
  const values: string[] = [];
  const splines: string[] = [];
  const push = (t: number, v: number[]): void => {
    times.push(t);
    values.push(value(v));
  };
  if (keys[0]!.t > 0) {
    push(0, keys[0]!.v);
    splines.push('0 0 1 1');
  }
  keys.forEach((key, i) => {
    push(key.t / clock.frames, key.v);
    if (i < keys.length - 1) {
      // SMIL eğrilerinde y değeri 0-1 dışına çıkamaz; taşan eğriler ara anahtarla yazılır (bkz. split).
      splines.push((key.ease ?? [0, 0, 1, 1]).map((v) => short(v, 3)).join(' '));
    }
  });
  if (keys[keys.length - 1]!.t < clock.frames) {
    push(1, keys[keys.length - 1]!.v);
    splines.push('0 0 1 1');
  }
  const straight = splines.every((s) => s === '0 0 1 1');
  return `<${tag} attributeName="${attribute}"${extra} dur="${seconds(clock.frames, clock.fps)}"${clock.loop ? ' repeatCount="indefinite"' : ' fill="freeze"'} keyTimes="${times
    .map((t) => short(t, 4))
    .join(';')}" values="${values.join(';')}"${straight ? '' : ` calcMode="spline" keySplines="${splines.join(';')}"`}/>`;
};

/** SMIL yalnızca 0-1 arası eğri kabul eder. Hedefi aşan eğri, tepe noktalarından bölünür. */
export const split = (track: Track): Track => {
  const out: Track = [];
  track.forEach((key, i) => {
    const next = track[i + 1];
    const e = key.ease;
    if (!next || !e || (e[1] >= 0 && e[1] <= 1 && e[3] >= 0 && e[3] <= 1)) {
      out.push(key);
      return;
    }
    // Eğriyi t uzayında beş parçaya böl: her parça de Casteljau ile yeni bir kübik eğridir.
    const X = [0, e[0], e[2], 1];
    const Y = [0, e[1], e[3], 1];
    const cuts = extremes(Y);
    let [px, py] = [X, Y];
    let done = 0;
    for (const cut of [...cuts, 1]) {
      const local = (cut - done) / (1 - done);
      const [ax, bx] = halves(px, local);
      const [ay, by] = halves(py, local);
      const w = ax[3]! - ax[0]!;
      const h = ay[3]! - ay[0]!;
      const from = ay[0]!;
      const v = key.v.map((a, j) => a + (next.v[j]! - a) * from);
      const clamp = (n: number): number => Math.min(1, Math.max(0, n));
      const ease =
        Math.abs(h) < 1e-6
          ? undefined
          : ([clamp((ax[1]! - ax[0]!) / w), clamp((ay[1]! - ay[0]!) / h), clamp((ax[2]! - ax[0]!) / w), clamp((ay[2]! - ay[0]!) / h)] as const);
      out.push({ t: key.t + (next.t - key.t) * ax[0]!, v, ...(ease ? { ease } : {}) });
      px = bx;
      py = by;
      done = cut;
    }
  });
  return out;
};
const halves = (p: number[], t: number): [number[], number[]] => {
  const m = (a: number, b: number): number => a + (b - a) * t;
  const ab = m(p[0]!, p[1]!);
  const bc = m(p[1]!, p[2]!);
  const cd = m(p[2]!, p[3]!);
  const abc = m(ab, bc);
  const bcd = m(bc, cd);
  const mid = m(abc, bcd);
  return [[p[0]!, ab, abc, mid], [mid, bcd, cd, p[3]!]];
};
/** Eğrinin yön değiştirdiği anlar. */
const extremes = (y: number[]): number[] => {
  const a = -y[0]! + 3 * y[1]! - 3 * y[2]! + y[3]!;
  const b = 2 * (y[0]! - 2 * y[1]! + y[2]!);
  const c = y[1]! - y[0]!;
  const roots = Math.abs(3 * a) < 1e-9 ? (Math.abs(b) < 1e-9 ? [] : [-c / b]) : [(-b + Math.sqrt(Math.max(0, b * b - 4 * a * c))) / (2 * a), (-b - Math.sqrt(Math.max(0, b * b - 4 * a * c))) / (2 * a)];
  return roots.filter((t) => t > 1e-3 && t < 1 - 1e-3).sort((p, q) => p - q);
};
