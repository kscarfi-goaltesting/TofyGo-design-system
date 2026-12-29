// Okunan sayfayı Figma ağacına çevirir: flex → auto layout, token izi → değişken adı.
import { readFileSync, readdirSync } from 'node:fs';
import type { Raw, Tags } from '../../apps/docs/figma/oku.ts';
import type { Capture } from '../../apps/docs/figma/sahne.tsx';
import { root } from './yuk.ts';

interface Meta { id: string; type: string; layer: string; dependsOn: string; chain: string[] }
const meta = JSON.parse(readFileSync(new URL('packages/tokens/dist/meta.json', root), 'utf8')) as Meta[];
const byId = new Map(meta.map((t) => [t.id, t]));

/** Değer ve bağlandığı değişken: `[24, 'space/md']`. */
export type Bound = [number, string] | [number];
export interface Node {
  /** F kutu, T yazı, I ikon, A çizim, S slot, R dikdörtgen */
  t: 'F' | 'T' | 'I' | 'A' | 'S' | 'R' | 'C';
  n: string;
  b: [number, number, number, number];
  lay?: 'H' | 'V';
  wrap?: 1;
  gap?: Bound;
  cgap?: Bound;
  pad?: [Bound, Bound, Bound, Bound];
  main?: 'MIN' | 'CENTER' | 'MAX' | 'SPACE_BETWEEN';
  cross?: 'MIN' | 'CENTER' | 'MAX' | 'BASELINE';
  sh?: 'FILL' | 'HUG' | 'FIXED';
  sv?: 'FILL' | 'HUG' | 'FIXED';
  w?: Bound;
  h?: Bound;
  minW?: Bound;
  maxW?: Bound;
  minH?: Bound;
  maxH?: Bound;
  /** Akışın dışında: yatay ve dikey bağ. */
  abs?: ['MIN' | 'MAX' | 'CENTER' | 'STRETCH', 'MIN' | 'MAX' | 'CENTER' | 'STRETCH'];
  fill?: string;
  stroke?: string;
  sw?: Bound[];
  rad?: Bound[];
  op?: Bound;
  clip?: 1;
  /** Yazı */
  text?: string;
  style?: string;
  align?: 'CENTER' | 'RIGHT';
  lines?: number;
  deco?: 1;
  /** İkonun, çizimin ya da slotun adı */
  of?: string;
  prop?: string;
  turn?: number;
  /** Kendi temasını taşıyan kutu */
  mode?: string;
  /** Kopyanın varyantı, yazıları ve ikonları */
  variant?: string;
  texts?: Record<string, string>;
  icons?: Record<string, string>;
  arts?: Record<string, string>;
  /** Kopyanın yuvalarına konan içerik */
  slots?: Record<string, Node[]>;
  /** Yazının kod olan aralıkları */
  codes?: [number, number][];
  /** Yazının her satırı bir maddedir */
  list?: 'UNORDERED' | 'ORDERED';
  /** Belgedeki örnek: metin özetine girmez, içindekiler kendi kutusuna göre yerleşir */
  sample?: 1;
  /** Basınca kaç piksel iner */
  dy?: Bound;
  k?: Node[];
}
export interface Derived { name: string; value: number; formula: string }
export interface Problem { combo: number; path: string; what: string }

/** Çizimin adı: ilk yolunun rakamları dosyadakiyle eşleşir. */
const artNames = new Map(
  ['pictures/word', 'character/still', 'character/pose'].flatMap((folder) =>
    readdirSync(new URL(`brands/tofygo/${folder}`, root)).filter((file) => file.endsWith('.svg')).map((file): [string, string] => {
      const d = /<path[^>]* d="([^"]+)"/.exec(readFileSync(new URL(`brands/tofygo/${folder}/${file}`, root), 'utf8'))![1]!;
      return [d.replace(/[^\d]/g, '').slice(0, 80), `${{ 'pictures/word': 'word', 'character/still': 'tofy', 'character/pose': 'tofy-pose' }[folder]}/${file.slice(0, -4)}`];
    }),
  ),
);
const slashed = (id: string) => id.replaceAll('.', '/');
const sides = ['top', 'right', 'bottom', 'left'] as const;
const corners = ['top-left', 'top-right', 'bottom-right', 'bottom-left'] as const;
const clear = (color: unknown) => /, 0\)$|^transparent$/.test(String(color));
export const keyOf = (combo: Record<string, unknown>) => Object.entries(combo).map(([name, value]) => `${name}=${value}`).join(', ');
const ascii = (text: string) => text.replace(/[çğıöşü]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' })[c]!).replace(/[^a-z0-9]+/gi, '-').toLowerCase();
const near = (a: number, b: number) => Math.abs(a - b) <= Math.max(0.00015, Math.abs(a) * 0.000006);

export function convert(capture: Capture, component: string) {
  const problems: Problem[] = [];
  const derived = new Map<string, Derived>();
  const { fine, other, coarse } = capture.tags;
  const idsOf = (key: 'size' | 'number' | 'font') => Object.keys(fine[key]).filter((id) => id in other[key]);
  const sizes = idsOf('size');
  // Hesaplanan değer yalnızca bileşenin kendi token'larından ve anlamsal ölçülerden aranır.
  const nearby = sizes.filter((id) => id.startsWith(`${component}.`) || byId.get(id)!.layer === 'semantic');
  const rates = idsOf('number').filter((id) => id.startsWith(`${component}.`) || id === 'pill.room');
  const cache = new Map<string, Bound>();
  let at = { combo: 0, path: '' };
  const problem = (what: string) => problems.push({ ...at, what });
  // Figma değişken adında nokta kabul etmez.
  const factor = (k: number) => (k === 1 ? '' : `${k < 0 ? 'eksi-' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k) === 0.5 ? 'yari-' : `${Math.abs(k)}-`}`);
  const derive = (value: number, terms: [number, string][]): Bound => {
    const formula = terms.map(([k, id], i) => `${k < 0 ? '− ' : i ? '+ ' : ''}${Math.abs(k) === 1 ? '' : `${Math.abs(k)} × `}${id}`).join(' ');
    const name = `hesap/${terms.map(([k, id]) => `${factor(k)}${id.replaceAll('.', '-').replace(' × ', '-kere-')}`).join('_')}`;
    derived.set(name, { name, value: +value.toFixed(4), formula });
    return [+value.toFixed(4), name];
  };
  /** Ölçünün token'ı. `real` okurun gördüğü, `f` ve `o` iki izli turda okunan değerdir. */
  const size = (real: number, f: number, o: number, what: string): Bound => {
    if (Math.abs(real) < 0.01) return [0];
    const key = `${real}|${f}|${o}`;
    const known = cache.get(key);
    if (known) return known;
    const find = (): Bound => {
      const one = sizes.filter((id) => near(fine.size[id]!, f) && near(other.size[id]!, o));
      if (one.length) return [real, slashed(one.find((id) => id.startsWith(`${component}.`)) ?? one[0]!)];
      const sum = (terms: [number, string][]) => near(terms.reduce((s, [k, id]) => s + k * fine.size[id]!, 0), f) && near(terms.reduce((s, [k, id]) => s + k * other.size[id]!, 0), o);
      for (const a of nearby) for (const k of [2, 0.5, -1]) if (sum([[k, a]])) return derive(real, [[k, a]]);
      for (const a of nearby) for (const b of nearby) for (const j of [1, 0.5, 2]) for (const k of [-1, 1, -2, 2, -0.5, 0.5]) if (sum([[j, a], [k, b]])) return derive(real, [[j, a], [k, b]]);
      // Sayı token'ı çarpan olabilir: `iç pay + pill.room × boy`.
      for (const a of ['', ...nearby])
        for (const b of nearby)
          for (const n of rates) {
            const [x, y] = [fine, other].map((t) => (a ? t.size[a]! : 0) + t.number[n]! * t.size[b]!);
            if (Math.abs(x! - f) < 0.0004 && Math.abs(y! - o) < 0.0004) return derive(real, a ? [[1, a], [1, `${n} × ${b}`]] : [[1, `${n} × ${b}`]]);
          }
      for (const a of nearby)
        for (const b of nearby)
          for (const k of [-1, 1, -2]) {
            const rest = f - fine.size[a]! - k * fine.size[b]!;
            for (const c of nearby) for (const j of [-1, 1, -2]) if (Math.abs(j * fine.size[c]! - rest) < 0.0003 && sum([[1, a], [k, b], [j, c]])) return derive(real, [[1, a], [k, b], [j, c]]);
          }
      problem(`${what} ${+real.toFixed(2)} bağsız`);
      // Kapta ya da ekranda ölçülen değer: token'ı yoktur, nedeni açıklamada durur.
      const name = `olculen/${component}/${at.path.split('/').slice(2).join('-') || 'kok'}-${ascii(what)}-${String(+real.toFixed(2)).replace('.', '-')}`;
      derived.set(name, { name, value: +real.toFixed(3), formula: '' });
      return [+real.toFixed(3), name];
    };
    const found = find();
    cache.set(key, found);
    return found;
  };
  const color = (tagged: Raw, name: string, what: string): string | undefined => {
    const value = tagged.s[name];
    if (clear(value)) return undefined;
    const id = fine.color[String(value)];
    if (!id) problem(`${what} ${value} bağsız`);
    return id && slashed(id);
  };
  const styleOf = (f: Raw, o: Raw): string | undefined => {
    const id = idsOf('font').find((x) => near(fine.font[x]!, Number(f.s['font-size'])) && near(other.font[x]!, Number(o.s['font-size'])));
    if (!id) {
      problem(`yazı ${f.s['font-size']} bağsız`);
      return undefined;
    }
    const semantic = id.startsWith('type.') ? id : byId.get(id)!.chain.find((x) => x.startsWith('type.'))!;
    return `${slashed(semantic).slice(5)}${byId.get(semantic)!.dependsOn === 'audience' ? '/child' : ''}`;
  };

  type Four = { p: Raw; w: Raw; f: Raw; o: Raw; c: Raw };
  const kidsOf = ({ p, w, f, o, c }: Four): Four[] =>
    p.kids.map((kid, i) => {
      const four = { p: kid, w: w.kids[i]!, f: f.kids[i]!, o: o.kids[i]!, c: c.kids[i]! };
      if (Object.values(four).some((x) => x?.t !== kid.t || x.name !== kid.name)) throw new Error(`${at.combo}: ${at.path}/${kid.name} izli turda başka çizildi`);
      return four;
    });
  const line = (four: Four, side: string): { width: Bound; tagged: number; other: number } => {
    const width = Number(four.p.s[`border-${side}`]);
    if (!width) return { width: [0], tagged: 0, other: 0 };
    const id = sizes.find((x) => near(coarse.size[x]!, Number(four.c.s[`border-${side}`])));
    if (!id) problem(`kenar ${width} bağsız`);
    return id ? { width: [width, slashed(id)], tagged: fine.size[id]!, other: other.size[id]! } : { width: [width], tagged: width, other: width };
  };
  const num = (four: Four, name: string, what = name): Bound | undefined => {
    const value = four.p.s[name];
    if (typeof value !== 'number' || typeof four.f.s[name] !== 'number') return undefined;
    return size(value, four.f.s[name], Number(four.o.s[name]), what);
  };
  const opacity = ({ p, f, o }: Four): Bound | undefined => {
    const value = Number(p.s.opacity);
    const id = idsOf('number').find((x) => Math.abs(fine.number[x]! - Number(f.s.opacity)) < 0.0000011 && Math.abs(other.number[x]! - Number(o.s.opacity)) < 0.0000011);
    if (id) return [value, slashed(id)];
    if (value !== 0 && value !== 1) problem(`opaklık ${value} bağsız`);
    return value === 1 ? undefined : [value];
  };
  const { text = {}, icons = {} } = capture.spec;

  /** Kalan boyu doldurur; içindeki büyüyen parça da doldurur. */
  const stretch = (node: Node) => {
    if (!node.h?.[1]) node.sv = 'FILL';
    for (const kid of node.k ?? []) if (kid.t === 'F' && !kid.abs && node.lay === 'V' && grown.has(kid)) stretch(kid);
  };
  const grown = new Set<Node>();
  const lifted = new Map<Raw, [Bound, number]>();
  /** Boyu belli kutunun içi: kalan yeri tutan parça doldurur, ortada duran ortalanır. */
  const settle = (node: Node) => {
    const kids = (node.k ?? []).filter((kid) => !kid.abs);
    if (node.sh !== 'HUG' && kids.length) {
      const [, right = [0], , left = [0]] = node.pad ?? [];
      const inner = node.b[2] - left[0] - right[0];
      const start = node.b[0] + left[0];
      for (const kid of kids) {
        const capped = kid.maxW && Math.abs(kid.b[2] - kid.maxW[0]) < 1;
        if (kid.sh === 'HUG' && 'FTSC'.includes(kid.t) && (node.lay === 'V' ? capped || Math.abs(kid.b[2] - inner) < 1 : grown.has(kid) && !node.wrap)) kid.sh = 'FILL';
      }
      if (node.lay === 'V' && kids.every((kid) => Math.abs(kid.b[0] - start - (start + inner - kid.b[0] - kid.b[2])) < 1.5) && kids.some((kid) => kid.b[0] - start > 1)) node.cross = 'CENTER';
    }
    node.k?.forEach(settle);
  };
  const equal = (a: Node, b: Node) => a.b.every((x, i) => Math.abs(x - b.b[i]!) < 0.6);
  /** Yalnızca tek parçayı saran, boyasız kutu Figma'da gereksiz katmandır. */
  const collapse = (node: Node): Node => {
    if (node.k) node.k = node.k.map(collapse);
    const [kid] = node.k ?? [];
    const bare = node.t === 'F' && node.k?.length === 1 && !['fill', 'stroke', 'clip', 'mode', 'pad', 'dy', 'minW', 'maxW', 'minH', 'maxH', 'op'].some((key) => key in node);
    if (!bare || !kid || kid.t === 'S' || !equal(node, kid)) return node;
    const { abs: _, ...rest } = kid;
    const sized = kid.t === 'T' || kid.t === 'C' ? { sh: node.sh === 'FILL' ? node.sh : kid.sh } : { w: node.w ?? kid.w, h: node.h ?? kid.h, sh: node.sh === 'FILL' ? 'FILL' : kid.sh === 'FILL' ? undefined : kid.sh, sv: node.sv === 'FILL' ? 'FILL' : kid.sv === 'FILL' ? undefined : kid.sv };
    const one = JSON.parse(JSON.stringify({ ...rest, ...sized, n: ['svg', 'icon', 'text', 'still'].includes(kid.n) ? node.n : kid.n, ...(node.abs ? { abs: node.abs } : {}) })) as Node;
    if (kid.k) one.k = kid.k;
    if (grown.has(node) || grown.has(kid)) grown.add(one);
    return one;
  };
  function build(four: Four, parent?: { four: Four; lay: 'H' | 'V' }): Node | undefined {
    const { p, w } = four;
    const before = at.path;
    at.path += `/${p.name}`;
    try {
      const abs = p.s.position === 'absolute' || p.s.position === 'fixed';
      const op = opacity(four);
      if (op?.[0] === 0 && abs && p.name !== 'before' && p.name !== 'state') return undefined;
      const kind = { box: 'F', text: 'T', icon: 'I', art: 'A', slot: 'S', copy: 'C' }[p.t] as Node['t'];
      const node: Node = { t: kind, n: p.name, b: p.box.map((x) => +x.toFixed(3)) as Node['b'] };
      const grows = w.box[2] - p.box[2] > 16;
      if (op) node.op = op;
      if (Number(p.s.grow) > 0) grown.add(node);
      if (abs && parent) {
        const [px, py, pw, ph] = parent.four.p.box;
        const [x, y, width, height] = p.box;
        const pin = (start: number, end: number, whole: number, moves: boolean) => (Math.abs(start - end) < 1 && start < 1 + whole * 0.02 ? 'STRETCH' : Math.abs(start - end) < 1 ? 'CENTER' : moves || end < start ? 'MAX' : 'MIN');
        const right = px + pw - x - width;
        const bottom = py + ph - y - height;
        if (['before', 'after', 'state'].includes(p.name)) node.abs = ['STRETCH', 'STRETCH'];
        else node.abs = [grows ? 'STRETCH' : pin(x - px, right, pw, w.box[0] - p.box[0] - (parent.four.w.box[0] - px) > 16), pin(y - py, bottom, ph, false)];
      }
      if (p.t === 'text') {
        node.text = p.text!;
        const style = styleOf(four.f, four.o);
        if (style) node.style = style;
        const fill = color(four.f, 'color', 'yazı rengi');
        if (fill) node.fill = fill;
        if (p.s.align === 'center') node.align = 'CENTER';
        if (p.s.align === 'end' || p.s.align === 'right') node.align = 'RIGHT';
        if (/^\d+$/.test(String(p.s['max-lines']))) node.lines = Number(p.s['max-lines']);
        if (String(p.s.deco).includes('underline')) node.deco = 1;
        const lines = Math.round(p.box[3] / Number(p.s['line-height']));
        node.sh = grows || lines > 1 ? 'FILL' : 'HUG';
        node.sv = 'HUG';
        const prop = Object.entries(text).find(([, sample]) => sample === p.text)?.[0];
        if (prop) node.prop = prop;
        const max = num(four, 'max-width');
        if (max?.[1] && !abs) node.maxW = max;
        return node;
      }
      if (p.t === 'slot') {
        node.sh = grows ? 'FILL' : 'HUG';
        node.sv = 'HUG';
        node.of = p.of!;
        // Kapatılabilen slot kutusuyla birlikte gizlenir.
        return capture.spec.slots?.[p.of!]?.optional ? { t: 'F', n: p.of!, b: node.b, lay: 'V', sh: node.sh, sv: 'HUG', k: [node] } : node;
      }
      const width = num(four, 'width', 'en');
      const height = num(four, 'height', 'boy');
      if (p.t === 'icon') {
        node.of = p.of!;
        const fill = color(four.f, 'color', 'ikon rengi');
        if (fill) node.fill = fill;
        node.w = width ?? [p.box[2]];
        node.h = height ?? [p.box[3]];
        const prop = Object.entries(icons).find(([, icon]) => icon.name === p.of)?.[0];
        if (prop) node.prop = prop;
        return node;
      }
      if (p.t === 'copy') {
        node.of = p.of!;
        node.variant = keyOf(p.props!);
        node.texts = p.texts!;
        node.icons = p.icons!;
        if (Object.keys(p.arts ?? {}).length) node.arts = Object.fromEntries(Object.entries(p.arts!).map(([key, art]) => [key, artNames.get(art.slice(2)) ?? art]));
        const inside = kidsOf(four).map((slot) => [slot.p.name, build(slot, { four, lay: 'V' })] as const);
        if (inside.length) node.slots = Object.fromEntries(inside.map(([key, box]) => [key, box?.k?.filter((kid) => !kid.abs) ?? []]));
        node.sh = grows ? 'FILL' : 'HUG';
        node.sv = 'HUG';
        return node;
      }
      if (p.t === 'art') {
        node.of = p.of || p.name;
        if (p.of?.startsWith('d:')) {
          const known = artNames.get(p.of.slice(2));
          if (!known) problem(`çizim tanınmadı ${p.of}`);
          node.of = known ?? '?';
          const prop = Object.entries(capture.spec.arts ?? {}).find(([, art]) => art.name === known)?.[0];
          if (prop) node.prop = prop;
        }
        if (p.turn) node.turn = +p.turn.toFixed(3);
        if (p.of?.endsWith('/inherit') || p.of === 'emblem-flat') {
          const fill = color(four.f, 'color', 'çizim rengi');
          if (fill) node.fill = fill;
        }
        if (width?.[1]) node.w = width;
        if (height?.[1]) node.h = height;
        return node;
      }
      // Kutu
      if (p.theme) node.mode = p.theme;
      if (Number(p.s.grow) > 0) grown.add(node);
      const edges = sides.map((side) => line(four, side));
      const fill = color(four.f, 'bg', 'zemin');
      if (fill) node.fill = fill;
      if (edges.some((e) => e.width[0] > 0)) {
        const i = edges.findIndex((e) => e.width[0] > 0);
        const stroke = color(four.f, `border-color-${sides[i]}`, 'kenar rengi');
        if (stroke) {
          node.stroke = stroke;
          node.sw = edges.map((e) => e.width);
        }
      }
      const rad = corners.map((corner) => (four.p.s[`radius-${corner}`] === '50%' ? [9999, 'radius/full'] : (num(four, `radius-${corner}`, 'köşe') ?? [0]))) as Bound[];
      if (rad.some(([r]) => r > 0)) node.rad = rad;
      if (/hidden|clip/.test(String(p.s.overflow))) node.clip = 1;
      if (p.name === 'before' || p.name === 'after') {
        node.t = 'R';
        return node;
      }
      const pad = sides.map((side, i) => {
        const [a, b, c] = [four.p, four.f, four.o].map((x) => Number(x.s[`padding-${side}`]));
        // Figma kenarı iç paya katmaz: kenarı geri eklenince token'ın kendisi kalır.
        return size(a! + edges[i]!.width[0], b! + edges[i]!.tagged, c! + edges[i]!.other, `iç pay ${side}`);
      }) as [Bound, Bound, Bound, Bound];
      const up = lifted.get(p);
      if (up) {
        pad[0] = up[0];
        node.b = [node.b[0], node.b[1] + up[1], node.b[2], node.b[3] - up[1]];
        delete node.clip;
      }
      if (pad.some(([x]) => x > 0)) node.pad = pad;
      const kids = kidsOf(four);
      const over = (a: Four, b: Four) => a.p.box[0] < b.p.box[0] + b.p.box[2] - 1 && b.p.box[0] < a.p.box[0] + a.p.box[2] - 1 && a.p.box[1] < b.p.box[1] + b.p.box[3] - 1 && b.p.box[1] < a.p.box[1] + a.p.box[3] - 1;
      // Aynı gözde üst üste duran seçeneklerden görünmeyeni çizilmez.
      const ghost = (kid: Four) => kid.p.s.opacity === 0 && !['before', 'state'].includes(kid.p.name) && kids.some((x) => x !== kid && over(x, kid) && x.p.s.opacity !== 0);
      const flow = kids.filter((kid) => !ghost(kid)).filter(({ p: k }) => k.s.position !== 'absolute' && k.s.position !== 'fixed');
      // Yukarı taşan ilk parça: eksi boşluk kendi üst payından düşülür, taşanı kesmez.
      const [head] = flow;
      const lift = head ? Number(head.p.s['margin-top']) : 0;
      if (head && lift < 0) {
        const at = [head.p, head.f, head.o].map((x) => Number(x.s['margin-top']) + Number(x.s['padding-top']));
        if (at[0]! >= 0) lifted.set(head.p, [size(at[0]!, at[1]!, at[2]!, 'üst pay'), -lift]);
      }
      const flex = String(p.s.display).includes('flex');
      let lay: 'H' | 'V' = flex ? (String(p.s.dir).startsWith('column') ? 'V' : 'H') : 'V';
      if (!flex && flow.length > 1 && flow[1]!.p.box[1] < flow[0]!.p.box[1] + flow[0]!.p.box[3] - 1 && !over(flow[0]!, flow[1]!)) lay = 'H';
      // Her satırı tek parça olan sarma alt alta dizilimdir.
      const stacked = lay === 'H' && p.s.wrap === 'wrap' && flow.length > 1 && flow.slice(1).every((kid, i) => kid.p.box[1] >= flow[i]!.p.box[1] + flow[i]!.p.box[3] - 1);
      if (stacked) lay = 'V';
      node.lay = lay;
      node.k = [];
      for (const kid of kids) {
        if (ghost(kid)) continue;
        const built = build(kid, { four, lay });
        // Boyası ve içi olmayan kutu (dokunma alanı) Figma'ya geçmez.
        if (!built || (built.t === 'F' && built.abs && !built.k?.length && !built.fill && !built.stroke && built.n !== 'state')) continue;
        if (built.t === 'F' && built.abs && built.b[3] < 0.5 && built.k?.length) {
          // Boyu sıfır olan taşıyıcı içindekinin boyunu alır.
          const top = Math.min(...built.k.map((x) => x.b[1]));
          built.b = [built.b[0], top, built.b[2], Math.max(...built.k.map((x) => x.b[1] + x.b[3])) - top];
        }
        if (built.t === 'F' && built.abs && !built.k?.length) {
          built.t = 'R';
          for (const key of ['pad', 'lay', 'sh', 'sv', 'main', 'cross'] as const) delete built[key];
        }
        if (built.t === 'A' && !built.w?.[1] && !built.turn) {
          const fits = (i: 2 | 3) => Math.abs(built.b[i] - p.box[i]) < 1;
          if (fits(2) && fits(3)) Object.assign(built, { sh: 'FILL', sv: 'FILL' });
        }
        if (built.t === 'A') {
          // Kendi boyu yazmayan çizim: kutusunun hangi token'dan geldiği aranır.
          const quiet = built.sh === 'FILL' ? problems.length : -1;
          built.w ??= size(kid.p.box[2], kid.f.box[2], kid.o.box[2], 'çizim eni');
          built.h ??= size(kid.p.box[3], kid.f.box[3], kid.o.box[3], 'çizim boyu');
          if (quiet >= 0) problems.splice(quiet);
        }
        const first = flow[0];
        // Aynı gözdeki ikinci parça (ızgarada üst üste duran) akıştan çıkar.
        if (!flex && first && kid !== first && flow.includes(kid) && over(first, kid)) {
          if (kid.p.s.opacity === 0) continue;
          built.abs = ['CENTER', 'CENTER'];
        }
        node.k.push(built);
      }
      const inFlow = node.k.filter((k) => !k.abs);
      const gapName = lay === 'H' && !stacked ? 'column-gap' : 'row-gap';
      const gap = flex || String(p.s.display).includes('grid') ? num(four, gapName, 'boşluk') : undefined;
      if (gap && inFlow.length > 1) node.gap = gap;
      else if (inFlow.length > 1) {
        const gaps = inFlow.slice(1).map((k, i) => (lay === 'V' ? k.b[1] - inFlow[i]!.b[1] - inFlow[i]!.b[3] : k.b[0] - inFlow[i]!.b[0] - inFlow[i]!.b[2]));
        const [one] = gaps;
        if (gaps.every((g) => Math.abs(g - one!) < 0.6)) {
          const second = flow[1]!;
          const margin = num(second, lay === 'V' ? 'margin-top' : 'margin-left', 'boşluk');
          node.gap = margin && Math.abs(margin[0] - one!) < 0.6 ? margin : Math.abs(one!) < 0.6 ? [0] : [+one!.toFixed(2)];
          if (!node.gap[1] && node.gap[0]) problem(`aralık ${node.gap[0]} bağsız`);
        } else problem(`aralıklar farklı: ${gaps.map((g) => +g.toFixed(1)).join(', ')}`);
      }
      if (p.s.wrap === 'wrap' && lay === 'H' && !inFlow.some((k) => k.sh === 'FILL')) {
        node.wrap = 1;
        const cgap = num(four, 'row-gap', 'satır arası');
        if (cgap) node.cgap = cgap;
      }
      const main = String(p.s.main);
      const cross = String(p.s.cross);
      if (stacked) node.cross = 'MIN';
      else if (flex) {
        node.main = main === 'center' ? 'CENTER' : /end/.test(main) ? 'MAX' : main === 'space-between' ? 'SPACE_BETWEEN' : 'MIN';
        node.cross = cross === 'center' ? 'CENTER' : /end/.test(cross) ? 'MAX' : /baseline/.test(cross) ? 'BASELINE' : 'MIN';
      } else if (String(p.s.display).includes('grid') && lay === 'V') {
        if (cross === 'center' || p.s['align-content'] === 'center') node.main = 'CENTER';
        if (p.s['justify-items'] === 'center' || main === 'center') node.cross = 'CENTER';
      }
      // Kare kutu: boyu token'dan geliyorsa eni de ondandır (`min(100%, …)` kabı geçmez).
      const square = !width && grows && height?.[1] && Math.abs(p.box[2] - p.box[3]) < 0.6 ? height : undefined;
      const wide = width ?? square;
      node.sh = wide && wide[0] > 0 ? 'FIXED' : grows ? 'FILL' : 'HUG';
      if (node.sh === 'FIXED') node.w = wide!;
      const whole = !parent && Math.abs(p.box[3] - (capture.heights?.[at.combo] ?? NaN)) < 1;
      node.sv = whole || (height && height[0] > 0) ? 'FIXED' : 'HUG';
      // Yazılı boyu aşan büyüyen kutu: boyu kabından gelir.
      if (height && height[0] > 0 && !(Number(p.s.grow) > 0 && parent && Math.abs(height[0] - p.box[3]) > 1)) node.h = height;
      if (node.sv === 'FIXED')
        // Boyu belli kutuda büyüyen parça kalan yeri doldurur.
        for (const kid of inFlow) {
          const source = flow.find((x) => x.p.box[1] - 0.01 <= kid.b[1] && Math.abs(x.p.box[1] - kid.b[1]) < 0.01 && x.p.name === kid.n);
          if (kid.t === 'F' && lay === 'V' && Number(source?.p.s.grow) > 0) stretch(kid);
        }
      for (const [key, name] of [['minW', 'min-width'], ['maxW', 'max-width'], ['minH', 'min-height'], ['maxH', 'max-height']] as const) {
        const value = num(four, name);
        if (value && value[0] > 0 && !(key.startsWith('min') && value[0] <= 1)) node[key] = value;
      }
      const shift = /matrix\(1, 0, 0, 1, 0, ([\d.-]+)\)/.exec(String(p.s.transform));
      if (shift && Number(shift[1])) {
        const parts = [four.p, four.f, four.o].map((x) => parseFloat(/, ([\d.e-]+)\)$/.exec(String(x.s.transform))?.[1] ?? '0'));
        node.dy = size(parts[0]!, parts[1]!, parts[2]!, 'kayma');
      }
      if (p.s.outline !== 'none' && Number(p.s['outline-width']) > 0) {
        const id = sizes.find((x) => near(coarse.size[x]!, Number(four.c.s['outline-width'])));
        // Tarayıcı çizginin uzaklığını da tam piksele yuvarlar: iri turdan okunur.
        const away = sizes.find((x) => near(coarse.size[x]!, Number(four.c.s['outline-offset'])));
        const offset: Bound = [Number(p.s['outline-offset']), ...(away ? [slashed(away)] : [])] as Bound;
        if (!id || (offset[0] && !away)) problem('odak halkası bağsız');
        const stroke = color(four.f, 'outline-color', 'odak rengi');
        const grown = rad.map(([r, name]): Bound => {
          if (!r || !name || !away) return [r];
          const own = derived.get(name);
          if (!own) return derive(r + offset[0], [[1, name.replaceAll('/', '.')], [1, away]]);
          const sum = { name: `${name}_${away.replaceAll('.', '-')}`, value: own.value + offset[0], formula: `${own.formula} + ${away}` };
          derived.set(sum.name, sum);
          return [sum.value, sum.name];
        });
        const o = offset[0];
        node.k.push({ t: 'R', n: 'focus-ring', b: [node.b[0] - o, node.b[1] - o, node.b[2] + 2 * o, node.b[3] + 2 * o], abs: ['STRETCH', 'STRETCH'], ...(stroke ? { stroke } : {}), sw: Array.from({ length: 4 }, () => (id ? [Number(p.s['outline-width']), slashed(id)] : [Number(p.s['outline-width'])]) as Bound), rad: grown });
      }
      return node;
    } finally {
      at.path = before;
    }
  }
  const trees = capture.plain.map((p, i) => {
    at = { combo: i, path: '' };
    const tree = build({ p, w: capture.wider[i]!, f: capture.fine[i]!, o: capture.other[i]!, c: capture.coarse[i]! })!;
    // Bileşenin kökü her zaman kutudur.
    if (tree.k) tree.k = tree.k.map(collapse);
    settle(tree);
    return tree.t === 'F' ? tree : { t: 'F', n: 'kok', b: tree.b, lay: 'V', sh: tree.sh!, sv: 'HUG', k: [tree] };
  });
  // Basınca inen kutu: Figma'da kök yer değiştiremez. Zemini ayrı katmana çıkar, içiyle birlikte iner.
  const sinking = new Map<string, Bound>();
  const visit = (node: Node, path: string, see: (node: Node, path: string) => void) => {
    see(node, path);
    node.k?.forEach((kid) => visit(kid, `${path}/${kid.n}`, see));
  };
  trees.forEach((tree) => visit(tree, tree.n, (node, path) => node.dy && sinking.set(path, node.dy)));
  trees.forEach((tree, i) =>
    visit(tree, tree.n, (node, path) => {
      if (!sinking.has(path)) return;
      at = { combo: i, path };
      const { fill, stroke, sw, rad, dy } = node;
      const [x, y, w, h] = node.b;
      const kids = node.k ?? [];
      if (fill || stroke) kids.unshift({ t: 'R', n: 'surface', b: [x, y, w, h], abs: ['STRETCH', 'STRETCH'], ...(fill ? { fill } : {}), ...(stroke ? { stroke, sw: sw! } : {}), ...(rad ? { rad } : {}) });
      delete node.fill;
      delete node.stroke;
      delete node.sw;
      delete node.dy;
      node.k = kids;
      if (!dy) return;
      const [d, name] = dy as [number, string];
      const pad = (node.pad ??= [[0], [0], [0], [0]]);
      const shifted = ([value, key]: Bound, k: 1 | -1): Bound => {
        if (value + k * d < 0) problem(`iniş için pay yok: ${value}`);
        if (!key) return derive(value + k * d, [[k, name.replaceAll('/', '.')]]);
        const own = derived.get(key);
        return own ? derive(value + k * d, [[1, key.replace('hesap/', '').replaceAll('/', '.')], [k, name.replaceAll('/', '.')]]) : derive(value + k * d, [[1, key.replaceAll('/', '.')], [k, name.replaceAll('/', '.')]]);
      };
      node.pad = [shifted(pad[0], 1), pad[1], shifted(pad[2], -1), pad[3]];
      const lower = (kid: Node) => {
        kid.b = [kid.b[0], +(kid.b[1] + d).toFixed(3), kid.b[2], kid.b[3]];
        kid.k?.forEach(lower);
      };
      // Ekrandan okunan kutu köke göre: kök indiği için içindekiler yerinde görünür.
      kids.forEach(lower);
    }),
  );
  return { trees, derived: [...derived.values()], problems };
}
export type { Tags };
