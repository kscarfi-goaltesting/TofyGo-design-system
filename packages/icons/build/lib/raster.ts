// İkonu siyah beyaz bir ızgaraya basar ve ölçer: mürekkep oranı, en ince parça, en dar boşluk.
import type { Point, Polygon } from './path.ts';

export interface Mask {
  size: number;
  /** Izgaranın bir birimine düşen piksel */
  scale: number;
  data: Uint8Array;
}

export interface FillShape {
  polygons: readonly Polygon[];
  evenOdd: boolean;
}

/** Çokgenleri doldurur. grid: ikonun ızgarası (24 ya da 96), scale: birim başına piksel. */
export function rasterize(shapes: readonly FillShape[], grid: number, scale: number): Mask {
  const size = Math.round(grid * scale);
  const data = new Uint8Array(size * size);
  for (const shape of shapes) {
    for (let row = 0; row < size; row++) {
      const y = (row + 0.5) / scale;
      const hits: { x: number; dir: number }[] = [];
      for (const poly of shape.polygons) {
        for (let k = 0; k < poly.length; k++) {
          const a = poly[k]!;
          const b = poly[(k + 1) % poly.length]!;
          if (a[1] === b[1]) continue;
          const down = a[1] < b[1];
          const top = down ? a : b;
          const bottom = down ? b : a;
          if (y < top[1] || y >= bottom[1]) continue;
          hits.push({
            x: top[0] + ((y - top[1]) / (bottom[1] - top[1])) * (bottom[0] - top[0]),
            dir: down ? 1 : -1,
          });
        }
      }
      if (hits.length < 2) continue;
      hits.sort((p, q) => p.x - q.x);
      let winding = 0;
      for (let k = 0; k < hits.length - 1; k++) {
        winding += shape.evenOdd ? 1 : hits[k]!.dir;
        const inside = shape.evenOdd ? winding % 2 !== 0 : winding !== 0;
        if (!inside) continue;
        const from = Math.max(0, Math.ceil(hits[k]!.x * scale - 0.5));
        const to = Math.min(size - 1, Math.ceil(hits[k + 1]!.x * scale - 0.5) - 1);
        for (let px = from; px <= to; px++) data[row * size + px] = 1;
      }
    }
  }
  return { size, scale, data };
}

export const inkRatio = (mask: Mask): number => mask.data.reduce((n, v) => n + v, 0) / mask.data.length;

/** Her pikselin, değeri `target` olan en yakın piksele uzaklığı (piksel). Dışarısı da `outside` sayılır. */
export function distanceTo(mask: Mask, target: 0 | 1, outside: 0 | 1): Float64Array {
  const { size } = mask;
  const pad = 2;
  const n = size + pad * 2;
  const INF = 1e20;
  const f = new Float64Array(n * n).fill(outside === target ? 0 : INF);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) f[(y + pad) * n + x + pad] = mask.data[y * size + x] === target ? 0 : INF;
  const v = new Int32Array(n);
  const z = new Float64Array(n + 1);
  const g = new Float64Array(n);
  const pass = (offset: number, stride: number) => {
    for (let q = 0; q < n; q++) g[q] = f[offset + q * stride]!;
    let k = 0;
    v[0] = 0;
    z[0] = -INF;
    z[1] = INF;
    for (let q = 1; q < n; q++) {
      let s: number;
      do {
        const r = v[k]!;
        s = (g[q]! + q * q - (g[r]! + r * r)) / (2 * q - 2 * r);
      } while (s <= z[k]! && --k > -1);
      k++;
      v[k] = q;
      z[k] = s;
      z[k + 1] = INF;
    }
    k = 0;
    for (let q = 0; q < n; q++) {
      while (z[k + 1]! < q) k++;
      const r = v[k]!;
      f[offset + q * stride] = (q - r) * (q - r) + g[r]!;
    }
  };
  for (let x = 0; x < n; x++) pass(x, n);
  for (let y = 0; y < n; y++) pass(y * n, 1);
  const out = new Float64Array(size * size);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) out[y * size + x] = Math.sqrt(f[(y + pad) * n + x + pad]!);
  return out;
}

export interface Region {
  /** Birim kare */
  area: number;
  /** İçine sığan en büyük dairenin çapı, birim */
  inscribed: number;
  center: Point;
  touchesEdge: boolean;
  pixels: number[];
}

function regions(size: number, scale: number, member: (i: number) => boolean, dist?: Float64Array): Region[] {
  const seen = new Uint8Array(size * size);
  const out: Region[] = [];
  const stack: number[] = [];
  for (let i = 0; i < seen.length; i++) {
    if (seen[i] || !member(i)) continue;
    const pixels: number[] = [];
    let sx = 0;
    let sy = 0;
    let max = 0;
    let edge = false;
    seen[i] = 1;
    stack.push(i);
    while (stack.length) {
      const p = stack.pop()!;
      const x = p % size;
      const y = (p - x) / size;
      pixels.push(p);
      sx += x;
      sy += y;
      if (dist && dist[p]! > max) max = dist[p]!;
      if (x === 0 || y === 0 || x === size - 1 || y === size - 1) edge = true;
      for (const q of [x > 0 ? p - 1 : -1, x < size - 1 ? p + 1 : -1, p - size, p + size]) {
        if (q < 0 || q >= seen.length || seen[q] || !member(q)) continue;
        seen[q] = 1;
        stack.push(q);
      }
    }
    const area = pixels.length;
    out.push({
      pixels,
      area: area / (scale * scale),
      inscribed: (2 * max) / scale,
      center: [sx / area / scale, sy / area / scale],
      touchesEdge: edge,
    });
  }
  return out;
}

/**
 * `width` biriminden ince kalan bölgeleri bulur: şekil bir daireyle açılır (aşındır, genişlet),
 * geri gelmeyen yerler incedir. Köşeler de küçük birer artık bırakır; onları alan eşiği eler.
 */
export function thinRegions(mask: Mask, of: 'ink' | 'gap', width: number): Region[] {
  const { size, scale, data } = mask;
  const self = of === 'ink' ? 1 : 0;
  const other = of === 'ink' ? 0 : 1;
  const r = (width / 2) * scale;
  const inner = distanceTo(mask, other, 0);
  const eroded = new Uint8Array(size * size);
  for (let i = 0; i < eroded.length; i++) eroded[i] = data[i] === self && inner[i]! >= r ? 1 : 0;
  // Boşlukta dış kenar açıktır: tuvalin dışı da boşluk sayılır.
  const back = distanceTo({ size, scale, data: eroded }, 1, of === 'gap' ? 1 : 0);
  return regions(size, scale, (i) => data[i] === self && back[i]! > r, inner);
}

/** Çevresi kapalı boşluklar (delikler). */
export function holes(mask: Mask): Region[] {
  const inner = distanceTo(mask, 1, 0);
  return regions(mask.size, mask.scale, (i) => mask.data[i] === 0, inner).filter((r) => !r.touchesEdge);
}

/** Ayrı duran parçalar. */
export function parts(mask: Mask): Region[] {
  const inner = distanceTo(mask, 0, 0);
  return regions(mask.size, mask.scale, (i) => mask.data[i] === 1, inner);
}

/** Mürekkebin orta çizgisindeki kalınlıkların ortancası: "gövde kalınlığı", birim. */
export function bodyThickness(mask: Mask): number {
  const { size, scale, data } = mask;
  const dist = distanceTo(mask, 0, 0);
  const ridge: number[] = [];
  for (let y = 1; y < size - 1; y++)
    for (let x = 1; x < size - 1; x++) {
      const i = y * size + x;
      if (!data[i]) continue;
      const d = dist[i]!;
      // Yerel tepe: iki zıt komşusu da daha küçükse orta çizgidedir.
      const pairs: [number, number][] = [
        [i - 1, i + 1],
        [i - size, i + size],
        [i - size - 1, i + size + 1],
        [i - size + 1, i + size - 1],
      ];
      if (pairs.some(([a, b]) => dist[a]! < d && dist[b]! < d && 2 * d - dist[a]! - dist[b]! > 0.7)) ridge.push(d);
    }
  if (!ridge.length) return 0;
  ridge.sort((a, b) => a - b);
  return (2 * ridge[Math.floor(ridge.length / 2)]!) / scale;
}

/**
 * İki maskenin farklı olduğu yerler, birim kare. Bir piksellik kenar farkı yuvarlamadan gelir ve sayılmaz:
 * yalnızca sekiz komşusu da farklı olan pikseller toplanır.
 */
export function difference(a: Mask, b: Mask): number {
  const { size, scale } = a;
  const off = (i: number) => a.data[i] !== b.data[i];
  let n = 0;
  for (let y = 1; y < size - 1; y++)
    for (let x = 1; x < size - 1; x++) {
      const i = y * size + x;
      if (!off(i)) continue;
      const around = [i - 1, i + 1, i - size, i + size, i - size - 1, i - size + 1, i + size - 1, i + size + 1];
      if (around.every(off)) n++;
    }
  return n / (scale * scale);
}

/** Bir noktanın çevresindeki dairede mürekkebin payı (0-1). */
export function inkAround(mask: Mask, [cx, cy]: Point, radius: number): number {
  const { size, scale, data } = mask;
  const r = radius * scale;
  let n = 0;
  let hit = 0;
  for (let y = Math.floor(cy * scale - r); y <= cy * scale + r; y++)
    for (let x = Math.floor(cx * scale - r); x <= cx * scale + r; x++) {
      if ((x + 0.5 - cx * scale) ** 2 + (y + 0.5 - cy * scale) ** 2 > r * r) continue;
      n++;
      if (x >= 0 && y >= 0 && x < size && y < size) hit += data[y * size + x]!;
    }
  return n ? hit / n : 0;
}
