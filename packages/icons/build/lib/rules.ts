// İkon kuralları. Dayanak: marka ikon ızgarası (96 birimde pay 8, çizgi 8, boşluk 6) ve 0008 kararı.
import { gzipSync } from 'node:zlib';
import type { IconPath } from '../../src/types.ts';
import type { BuiltIcon } from './icons.ts';
import { boundsOf, flatten, parsePath, subpaths, type Point, type Segment } from './path.ts';
import {
  bodyThickness,
  difference,
  inkAround,
  inkRatio,
  parts,
  rasterize,
  thinRegions,
  type FillShape,
  type Mask,
  type Region,
} from './raster.ts';
import { layerSegments, rule, shapesOf } from './recipe.ts';
import { signedArea } from './shapes.ts';
import { staticSvg } from './svg.ts';

export type Level = 'error' | 'warning';

export interface Finding {
  level: Level;
  rule: 'grid' | 'padding' | 'stroke' | 'gap' | 'crumb' | 'mass' | 'corner' | 'color' | 'size' | 'cut' | 'center' | 'text' | 'child' | 'template';
  message: string;
}

/** Bütün ölçüler 24'lük ızgara birimindedir. */
export interface Metrics {
  /** Mürekkebin alana oranı, yüzde */
  ink: number;
  /** Orta çizgideki ortanca kalınlık */
  body: number;
  /** En dar kenar payı */
  padding: number;
  /** 2 birimden ince kalan alanın mürekkebe oranı, yüzde */
  thin: number;
  /** 1,5 birimden dar kalan boşluk, birim kare */
  tight: number;
  /** SVG dosyasının sıkıştırılmış boyutu (gzip 9), bayt */
  bytes: number;
}

const SCALE = 16;
const MAX_BYTES = 1024;
/** Solar ikonunda ince çizginin payı bunu geçerse ikon leke değil çizgi sayılır. */
const MAX_THIN = 12;
/** Bundan büyük ince parça kırıntı değil, ince çizgidir; onu çizgi kuralı yakalar. */
const MAX_CRUMB = 6;

const comma = (n: number, digits = 1) => n.toFixed(digits).replace('.', ',');

export function fillShapes(paths: readonly IconPath[], grid: number, tolerance = 0.02): FillShape[] {
  const k = 24 / grid;
  return paths.map((p) => ({
    evenOdd: p.evenOdd === true,
    polygons: flatten(parsePath(p.d), tolerance / k).map((poly) => poly.map(([x, y]): Point => [x * k, y * k])),
  }));
}

export const maskOf = (icon: BuiltIcon, scale = SCALE): Mask =>
  rasterize(fillShapes(icon.data.paths, icon.data.grid), 24, scale);

/**
 * 2 birimden ince mürekkep ve 1,5 birimden dar boşluk.
 * Köşelerin artığı elenir: 45 derecelik bir ucun artığı 1,1 birim karedir, ince bir çizgininki daha büyüktür.
 */
export const weakSpots = (mask: Mask): { ink: Region[]; gap: Region[] } => ({
  ink: thinRegions(mask, 'ink', rule.minStroke * 0.95).filter((r) => r.area >= 1.2),
  gap: thinRegions(mask, 'gap', rule.minGap * 0.93).filter((r) => r.area >= 0.9),
});

export function measure(icon: BuiltIcon, mask = maskOf(icon)): Metrics {
  const box = boundsOf(fillShapes(icon.data.paths, icon.data.grid).flatMap((s) => s.polygons));
  const ink = inkRatio(mask);
  const spots = weakSpots(mask);
  const area = (list: readonly Region[]) => list.reduce((n, r) => n + r.area, 0);
  return {
    ink: ink * 100,
    body: bodyThickness(mask),
    padding: Math.min(box.x0, box.y0, 24 - box.x1, 24 - box.y1),
    thin: (area(spots.ink) / (ink * 576)) * 100,
    tight: area(spots.gap),
    bytes: gzipSync(staticSvg(icon.data), { level: 9 }).length,
  };
}

/** Dış köşesi yuvarlatılmamış yerler. */
export function sharpCorners(segments: readonly Segment[], minTurn = 40): Point[] {
  const out: Point[] = [];
  for (const sp of subpaths(segments)) {
    const pieces: { from: Point; dirIn: Point; dirOut: Point }[] = [];
    let at: Point = [0, 0];
    let start: Point = [0, 0];
    const add = (pts: Point[]) => {
      const clean = pts.filter((p, k) => k === 0 || Math.hypot(p[0] - pts[k - 1]![0], p[1] - pts[k - 1]![1]) > 1e-3);
      if (clean.length < 2) return;
      const [a, b] = [clean[0]!, clean[1]!];
      const [y, z] = [clean.at(-2)!, clean.at(-1)!];
      pieces.push({ from: a, dirOut: [b[0] - a[0], b[1] - a[1]], dirIn: [z[0] - y[0], z[1] - y[1]] });
    };
    for (const s of sp) {
      if (s.type === 'M') start = at = s.to;
      else if (s.type === 'Z') {
        add([at, start]);
        at = start;
      } else {
        add(s.type === 'C' ? [at, s.c1, s.c2, s.to] : [at, s.to]);
        at = s.to;
      }
    }
    const outward = Math.sign(signedArea(sp));
    pieces.forEach((p, k) => {
      const before = pieces[(k - 1 + pieces.length) % pieces.length]!.dirIn;
      const turn =
        (Math.atan2(before[0] * p.dirOut[1] - before[1] * p.dirOut[0], before[0] * p.dirOut[0] + before[1] * p.dirOut[1]) *
          180) /
        Math.PI;
      if (turn * outward >= minTurn) out.push(p.from);
    });
  }
  return out;
}

/** Katmanları sırayla basar: önce eklenenler, sonra o katmanın kesikleri. Yolun doğruluğu buna göre ölçülür. */
function expected(icon: BuiltIcon): Mask {
  const shape = (s: Segment[]): FillShape => ({ evenOdd: false, polygons: flatten(s, 0.02) });
  const out: Mask = { size: 24 * SCALE, scale: SCALE, data: new Uint8Array((24 * SCALE) ** 2) };
  for (const layer of icon.layers ?? []) {
    const plus = rasterize(shapesOf(layer.add).map(shape), 24, SCALE);
    const minus = rasterize(shapesOf(layer.cut).map(shape), 24, SCALE);
    for (let i = 0; i < out.data.length; i++) if (plus.data[i] && !minus.data[i]) out.data[i] = 1;
  }
  return out;
}

export function inspect(icon: BuiltIcon): { metrics: Metrics; findings: Finding[] } {
  const { entry, data } = icon;
  const findings: Finding[] = [];
  const mask = maskOf(icon);
  const m = measure(icon, mask);
  const isNew = entry.source === 'new';
  const strict: Level = isNew ? 'error' : 'warning';
  const add = (level: Level, name: Finding['rule'], message: string) => findings.push({ level, rule: name, message });

  const grid = entry.source === 'tofygo' ? 96 : 24;
  if (data.grid !== grid) add('error', 'grid', `viewBox ${data.grid}; bu kaynakta ${grid} olmalı`);

  const limit = entry.source === 'solar' ? 1 : rule.padding;
  if (m.padding < limit - 0.02)
    add(entry.source === 'solar' ? 'error' : strict, 'padding', `kenar payı ${comma(m.padding, 2)}; en az ${limit} birim`);
  else if (m.padding < rule.padding - 0.02)
    add('warning', 'padding', `kenar payı ${comma(m.padding, 2)}; ızgara 2 birim ister`);

  if (entry.source === 'solar') {
    if (m.thin > MAX_THIN)
      add('error', 'stroke', `ince çizgi payı %${comma(m.thin)}; Solar'dan yalnızca lekeler alınır, kalın hâlini çiz`);
  } else if (m.thin > 0.5) add(strict, 'stroke', `2 birimden ince yer var (mürekkebin %${comma(m.thin)} kadarı)`);

  if (m.tight > 0) add(strict, 'gap', `1,5 birimden dar boşluk var (${comma(m.tight)} birim kare)`);

  const crumbs = parts(mask).filter((p) => p.area > 0.02 && p.area < MAX_CRUMB && p.inscribed < rule.minStroke * 0.9);
  if (crumbs.length && entry.source !== 'solar') {
    const at = crumbs.slice(0, 3).map((p) => `(${comma(p.center[0])}; ${comma(p.center[1])})`);
    add(strict, 'crumb', `${crumbs.length} kopuk küçük parça: ${at.join(', ')}. Büyüt ya da at`);
  }

  if (m.ink < 8) add('warning', 'mass', `leke hafif: alanın %${comma(m.ink)} kadarı dolu`);
  if (m.ink > 66) add('warning', 'mass', `leke ağır: alanın %${comma(m.ink)} kadarı dolu`);

  if (isNew) {
    // Başka bir parçanın örttüğü köşe görünmez: çevresi yarıdan çok doluysa sayılmaz.
    const corners = (
      icon.layers
        ? icon.layers.filter((l) => !l.sharp).flatMap((l) => sharpCorners(layerSegments(l)))
        : data.paths.flatMap((p) => sharpCorners(parsePath(p.d)))
    ).filter((p) => inkAround(mask, p, 0.4) < 0.5);
    if (corners.length) {
      const where = corners.slice(0, 3).map(([x, y]) => `(${comma(x)}; ${comma(y)})`);
      add('warning', 'corner', `${corners.length} keskin dış köşe: ${where.join(', ')}. En az 0,75 birim yuvarla`);
    }
    if (icon.layers && difference(expected(icon), mask) > 0.05)
      add('error', 'cut', 'kesik, iki parçanın üst üste geldiği yerde; parçaları ayrı katmana al');
    const box = boundsOf(fillShapes(data.paths, data.grid).flatMap((s) => s.polygons));
    const off = [(box.x0 + box.x1) / 2 - 12, (box.y0 + box.y1) / 2 - 12] as const;
    if (Math.max(Math.abs(off[0]), Math.abs(off[1])) > 1)
      add('warning', 'center', `çizim ortada değil: yatay ${comma(off[0])}, dikey ${comma(off[1])} birim kayık`);
  }

  if (data.paths.some((p) => p.tone && entry.name !== 'ink'))
    add('error', 'color', 'ikon tek renktir; sabit renk yalnızca mürekkepte kullanılır');
  if (m.bytes >= MAX_BYTES) add('error', 'size', `${m.bytes} bayt (gzip); sınır ${MAX_BYTES}`);

  const words = [...entry.tags.tr, ...entry.tags.en];
  if (!entry.tags.tr.length || !entry.tags.en.length || words.some((w) => !w || w.includes('TODO')))
    add('error', 'text', 'Türkçe ve İngilizce arama kelimesi yaz (source/icons.json, tags)');
  if (entry.childAllowed && (/^(lock|key)(-|$)/.test(entry.name) || /^(lock|key)(-|$)/.test(entry.solarId ?? '')))
    add('error', 'child', 'kilit ve anahtar çocuk ekranında kullanılmaz: childAllowed false olmalı');

  return { metrics: m, findings };
}
