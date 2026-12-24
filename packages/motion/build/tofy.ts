import { C, CX, GROUND, PAW, frame as rigFrame, sampler } from '../rig/anim.mjs';
import { CLIPS } from '../rig/clips.mjs';
import { tam } from '../rig/ekler.mjs';
import type { RigClip, RigItem } from '../rig/types.d.mts';
import {
  type Matrix,
  type Path,
  type Point,
  applyKnots,
  area,
  chooseKnots,
  contains,
  identity,
  invert,
  mapPath,
  samplePath,
  segmentCount,
  transform,
} from './geometry.ts';
import { type Group, type Joint, type Layer, type Motion, jointMatrix } from './ir.ts';
import { type Track, fitTrack, pathMetric } from './track.ts';

export const STAGE = 512;
/** Anahtar kareler arasında bir denetim noktası en çok bu kadar kayabilir (512 piksellik sahnede piksel). */
export const FRAME_TOLERANCE = 0.35;
/** Düğüm azaltırken bir yol en çok bu kadar kayabilir. */
export const KNOT_TOLERANCE = 0.12;
/** Eklemin kendi yolunda kabul edilen sapma. Yollar yazılmış ekleme göre hesaplanır, yani bu sapma üst üste binmez. */
const JOINT_TOLERANCE = 0.12;

/** Markanın "tek kare" dosyalarındaki anlar, ms (kaynak/src/js/1-cekirdek.js, KARE). */
export const stillTimes: Record<string, number> = {
  nefes: 600, merhaba: 760, giris: 1200, mola: 1400, dinle: 330, konus: 1040, dusun: 900, goster: 700,
  dogru: 330, 'henuz-degil': 800, sasir: 240, cak: 1200, damga: 900, zipla: 600, yuru: 240, gecis: 1250,
};

export const clipOf = (file: string): RigClip => {
  const clip = CLIPS.find((c) => c.id === file);
  if (!clip) throw new Error(`Hareket yok: ${file}`);
  return clip;
};

/** Süreyi tam tutan en küçük kare sayısı; saniyede en az 60 kare. */
export const timing = (ms: number): { fps: number; frames: number } => {
  for (let frames = Math.ceil(ms * 0.06); ; frames++) {
    const fps = (frames * 1000) / ms;
    if (Math.abs(fps * 100 - Math.round(fps * 100)) < 1e-9) return { fps, frames };
  }
};

const side = (clip: RigClip): boolean => clip.view === 'side';
const middle = (clip: RigClip): number => (side(clip) ? 500 : CX);

/** İskelet birimi → 512 piksellik sahne. Kadraj markanın Lottie dosyalarıyla aynıdır. */
export const stage = (clip: RigClip): { k: number; matrix: Matrix } => {
  const k = (STAGE / 2700) * (clip.zoom ?? 1);
  return { k, matrix: [k, 0, 0, k, STAGE / 2 - (middle(clip) + (clip.dx ?? 0)) * k, STAGE * 0.9 - GROUND * k] };
};

/** Bir anın iskelet çizimi, sahne koordinatında. */
/**
 * Geçerken yerde bıraktığı izler. Yer, boy ve an markanın tuval çizimindendir (kaynak/src/rig/karo.mjs).
 * Markanın Lottie dosyasında bu izler yoktu; hareketin adı "İz bırakıp geçme" olduğu için burada çizilir.
 */
const footprints = (clip: RigClip, ms: number): RigItem[] =>
  clip.id !== 'gecis'
    ? []
    : [0, 1, 2, 3, 4, 5]
        .map((step) => ({ step, at: 48 + step * 400 }))
        .filter(({ at }) => ms >= at)
        .flatMap(({ step, at }) =>
          PAW.map((part, i) => ({
            key: `adim${step}-${i}`,
            fill: C.mor,
            d: mapPath(part, (x, y) => [-1870 + (at * 4600) / clip.dur - y * 128, GROUND + (step % 2 ? 70 : 150) + x * 64]),
          })),
        );

export const rigAt = (clip: RigClip, ms: number): RigItem[] => {
  const { k, matrix } = stage(clip);
  const seen = new Map<number[], Path>();
  const prints = footprints(clip, ms);
  const tofy = tam(clip, ms, rigFrame(clip, ms)).map((item) => (item.clip === undefined ? item : { ...item, clip: item.clip + prints.length }));
  return [...prints, ...tofy].map((item) => {
    let d = seen.get(item.d);
    if (!d) seen.set(item.d, (d = transform(item.d, matrix)));
    return { ...item, d, ...(item.w === undefined ? {} : { w: item.w * k }) };
  });
};

const names: [RegExp, string][] = [
  [/^sinir|^([0-9]|1[01])$/, 'outline'], [/^kulak/, 'ears'], [/^govde/, 'body'], [/^kolL/, 'arm-left'], [/^kolR/, 'arm-right'],
  [/^bas/, 'head'], [/^goz[AK]0/, 'eye-left'], [/^goz[AK]1/, 'eye-right'], [/^(kas|yuz)/, 'face'], [/^agiz/, 'mouth'],
  [/^patiL/, 'palm-left'], [/^patiR/, 'palm-right'], [/^(iz|adim)/, 'print'], [/^damla/, 'drop'], [/^ses/, 'sound'], [/^isin/, 'ray'],
  [/^kart/, 'card'], [/^uc/, 'paw-tips'], [/^1[23]$/, 'arm-far'], [/^1[456]$/, 'leg-far'], [/^(1[78]|2[234])$/, 'leg-near'],
  [/^19$/, 'tail'], [/^2[015]$/, 'body'], [/^2[678]$/, 'arm-near'], [/^(29|3\d)$/, 'head'],
];
const nameOf = (key: string): string => names.find(([test]) => test.test(key))?.[1] ?? key;

/** Kol boşluğu: kolun çevresindeki krem şerit. */
const isArmGap = (key: string, sideView: boolean): boolean => (sideView ? key === '26' : key === 'kolL0' || key === 'kolR0');

/** Şeridin iç yarısı kolun altında kalır ve hiç görünmez. Yalnızca dış kenar yazılır, kol üstünü örter. */
const outerHalf = (path: Path): Path => {
  const half = (segmentCount(path) - 1) / 2;
  const cut = Math.floor(half) * 6;
  const first = path.slice(0, cut + 2);
  const second = path.slice(cut + 6, cut + 6 + cut + 2);
  const outer = Math.abs(area(first)) > Math.abs(area(second)) ? first : second;
  const ax = outer[0]!;
  const ay = outer[1]!;
  const bx = outer[outer.length - 2]!;
  const by = outer[outer.length - 1]!;
  return [...outer, bx + (ax - bx) / 3, by + (ay - by) / 3, ax + (bx - ax) / 3, ay + (by - ay) / 3, ax, ay];
};

/** `from` noktalarını `to` noktalarına en yakın götüren dönme ve taşıma; istenirse eşit büyüme de. */
const rigidFit = (from: Point[], to: Point[], grows: boolean): { angle: number; scale: number; at: (p: Point) => Point } => {
  const n = from.length;
  const mean = (pts: Point[]): Point => [pts.reduce((s, p) => s + p[0], 0) / n, pts.reduce((s, p) => s + p[1], 0) / n];
  const a = mean(from);
  const b = mean(to);
  let dot = 0;
  let cross = 0;
  let own = 0;
  from.forEach((p, i) => {
    const x = p[0] - a[0];
    const y = p[1] - a[1];
    const u = to[i]![0] - b[0];
    const v = to[i]![1] - b[1];
    dot += x * u + y * v;
    cross += x * v - y * u;
    own += x * x + y * y;
  });
  const angle = Math.atan2(cross, dot);
  const scale = grows ? Math.hypot(dot, cross) / own : 1;
  const c = Math.cos(angle) * scale;
  const s = Math.sin(angle) * scale;
  return { angle, scale, at: ([x, y]) => [b[0] + (x - a[0]) * c - (y - a[1]) * s, b[1] + (x - a[0]) * s + (y - a[1]) * c] };
};

/**
 * Eğrilerin uyduğu anlar, kare cinsinden: her yarım kare, iskeletin kendi anahtar anları, bir parçanın belirip kaybolduğu anlar.
 * Oynatıcı karenin tam başında çizmek zorunda değildir (120 Hz ekran, kare fazı); vuruş iki karenin arasına düşse de yerinde kalır.
 */
const moments = (clip: RigClip, fps: number, frames: number): number[] => {
  const ms = (frame: number): number => (frame * 1000) / fps;
  const half = Array.from({ length: frames * 2 + 1 }, (_, i) => i / 2);
  const parts = (frame: number): string =>
    rigAt(clip, ms(frame))
      .map((item) => `${item.key}:${item.d.length}`)
      .join();
  const switches: number[] = [];
  let state = parts(0);
  for (const frame of half.slice(1, -1)) {
    const now = parts(frame);
    // Aynı yarım karede birden çok parça değişebilir; her birinin anı ayrı aranır.
    for (let from = frame - 0.5; state !== now; ) {
      let high = frame;
      while (high - from > 0.0005) {
        const middle = (from + high) / 2;
        if (parts(middle) === state) from = middle;
        else high = middle;
      }
      const at = Number(high.toFixed(3));
      const change = parts(at) === state ? at + 0.001 : at;
      // Kaybolan parça son anına kadar hareket eder: değişimin hemen öncesi de örnektir.
      switches.push(change, change - 0.01);
      state = parts(high);
      from = high;
    }
  }
  const turns = Object.values(clip.k)
    .flatMap((keys) => (Array.isArray(keys) && Array.isArray(keys[0]) ? (keys as [number][]).map(([at]) => at) : []))
    .concat((clip.blink ?? []).flatMap((at) => [at - 70, at, at + 50, at + 190]))
    .map((at) => Number(((at * fps) / 1000).toFixed(3)));
  const exact: number[] = [];
  for (const at of switches) if (exact.every((other) => Math.abs(other - at) > 0.004)) exact.push(at);
  const apart = (at: number): boolean => exact.every((other) => Math.abs(other - at) > 0.04);
  for (const at of turns) if (at > 0.04 && at < frames - 0.04 && apart(at)) exact.push(at);
  let grid = [...half.filter((at) => at === 0 || at === frames || apart(at)), ...exact].sort((a, b) => a - b);
  // Vuruş gibi hızlı anlarda örnekler sıklaşır: iki örneğin ortası düz çizgiden yarım piksel sapıyorsa orası da örnektir.
  const paths = (frame: number): Map<string, Path> => new Map(rigAt(clip, ms(frame)).map((item) => [item.key, item.d]));
  for (let round = 0; round < 2; round++)
    grid = grid.flatMap((at, i) => {
      const next = grid[i + 1];
      if (next === undefined || next - at < 0.1) return [at];
      const middle = Number(((at + next) / 2).toFixed(3));
      const [a, m, b] = [paths(at), paths(middle), paths(next)];
      const bent = [...m].some(([key, d]) => {
        const from = a.get(key);
        const to = b.get(key);
        return from?.length === d.length && to?.length === d.length && d.some((v, j) => Math.abs(v - (from[j]! + to[j]!) / 2) > 0.5);
      });
      return bent ? [at, middle] : [at];
    });
  return grid;
};

/** Bir parçanın kesintisiz göründüğü aralık. `from` ve `last` örnek sırasıdır, kare değil. */
interface Span {
  key: string;
  source: string;
  from: number;
  last: number;
  items: RigItem[];
  paths: Path[];
  clip?: { key: string; paths: Path[] };
}

const spread = (values: number[][]): number => {
  const first = values[0]!;
  let max = 0;
  for (const v of values) for (let j = 0; j < v.length; j++) max = Math.max(max, Math.abs(v[j]! - first[j]!));
  return max;
};

export const buildTofy = (name: string, file: string): Motion => {
  const clip = clipOf(file);
  const { fps, frames } = timing(clip.dur);
  const { k, matrix } = stage(clip);
  const grid = moments(clip, fps, frames);
  const final = grid.length - 1;
  const times = grid.map((frame, i) => (clip.loop && i === final ? 0 : Math.min(clip.dur, (frame * 1000) / fps)));
  const list = times.map((ms) => rigAt(clip, ms));
  const pose = sampler(clip);
  const poses = times.map((ms) => pose(ms));
  const sideView = side(clip);
  // Yürüyerek geçişte 800 ms'lik adım turu üç kez tekrar eder. Her tur aynı karede anahtar alırsa dosyada da aynen tekrar eder.
  const turn = clip.id === 'gecis' ? Math.round(0.8 * fps) : 0;
  const breaks = turn ? Array.from({ length: Math.ceil(frames / turn) - 1 }, (_, i) => (i + 1) * turn) : [];
  const fitFrames = (values: number[][], tolerance: number, start = 0): Track => fitTrack(grid.slice(start, start + values.length), values, tolerance, { breaks });
  const fitPaths = (paths: Path[], open: boolean, start: number): Track => {
    const at = grid.slice(start, start + paths.length);
    return fitTrack(at, paths, FRAME_TOLERANCE, { breaks, metric: pathMetric(at, paths, open) });
  };

  // 1. Çizim sırası: bütün anlarda geçen parçalar, alttan üste. Hareketin ortasında öne geçen parça ikinci bir yer alır.
  const order: { key: string }[] = [];
  const placed = list.map((items) => {
    const row = new Map<{ key: string }, RigItem>();
    let at = 0;
    for (const item of items) {
      let found = order.findIndex((place, i) => i >= at && place.key === item.key);
      if (found < 0) order.splice((found = at), 0, { key: item.key });
      row.set(order[found]!, item);
      at = found + 1;
    }
    return row;
  });

  // 2. Her parçanın göründüğü aralıklar. Avuç kapalıyken ayanın kâğıt payı kolun payının altında kalır, yazılmaz.
  const spans: Span[] = [];
  const hiddenPalm = (key: string, i: number): boolean =>
    !sideView &&
    !clip.id.startsWith('mola') &&
    ((key === 'sinir12' && !list[i]!.some((e) => e.key === 'patiL0')) || (key === 'sinir13' && !list[i]!.some((e) => e.key === 'patiR0')));
  for (const place of order) {
    const { key } = place;
    let open: Span | null = null;
    for (let i = 0; i <= final; i++) {
      const items = list[i]!;
      const item = hiddenPalm(key, i) ? undefined : placed[i]!.get(place);
      if (!item || (open && open.items[0]!.d.length !== item.d.length)) open = null;
      if (!item) continue;
      if (!open) {
        const source = items.find((e) => e.d === item.d)!.key;
        open = { key, source, from: i, last: i, items: [], paths: [] };
        spans.push(open);
      }
      open.last = i;
      open.items.push(item);
      open.paths.push(isArmGap(key, sideView) ? outerHalf(item.d) : item.d);
    }
  }

  // 3. Fazla düğümler atılır. Aynı yolu paylaşan dolgu ile çizgi aynı düğümleri kullanır.
  const knots = new Map<string, number[]>();
  const spanAt = (key: string, i: number): Span | undefined => spans.find((s) => s.key === key && s.from <= i && s.last >= i);
  for (const span of spans) {
    if (segmentCount(span.paths[0]!) < 6) continue;
    const id = `${span.source}:${segmentCount(span.paths[0]!)}`;
    let chosen = knots.get(id);
    if (!chosen) knots.set(id, (chosen = chooseKnots(spans.filter((s) => s.source === span.source).flatMap((s) => s.paths), KNOT_TOLERANCE)));
    span.paths = span.paths.map((p) => applyKnots(p, chosen!));
  }

  // 4. Kesme: göz bebeği gözün, dil ağzın dışına hiç taşmıyorsa maske yazılmaz.
  for (const span of spans) {
    if (span.items[0]!.clip === undefined) continue;
    const key = list[span.from]![span.items[0]!.clip!]!.key;
    const paths = span.items.map((_, i) => {
      const owner = spanAt(key, span.from + i)!;
      return owner.paths[span.from + i - owner.from]!;
    });
    const inside = span.paths.every((path, i) => {
      const polygon = samplePath(paths[i]!, 12);
      return samplePath(path, 4).every((p) => contains(polygon, p));
    });
    if (!inside) span.clip = { key, paths };
  }

  // 5. Taşıyıcı eklemler: gövde (taşıma + esneme), baş (gövdenin içinde dönme) ve bunların esnemeyen karşılıkları.
  const joints: Joint[] = [];
  const at = ([x, y]: Point): Point => [matrix[0] * x + matrix[4], matrix[3] * y + matrix[5]];
  const tight = (values: number[][], tolerance: number): Track => fitFrames(values, tolerance);
  const middleX = middle(clip);
  const foot = at([middleX, GROUND]);
  // Sahneyi baştan başa geçen hareket ayrı eklemdir: yana kayma doğrusal, adımın inip kalkması dalgalıdır.
  const travels = poses.map((p) => [foot[0] + (p.x || 0) * k, foot[1]]);
  const travel = spread(travels) > 40 ? 'travel' : undefined;
  if (travel) joints.push({ name: travel, anchor: foot, position: tight(travels, 0.05) });
  const parentOfBody = travel ? { parent: travel } : {};
  const moves = poses.map((p) => [foot[0] + (travel ? 0 : (p.x || 0) * k), foot[1] - (p.y || 0) * k]);
  const scales = poses.map((p) => [100 / Math.sqrt(p['sq'] ?? 1), 100 * (p['sq'] ?? 1)]);
  if (spread(moves) > 0.3) joints.push({ name: 'move', ...parentOfBody, anchor: foot, position: tight(moves, 0.05) });
  if (spread(scales) > 0.05 || spread(moves) > 0.3)
    joints.push({ name: 'body', ...parentOfBody, anchor: foot, position: tight(moves, 0.05), scale: tight(scales, 0.0125) });
  const root = travel;
  const body = joints.some((j) => j.name === 'body') ? 'body' : root;
  /**
   * Bir parçanın (baş, el, kol, ayak, bacak) toplu dönmesini ve taşınmasını ekleme verir. Yola yalnızca kalan esneme yazılır.
   * Çizgi kalınlığı esnemesin diye her eklemin ölçeksiz bir eşi de vardır.
   */
  const addLimb = (name: string, key: string, options: { pivot?: Point; grows?: boolean } = {}): void => {
    const outlines = list.map((items) => items.find((e) => e.key === key)?.d);
    if (outlines.some((d) => !d || d.length !== outlines[0]!.length)) return;
    const dots = outlines.map((d) => {
      const pts: Point[] = [];
      for (let i = 0; i < d!.length - 2; i += 6) pts.push([d![i]!, d![i + 1]!]);
      return pts;
    });
    const add = (jointName: string, parent: string | undefined, grows: boolean): void => {
      const local = dots.map((pts, i) => {
        const m = invert(jointMatrix({ joints }, parent, grid[i]!));
        return pts.map(([x, y]): Point => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]);
      });
      const base = local[0]!;
      const centre: Point = [base.reduce((q, p) => q + p[0], 0) / base.length, base.reduce((q, p) => q + p[1], 0) / base.length];
      const anchor = options.pivot ?? centre;
      const reach = Math.max(...base.map((p) => Math.hypot(p[0] - anchor[0], p[1] - anchor[1])));
      const fits = local.map((pts) => rigidFit(base, pts, grows));
      // Açı bir turu aşınca sıçramasın.
      const angles = fits.map((f) => f.angle);
      for (let i = 1; i < angles.length; i++) angles[i]! += Math.round((angles[i - 1]! - angles[i]!) / (2 * Math.PI)) * 2 * Math.PI;
      const rotation = angles.map((v) => [(v * 180) / Math.PI]);
      const position = fits.map((f) => f.at(anchor));
      const scale = fits.map((f) => [f.scale * 100, f.scale * 100]);
      const turns = (JOINT_TOLERANCE / reach) * (180 / Math.PI);
      if (spread(rotation) < turns * 4 && spread(position) < 0.3 && spread(scale) < 1) return;
      joints.push({
        name: jointName,
        ...(parent ? { parent } : {}),
        anchor,
        position: fitFrames(position, JOINT_TOLERANCE),
        rotation: fitFrames(rotation, turns),
        ...(spread(scale) > 1 ? { scale: fitFrames(scale, (JOINT_TOLERANCE / reach) * 100) } : {}),
      });
    };
    add(name, body, options.grows === true);
    if (body !== root || options.grows) add(`${name}-stiff`, root, false);
  };
  addLimb('head', sideView ? '33' : 'bas4', { pivot: at(sideView ? [520, 1010] : [CX, 1010]) });
  if (sideView) {
    for (const [name, arm, hand, leg, sole] of [['near', '27', '28', '22', '24'], ['far', '12', '13', '14', '16']] as const) {
      addLimb(`arm-${name}`, arm);
      addLimb(`hand-${name}`, hand);
      addLimb(`leg-${name}`, leg);
      addLimb(`foot-${name}`, sole);
    }
  } else {
    for (const [name, arm, palm, leg, sole] of [['left', 'kolL1', 'sinir12', 'govde0', 'govde4'], ['right', 'kolR1', 'sinir13', 'govde1', 'govde6']] as const) {
      addLimb(`arm-${name}`, arm);
      addLimb(`hand-${name}`, clip.id === 'mola' ? 'yok' : palm, { grows: true });
      addLimb(`leg-${name}`, leg);
      addLimb(`foot-${name}`, sole);
    }
  }

  const inverses = new Map<string, Matrix[]>();
  const inverse = (parent: string | undefined, i: number): Matrix => {
    if (!parent) return identity;
    let row = inverses.get(parent);
    if (!row) inverses.set(parent, (row = grid.map((frame) => invert(jointMatrix({ joints }, parent, frame)))));
    return row[i]!;
  };
  const stiff = (parent: string): boolean => {
    for (let j = joints.find((q) => q.name === parent); j; j = joints.find((q) => q.name === j!.parent)) if (j.scale) return false;
    return true;
  };

  // 6. Her parça için en az yer tutan taşıyıcı seçilir, sonra anahtar kareler uydurulur.
  const local = (paths: Path[], from: number, parent: string | undefined): Path[] => paths.map((p, i) => transform(p, inverse(parent, from + i)));
  const size = (track: Track | undefined): number => (track && track.length > 1 ? track.length * (track[0]!.v.length * 4 + 24) : 0);
  const limbs: [RegExp, RegExp][] = sideView
    ? [
        [/^([0-3]|29|3\d|goz.*|yuz.*|agiz.*)$/, /^head/], [/^(6|7|17|18|22|23|24)$/, /^(leg|foot)-near/], [/^(8|9|14|15|16)$/, /^(leg|foot)-far/],
        [/^(10|26|27|28)$/, /^(arm|hand)-near/], [/^(11|12|13)$/, /^(arm|hand)-far/],
      ]
    : [
        [/^(sinir[0-4]$|kulak|bas|goz|kas|agiz)/, /^head/], [/^(sinir[67]|govde[034])$/, /^(leg|foot)-left/], [/^(sinir[89]|govde[156])$/, /^(leg|foot)-right/],
        [/^(sinir10|sinir12|kolL|patiL)/, /^(arm|hand)-left/], [/^(sinir11|sinir13|kolR|patiR)/, /^(arm|hand)-right/],
      ];
  const candidatesOf = (span: Span): (string | undefined)[] => {
    const stroked = span.items[0]!.stroke !== undefined;
    const own = limbs.find(([keys]) => keys.test(span.key))?.[1];
    const near = joints.filter((j) => (own?.test(j.name) || /^(travel|move|body)$/.test(j.name)) && (!stroked || stiff(j.name)));
    return [undefined, ...near.map((j) => j.name)];
  };
  const options = new Map<Span, Map<string | undefined, Track>>();
  for (const span of spans) {
    if (span.clip) continue;
    const row = new Map<string | undefined, Track>();
    for (const parent of candidatesOf(span)) {
      const track = fitPaths(local(span.paths, span.from, parent), span.items[0]!.open === 1, span.from);
      row.set(parent, track);
      if (track.length === 1) break;
    }
    options.set(span, row);
  }
  const banned = new Set<string>();
  const bestOf = (span: Span): { parent: string | undefined; path: Track } => {
    let best: { parent: string | undefined; path: Track } | null = null;
    for (const [parent, path] of options.get(span)!) if (!(parent && banned.has(parent)) && (!best || size(path) < size(best.path))) best = { parent, path };
    return best!;
  };
  const chain = (name: string | undefined): string[] => {
    const parent = name ? joints.find((j) => j.name === name)!.parent : undefined;
    return name ? [name, ...chain(parent)] : [];
  };
  const total = (): number => {
    const used = new Set<string>();
    let sum = 0;
    for (const span of options.keys()) {
      const { parent, path } = bestOf(span);
      sum += size(path);
      for (const j of chain(parent)) used.add(j);
    }
    for (const j of joints) if (used.has(j.name)) sum += 200 + size(j.position) + size(j.rotation) + size(j.scale);
    return sum;
  };
  // Kendi yerini kazandırmayan eklem yazılmaz.
  for (let improved = true; improved; ) {
    improved = false;
    let now = total();
    for (const j of joints) {
      if (banned.has(j.name) || joints.some((q) => q.parent === j.name && !banned.has(q.name))) continue;
      banned.add(j.name);
      const without = total();
      if (without < now) {
        now = without;
        improved = true;
      } else banned.delete(j.name);
    }
  }
  const fit = (span: Span): { parent: string | undefined; path: Track } => {
    if (!span.clip) return bestOf(span);
    const { parent } = bestOf(spanAt(span.clip.key, span.from)!);
    return { parent, path: fitPaths(local(span.paths, span.from, parent), span.items[0]!.open === 1, span.from) };
  };

  const layers: Layer[] = [];
  for (const span of spans) {
    const { parent, path } = fit(span);
    const item = span.items[0]!;
    const from = grid[span.from]!;
    const to = span.last === final ? frames : grid[span.last + 1]!;
    const shape = { path, ...(item.open ? { open: true } : {}) };
    const paint: Omit<Group, 'shapes'> = item.fill
      ? { fill: item.fill }
      : { stroke: item.stroke!, width: fitFrames(span.items.map((e) => [e.w!]), 0.12, span.from) };
    const top = layers[layers.length - 1];
    if (top && !span.clip && !top.clip && top.parent === parent && top.from === from && top.to === to) {
      const group = top.groups[top.groups.length - 1]!;
      const same = group.fill === paint.fill && group.stroke === paint.stroke && JSON.stringify(group.width) === JSON.stringify(paint.width);
      // Aynı boyayı paylaşan çizgiler tek yolda toplanır. Dolgular ayrı kalır: üst üste binen dolgular birbirini delmesin.
      if (same && group.stroke && !shape.open && !group.shapes[0]!.open) group.shapes.push(shape);
      else top.groups.push({ ...paint, shapes: [shape] });
      continue;
    }
    layers.push({
      name: nameOf(span.key),
      ...(parent ? { parent } : {}),
      from,
      to,
      groups: [{ ...paint, shapes: [shape] }],
      ...(span.clip ? { clip: { path: fitPaths(local(span.clip.paths, span.from, parent), false, span.from) } } : {}),
    });
  }

  const used = new Set(layers.flatMap((l) => chain(l.parent)));
  return {
    name,
    width: STAGE,
    height: STAGE,
    fps,
    frames,
    loop: clip.loop === 1,
    still: Math.round((stillTimes[file]! / 1000) * fps),
    joints: joints.filter((j) => used.has(j.name)),
    layers,
  };
};
