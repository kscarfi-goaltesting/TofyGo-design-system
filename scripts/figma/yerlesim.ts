// Figma'nın auto layout'unu burada hesaplar: ağaç yüklenmeden önce ölçüsü ekrandakiyle aynı mı?
import type { Bound, Node } from './agac.ts';

const v = (bound: Bound | undefined) => bound?.[0] ?? 0;
type Size = [number, number];
const clampW = (node: Node, x: number) => Math.max(v(node.minW), Math.min(node.maxW ? v(node.maxW) : Infinity, x));
const clampH = (node: Node, x: number) => Math.max(v(node.minH), Math.min(node.maxH ? v(node.maxH) : Infinity, x));
const padOf = (node: Node) => (node.pad ?? [[0], [0], [0], [0]]).map(v) as [number, number, number, number];
const flowOf = (node: Node) => (node.k ?? []).filter((kid) => !kid.abs);

/** Bir hesap sürerken ağaç değişmez: aynı parçanın eni bir kez bulunur. */
let known: Map<Node, number> | undefined;
/** İçeriğin istediği en. */
export function natural(node: Node): number {
  const before = known?.get(node);
  if (before !== undefined) return before;
  const wide = wanted(node);
  known?.set(node, wide);
  return wide;
}
function wanted(node: Node): number {
  if (node.t === 'T' && node.sh === 'FIXED') return node.b[2];
  if (node.t === 'T') return clampW(node, node.sh === 'FILL' && (node.lines ?? 0) !== 1 && node.b[3] > 40 ? Math.min(node.ink ?? node.b[2], node.b[2]) : (node.ink ?? node.b[2]));
  if (node.t !== 'F') return node.sh === 'FILL' && node.t !== 'C' && node.t !== 'S' ? 0 : node.w ? v(node.w) : node.b[2];
  if (node.sh === 'FIXED') return clampW(node, node.w ? v(node.w) : node.b[2]);
  const kids = flowOf(node);
  if (!kids.length) return node.b[2];
  const [, right, , left] = padOf(node);
  // "Fill" parça kabın enini belirlemez; kabı içindeki öbür parçalar açar.
  const wide = kids.map((kid) => (kid.sh === 'FILL' ? 0 : natural(kid)));
  return clampW(node, left + right + (node.lay === 'H' ? wide.reduce((a, b) => a + b, 0) + v(node.gap) * Math.max(0, kids.length - 1) : Math.max(0, ...wide)));
}
export interface Off { path: string; node: Node; parent?: Node; dw: number; dh: number; dx?: number; dy?: number }
/** Verilen kapta yerleşen ağacın ölçüsü; `off` ekrandakinden 1 px'ten çok ayrılanlar. */
export function layout(root: Node, spots?: Off[]): Off[] {
  const off: Off[] = [];
  known = new Map();
  const heights = new Map<Node, Map<number | undefined, number>>();
  const place = (node: Node, path: string, given: { w?: number; h?: number }): Size => {
    const mark = off.length;
    const size = put(node, path, given);
    // Görünmeyen parçanın ölçüsü önemli değil: küçülmüş ve dönmüş bekler.
    if (node.op?.[0] === 0) {
      off.length = mark;
      return size;
    }
    const [dw, dh] = [size[0] - node.b[2], size[1] - node.b[3]];
    if (!['before', 'state', 'focus-ring', 'surface'].includes(node.n) && (Math.abs(dw) > 1 || Math.abs(dh) > 1)) off.push({ path, node, dw: +dw.toFixed(1), dh: +dh.toFixed(1) });
    return size;
  };
  const put = (node: Node, path: string, given: { w?: number; h?: number }): Size => {
    if (node.t === 'T' && node.sh === 'FIXED') return [node.b[2], node.b[3]];
    if (node.t === 'T') return [clampW(node, node.sh === 'FILL' && given.w !== undefined ? given.w : (node.ink ?? node.b[2])), node.b[3]];
    if (node.t !== 'F') return [node.sh === 'FILL' && given.w !== undefined ? given.w : node.w ? v(node.w) : node.b[2], node.sv === 'FILL' && given.h !== undefined ? given.h : node.h ? v(node.h) : node.b[3]];
    const kids = flowOf(node);
    // Akışta parçası olmayan kutu kendi boyunda kalır.
    if (!kids.length) {
      for (const kid of node.k ?? []) if (kid.t === 'F') place(kid, `${path}/${kid.n}`, { w: kid.sh === 'FILL' ? kid.b[2] : undefined, h: kid.sv === 'FILL' ? kid.b[3] : undefined });
    }
    if (!kids.length) return [node.sh === 'FILL' && given.w !== undefined ? given.w : node.b[2], node.sv === 'FILL' && given.h !== undefined ? given.h : node.b[3]];
    const [top, right, bottom, left] = padOf(node);
    const w = clampW(node, node.sh === 'FILL' && given.w !== undefined ? given.w : node.sh === 'FIXED' || node.sh === 'FILL' ? (node.w ? v(node.w) : node.b[2]) : natural(node));
    const inner = w - left - right;
    const fixed = node.sv === 'FIXED' ? (node.h ? v(node.h) : node.b[3]) : node.sv === 'FILL' && given.h !== undefined ? given.h : undefined;
    const tall = fixed ?? (v(node.minH) || undefined);
    const gap = v(node.gap);
    let h: number;
    if (node.lay === 'H') {
      const rest = inner - gap * Math.max(0, kids.length - 1) - kids.reduce((sum, kid) => sum + (kid.sh === 'FILL' ? 0 : natural(kid)), 0);
      const fills = kids.filter((kid) => kid.sh === 'FILL').length;
      const heights = kids.map((kid) => measure(kid, kid.sh === 'FILL' ? rest / fills : undefined));
      let content = Math.max(0, ...heights);
      if (node.wrap) {
        let [x, line, sum] = [0, 0, 0];
        kids.forEach((kid, i) => {
          const wide = natural(kid);
          if (x && x + gap + wide > inner + 0.5) {
            sum += line + v(node.cgap ?? node.gap);
            [x, line] = [0, 0];
          }
          x += (x ? gap : 0) + wide;
          line = Math.max(line, heights[i]!);
        });
        content = sum + line;
      }
      h = clampH(node, fixed ?? content + top + bottom);
      for (const kid of kids) place(kid, `${path}/${kid.n}`, { w: kid.sh === 'FILL' ? rest / fills : undefined, h: h - top - bottom });
    } else {
      const heights = kids.map((kid) => measure(kid, inner));
      const rest = (tall ?? 0) - top - bottom - gap * Math.max(0, kids.length - 1) - heights.reduce((sum, x, i) => sum + (kids[i]!.sv === 'FILL' ? 0 : x), 0);
      const fills = kids.filter((kid) => kid.sv === 'FILL').length;
      h = clampH(node, fixed ?? heights.reduce((a, b) => a + b, 0) + gap * Math.max(0, kids.length - 1) + top + bottom);
      for (const kid of kids) place(kid, `${path}/${kid.n}`, { w: inner, h: fills ? Math.max(rest / fills, 0) : undefined });
    }
    for (const kid of node.k ?? []) if (kid.abs && kid.t === 'F') place(kid, `${path}/${kid.n}`, { w: kid.sh === 'FILL' ? kid.b[2] : undefined, h: kid.sv === 'FILL' ? kid.b[3] : undefined });
    return [w, h];
  };
  const measure = (node: Node, w: number | undefined): number => {
    const seen = heights.get(node) ?? new Map<number | undefined, number>();
    const before = seen.get(w);
    if (before !== undefined) return before;
    const mark = off.length;
    const [, h] = put(node, '', { w });
    off.length = mark;
    heights.set(node, seen.set(w, h));
    return h;
  };
  place(root, root.n, { w: root.b[2] });
  if (spots) {
    const quiet = off.length;
    const walk = (node: Node, path: string, x: number, y: number, w: number, h: number) => {
      const kids = flowOf(node);
      const [top, right, bottom, left] = padOf(node);
      if (node.wrap || node.op?.[0] === 0) return;
      const [iw, ih] = [w - left - right, h - top - bottom];
      const row = node.lay === 'H';
      const gap = v(node.gap);
      const fills = kids.filter((kid) => (row ? kid.sh : kid.sv) === 'FILL').length;
      const base = kids.map((kid): Size => (row ? [kid.sh === 'FILL' ? 0 : natural(kid), 0] : [0, kid.sv === 'FILL' ? 0 : measure(kid, iw)]));
      const used = base.reduce((sum, [a, b]) => sum + (row ? a : b), 0) + gap * Math.max(0, kids.length - 1);
      const rest = (row ? iw : ih) - used;
      const sizes = kids.map((kid): Size => {
        const kw = row && kid.sh === 'FILL' ? rest / fills : iw;
        return put(kid, '', { w: kw, h: row ? ih : kid.sv === 'FILL' ? rest / fills : undefined });
      });
      const free = fills ? 0 : rest;
      let at = node.main === 'CENTER' ? free / 2 : node.main === 'MAX' ? free : 0;
      const step = node.main === 'SPACE_BETWEEN' && kids.length > 1 ? gap + free / (kids.length - 1) : gap;
      kids.forEach((kid, i) => {
        const [kw, kh] = sizes[i]!;
        const side = row ? ih - kh : iw - kw;
        const cross = node.cross === 'CENTER' ? side / 2 : node.cross === 'MAX' ? side : 0;
        const [kx, ky] = row ? [x + left + at, y + top + cross] : [x + left + cross, y + top + at];
        at += (row ? kw : kh) + step;
        const [dx, dy] = [kx - kid.b[0], ky - kid.b[1] + (kid.dy?.[0] ?? 0)];
        if ((Math.abs(dx) > 1.5 || (Math.abs(dy) > 1.5 && node.cross !== 'BASELINE')) && kid.op?.[0] !== 0) spots.push({ path: `${path}/${kid.n}`, node: kid, parent: node, dw: 0, dh: 0, dx: +dx.toFixed(1), dy: +dy.toFixed(1) });
        else if (kid.t === 'F') walk(kid, `${path}/${kid.n}`, kx, ky + (kid.dy?.[0] ?? 0), kw, kh);
      });
    };
    const [w, h] = put(root, '', { w: root.b[2] });
    walk(root, root.n, root.b[0], root.b[1], w, h);
    off.length = quiet;
  }
  known = undefined;
  return off;
}
