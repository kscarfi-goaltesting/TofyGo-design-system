import { type Path, segmentCount } from './geometry.ts';
import { type Drawn, type Joint, type Layer, type Motion, type Shape, type Transform, drawAt } from './ir.ts';
import { type Ease, type Track, ease, valueAt } from './track.ts';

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
  let veil: number | undefined;
  const flush = (): void => {
    if (open) out += `<path${open.head} d="${open.d}"/>`;
    open = null;
  };
  const cover = (e?: Drawn): void => {
    if (e?.veil === veil) return;
    flush();
    if (veil !== undefined) out += '</g>';
    veil = e?.veil;
    if (veil !== undefined) out += `<g opacity="${short(e!.opacity, 3)}">`;
  };
  for (const e of items) {
    cover(e);
    let extra = '';
    if (e.clip) {
      const d = svgPath(e.clip, false);
      let id = clips.indexOf(d);
      if (id < 0) id = clips.push(d) - 1;
      extra = ` clip-path="url(#${prefix}${id})"`;
    }
    if (e.opacity < 1 && e.veil === undefined) extra += ` opacity="${short(e.opacity, 3)}"`;
    const head = paint(e) + extra;
    const d = svgPath(e.d, e.open);
    if (open && open.head === head && e.stroke) open.d += d;
    else {
      flush();
      open = { head, d };
    }
  }
  cover();
  flush();
  const defs = clips.map((d, i) => `<clipPath id="${prefix}${i}"><path d="${d}"/></clipPath>`).join('');
  return defs ? `<defs>${defs}</defs>${out}` : out;
};

const escape = (text: string): string => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const openTag = (motion: Motion, title: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${motion.width} ${motion.height}" role="img"><title>${escape(title)}</title>`;

/** Dosyadaki sınıf ve kırpma yolu adlarının başı. Aynı sayfadaki iki çizim birbirinin adını kullanmaz. */
const idOf = (motion: Motion): string => `ds-${motion.name}`;

/** Duran kare. */
export const stillSvg = (motion: Motion, title: string): string =>
  `${openTag(motion, title)}${drawnMarkup(drawAt(motion, motion.still), `${idOf(motion)}-still-`)}</svg>`;

// ---- Canlı SVG: SMIL. Ek kod istemez; <img> içinde de oynar. ----

type Curve = [number, number, number, number];
/** Denetim noktaları iki uç arasında mı? */
const within = (p: Curve): boolean => {
  const width = p[3] - p[0];
  return Math.abs(width) > 1e-6 && [p[1], p[2]].every((v) => (v - p[0]) / width >= -1e-6 && (v - p[0]) / width <= 1 + 1e-6);
};
/** SMIL eğrisinin denetim noktaları 0-1 dışına çıkamaz. Taşan eğri tepe noktasından, o da yetmezse ortasından bölünür. */
const pieces = (x: Curve, y: Curve, depth = 0): { x: Curve; y: Curve }[] => {
  const flat = Math.max(...y) - Math.min(...y) < 1e-4;
  if (flat || (within(x) && within(y)) || depth > 6) return [{ x, y }];
  const at = turns(y)[0] ?? 0.5;
  const [ax, bx] = halves(x, at);
  const [ay, by] = halves(y, at);
  return [...pieces(ax, ay, depth + 1), ...pieces(bx, by, depth + 1)];
};
const halves = (p: Curve, t: number): [Curve, Curve] => {
  const m = (a: number, b: number): number => a + (b - a) * t;
  const ab = m(p[0], p[1]);
  const bc = m(p[1], p[2]);
  const cd = m(p[2], p[3]);
  const abc = m(ab, bc);
  const bcd = m(bc, cd);
  const middle = m(abc, bcd);
  return [[p[0], ab, abc, middle], [middle, bcd, cd, p[3]]];
};
/** Eğrinin yön değiştirdiği anlar (t). */
const turns = (y: Curve): number[] => {
  const a = -y[0] + 3 * y[1] - 3 * y[2] + y[3];
  const b = 2 * (y[0] - 2 * y[1] + y[2]);
  const c = y[1] - y[0];
  // y'(t)/3 = a·t² + b·t + c
  const root = Math.sqrt(Math.max(0, b * b - 4 * a * c));
  const all = b * b - 4 * a * c < 0 ? [] : Math.abs(a) < 1e-9 ? (Math.abs(b) < 1e-9 ? [] : [-c / b]) : [(-b - root) / (2 * a), (-b + root) / (2 * a)];
  return all.filter((t) => t > 1e-3 && t < 1 - 1e-3).sort((p, q) => p - q);
};

const smilTrack = (track: Track): Track =>
  track.flatMap((key, i): Track => {
    const next = track[i + 1];
    if (!next || !key.ease) return [key];
    const [x1, y1, x2, y2] = key.ease;
    return pieces([0, x1, x2, 1], [0, y1, y2, 1]).map(({ x, y }) => {
      const width = x[3] - x[0];
      const height = y[3] - y[0];
      const clamp = (v: number): number => Math.min(1, Math.max(0, v));
      const ease: Ease | undefined =
        Math.abs(height) < 1e-6 ? undefined : [clamp((x[1] - x[0]) / width), clamp((y[1] - y[0]) / height), clamp((x[2] - x[0]) / width), clamp((y[2] - y[0]) / height)];
      return { t: key.t + (next.t - key.t) * x[0], v: key.v.map((v, j) => v + (next.v[j]! - v) * y[0]), ...(ease ? { ease } : {}) };
    });
  });

/**
 * Yazılacak anahtarlar. Dik bir eğride binde birlik yuvarlama bile yolu bir piksel kaydırabilir;
 * bu yüzden her eğriye, karelerdeki sapmayı `tolerance` altında tutan en az hane verilir.
 */
export const smilKeys = (track: Track, frames: number, tolerance = 0.05): { times: string[]; splines: string[]; values: number[][] } => {
  const keys = smilTrack(track);
  const first = keys[0]!;
  const last = keys[keys.length - 1]!;
  if (first.t > 0) keys.unshift({ t: 0, v: first.v });
  if (last.t < frames) keys.push({ t: frames, v: last.v });
  const times = keys.map((key) => short(Math.min(1, key.t / frames), 6));
  const splines = keys.slice(0, -1).map((key, i) => {
    if (!key.ease) return '0 0 1 1';
    const next = keys[i + 1]!;
    const from = Number(times[i]) * frames;
    const to = Number(times[i + 1]) * frames;
    const reach = Math.max(...key.v.map((v, j) => Math.abs(next.v[j]! - v)));
    for (let digits = 2; ; digits++) {
      const rounded = key.ease.map((v) => Number(v.toFixed(digits))) as unknown as Ease;
      let error = 0;
      for (let frame = Math.ceil(key.t); frame <= next.t; frame++)
        error = Math.max(error, Math.abs(ease(key.ease, (frame - key.t) / (next.t - key.t)) - ease(rounded, (frame - from) / (to - from))) * reach);
      if (error <= tolerance || digits === 6) return rounded.map((v) => short(v, digits)).join(' ');
    }
  });
  return { times, splines, values: keys.map((key) => key.v) };
};

const animate = (motion: Motion, tag: string, attribute: string, track: Track, value: (v: number[]) => string, extra = ''): string => {
  const { times, splines, values } = smilKeys(track, motion.frames);
  const straight = splines.every((s) => s === '0 0 1 1');
  return (
    `<${tag} attributeName="${attribute}"${extra} dur="${short(motion.frames / motion.fps, 3)}s" ${motion.loop ? 'repeatCount="indefinite"' : 'fill="freeze"'}` +
    `${straight ? '' : ` calcMode="spline" keySplines="${splines.join(';')}"`} keyTimes="${times.join(';')}" values="${values.map(value).join(';')}"/>`
  );
};

/** Bir dönüşümün iç içe grupları: taşıma, dönme, ölçek. Durağan olanlar tek öznitelikte toplanır. */
const transformGroups = (motion: Motion, t: Transform): { open: string; close: string } => {
  const [ax, ay] = t.anchor;
  let open = '';
  let depth = 0;
  const group = (attributes: string, child = ''): void => {
    open += `<g${attributes}>${child}`;
    depth++;
  };
  const move = (v: number[]): string => `${short(v[0]! - ax, 2)} ${short(v[1]! - ay, 2)}`;
  if (t.position.length > 1) group('', animate(motion, 'animateTransform', 'transform', t.position, move, ' type="translate"'));
  else if (move(t.position[0]!.v) !== '0 0') group(` transform="translate(${move(t.position[0]!.v)})"`);
  const turn = (v: number[]): string => `${short(v[0]!, 2)} ${short(ax, 1)} ${short(ay, 1)}`;
  if (t.rotation && t.rotation.length > 1) group('', animate(motion, 'animateTransform', 'transform', t.rotation, turn, ' type="rotate"'));
  else if (t.rotation && t.rotation[0]!.v[0] !== 0) group(` transform="rotate(${turn(t.rotation[0]!.v)})"`);
  if (t.scale) {
    const size = (v: number[]): string => `${short(v[0]! / 100, 4)} ${short(v[1]! / 100, 4)}`;
    const centred = ax === 0 && ay === 0;
    if (!centred) group(` transform="translate(${short(ax, 2)} ${short(ay, 2)})"`);
    if (t.scale.length > 1) group('', animate(motion, 'animateTransform', 'transform', t.scale, size, ' type="scale"'));
    else group(` transform="scale(${size(t.scale[0]!.v)})"`);
    if (!centred) group(` transform="translate(${short(-ax, 2)} ${short(-ay, 2)})"`);
  }
  return { open, close: '</g>'.repeat(depth) };
};

const livePath = (motion: Motion, shapes: Shape[], attributes: string): string => {
  const d = (at: (s: Shape) => number[]): string => shapes.map((s) => svgPath(at(s), s.open === true)).join('');
  if (shapes.every((s) => s.path.length === 1)) return `<path${attributes} d="${d((s) => s.path[0]!.v)}"/>`;
  return shapes
    .map((s) => {
      const open = s.open === true;
      if (s.path.length === 1) return `<path${attributes} d="${svgPath(s.path[0]!.v, open)}"/>`;
      // Canlanan yol mutlak koordinatla yazılır: bütün anahtarlar aynı komut dizisini taşımalı.
      const text = (v: number[]): string => {
        const pairs = v.map((n) => short(n));
        return `M${pairs[0]} ${pairs[1]}C${pairs.slice(2).join(' ')}${open ? '' : 'z'}`;
      };
      return `<path${attributes} d="${text(s.path[0]!.v)}">${animate(motion, 'animate', 'd', s.path, text)}</path>`;
    })
    .join('');
};

/** Hareketli SVG. Azaltılmış harekette aynı dosyadaki duran kare görünür. */
export const liveSvg = (motion: Motion, title: string): string => {
  const id = idOf(motion);
  const byName = new Map(motion.joints.map((j) => [j.name, j]));
  const chain = (name: string | undefined): Joint[] => {
    const j = name ? byName.get(name)! : undefined;
    return j ? [...chain(j.parent), j] : [];
  };
  const groups = new Map(motion.joints.map((j) => [j.name, transformGroups(motion, j)]));
  let defs = '';
  let body = '';
  let open: Joint[] = [];
  const enter = (next: Joint[]): void => {
    let same = 0;
    while (same < open.length && same < next.length && open[same] === next[same]) same++;
    for (const j of open.slice(same).reverse()) body += groups.get(j.name)!.close;
    for (const j of next.slice(same)) body += groups.get(j.name)!.open;
    open = next;
  };
  motion.layers.forEach((layer: Layer, i) => {
    enter(chain(layer.parent));
    const own = layer.transform ? transformGroups(motion, layer.transform) : { open: '', close: '' };
    let attributes = '';
    let inner = '';
    if (layer.clip) {
      const clip = livePath(motion, [layer.clip], '');
      defs += `<clipPath id="${id}-c${i}">${clip}</clipPath>`;
      attributes += ` clip-path="url(#${id}-c${i})"`;
    }
    if (layer.from > 0 || layer.to < motion.frames) {
      // Görünme anları: gizli, görünür, gizli.
      const times: string[] = [];
      const values: string[] = [];
      if (layer.from > 0) {
        times.push('0');
        values.push('hidden');
      }
      times.push(short(layer.from / motion.frames, 6));
      values.push('visible');
      if (layer.to < motion.frames) {
        times.push(short(layer.to / motion.frames, 6));
        values.push('hidden');
      }
      attributes += layer.from > 0 ? ' visibility="hidden"' : '';
      inner += `<animate attributeName="visibility" calcMode="discrete" dur="${short(motion.frames / motion.fps, 3)}s" ${motion.loop ? 'repeatCount="indefinite"' : 'fill="freeze"'} keyTimes="${times.join(';')}" values="${values.join(';')}"/>`;
    }
    if (layer.opacity) {
      attributes += ` opacity="${short(valueAt(layer.opacity, 0)[0]! / 100, 3)}"`;
      if (layer.opacity.length > 1) inner += animate(motion, 'animate', 'opacity', layer.opacity, (v) => short(v[0]! / 100, 3));
    }
    const drawn = layer.groups
      .map((g) => {
        const width = g.width?.[0]!.v[0];
        const look = paint({ ...(g.fill ? { fill: g.fill } : {}), ...(g.stroke ? { stroke: g.stroke, width: width! } : {}) });
        const markup = livePath(motion, g.shapes, look);
        // Kalınlığı değişen çizgi (avucun kenarı).
        return g.width && g.width.length > 1 ? markup.replace(/(<path[^>]*)(\/>|>)/, (_, head: string, end: string) => `${head}>${animate(motion, 'animate', 'stroke-width', g.width!, (v) => short(v[0]!, 2))}${end === '/>' ? '</path>' : ''}`) : markup;
      })
      .join('');
    body += own.open + (attributes || inner ? `<g${attributes}>${inner}${drawn}</g>` : drawn) + own.close;
  });
  enter([]);
  return (
    `${openTag(motion, title)}<style>.${id}-still{display:none}@media(prefers-reduced-motion:reduce){.${id}-live{display:none}.${id}-still{display:inline}}</style>` +
    `${defs ? `<defs>${defs}</defs>` : ''}<g class="${id}-live">${body}</g><g class="${id}-still">${drawnMarkup(drawAt(motion, motion.still), `${id}-still-`)}</g></svg>`
  );
};
