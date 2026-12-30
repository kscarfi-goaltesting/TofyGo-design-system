// Amblem hareketlerinin Figma yükü. Kaynak `packages/motion/generated/assets/lottie`; önce `pnpm marka`.
//   node scripts/figma/hareketler.ts [hareket/emblem-fill …]
import { readFileSync } from 'node:fs';
import { root, writePayload } from './yuk.ts';

interface Key { t: number; s: number[]; o?: { x: number[]; y: number[] }; i?: { x: number[]; y: number[] }; h?: 1 }
interface Prop { a: 0 | 1; k: number | number[] | Key[] }
interface Shape { ty: string; ks?: { k: { v: number[][]; i: number[][]; o: number[][]; c: boolean } }; c?: { k: number[] }; it?: Shape[] }
interface Layer { ty: number; nm: string; ind: number; parent?: number; ks: Record<'o' | 'r' | 'p' | 'a' | 's', Prop>; shapes?: Shape[]; ip: number; op: number }
type Track = [number, number, (string | number[])?][];
export interface Item { n: string; d?: string; fill?: string; op?: string; gone?: 1; tracks?: Record<string, Track>; k?: Item[] }

const easings = JSON.parse(readFileSync(new URL('packages/tokens/dist/meta.json', root), 'utf8')) as { id: string; value: unknown }[];
const known = new Map(easings.filter(({ id }) => id.startsWith('ease.')).map(({ id, value }) => [String(value).split(', ').map(Number).join(), id.replace('.', '/')]));

function track(prop: Prop, rate: number, map: (s: number[]) => number): Track | undefined {
  if (!prop.a) return undefined;
  const keys = prop.k as Key[];
  return keys.map((key, i): [number, number, (string | number[])?] => {
    const at = +(key.t / rate).toFixed(4);
    const from = keys[i - 1];
    if (!from) return [at, map(key.s)];
    // Lottie'de eğri çıkılan karede yazar, Figma'da varılan karede.
    const curve = from.o && from.i ? [from.o.x[0]!, from.o.y[0]!, from.i.x[0]!, from.i.y[0]!] : [0, 0, 1, 1];
    return [at, map(key.s), from.h ? 'hold' : (known.get(curve.join()) ?? curve)];
  });
}
/** Lottie'nin noktaları on katıyla yazılır, `s: 10` geri küçültür. */
type Turn = [degrees: number, x: number, y: number];
function pathOf(shape: Shape, scale: number, dx: number, dy: number, turns: Turn[]): string {
  const { v, i, o, c } = shape.ks!.k;
  const at = (point: number[], add = [0, 0]) => {
    let [x, y] = [(point[0]! + add[0]!) * scale + dx, (point[1]! + add[1]!) * scale + dy];
    for (const [degrees, cx, cy] of turns) {
      const [sin, cos] = [Math.sin((degrees * Math.PI) / 180), Math.cos((degrees * Math.PI) / 180)];
      [x, y] = [cx + (x - cx) * cos - (y - cy) * sin, cy + (x - cx) * sin + (y - cy) * cos];
    }
    return `${+x.toFixed(3)} ${+y.toFixed(3)}`;
  };
  const parts = v.map((point, n) => (n === 0 ? `M${at(point)}` : `C${at(v[n - 1]!, o[n - 1])} ${at(point, i[n])} ${at(point)}`));
  if (c) parts.push(`C${at(v.at(-1)!, o.at(-1))} ${at(v[0]!, i[0])} ${at(v[0]!)}Z`);
  return parts.join('');
}
export function readLottie(file: string, fillOf: (color: string, layer: string) => string) {
  const lottie = JSON.parse(readFileSync(new URL(`packages/motion/generated/assets/lottie/${file}.json`, root), 'utf8')) as { fr: number; op: number; w: number; h: number; layers: Layer[] };
  const { layers, fr } = lottie;
  const spot = (layer: Layer): [number, number] => {
    const parent = layers.find(({ ind }) => ind === layer.parent);
    const [px, py] = parent ? spot(parent) : [0, 0];
    const fixed = (prop: Prop) => (prop.a ? (prop.k as Key[])[0]!.s : (prop.k as number[]));
    const [p, a] = [fixed(layer.ks.p), fixed(layer.ks.a)];
    return [px + p[0]! - a[0]! * (layer.ty === 4 ? 0.1 : 1), py + p[1]! - a[1]! * (layer.ty === 4 ? 0.1 : 1)];
  };
  const build = (layer: Layer, outer: Turn[] = []): Item => {
    const [px, py] = spot({ ...layer, ty: 3, ks: { ...layer.ks, a: { a: 0, k: [0, 0] } } });
    // Duran görüntü son karedir: son açı çizime işlenir, kareler ona göre döner. Figma'nın artısı saatin tersidir.
    const last = layer.ks.r.a ? (layer.ks.r.k as Key[]).at(-1)!.s[0]! : (layer.ks.r.k as number);
    const turns: Turn[] = last % 360 ? [[last, px, py], ...outer] : outer;
    const base = layer.ty === 4 ? 10 : 100;
    const [first] = layer.ks.p.a ? (layer.ks.p.k as Key[]) : [];
    const tracks = Object.fromEntries(
      Object.entries({
        opacity: track(layer.ks.o, fr, ([v]) => +(v! / 100).toFixed(4)),
        scale: track(layer.ks.s, fr, ([v]) => +(v! / base).toFixed(4)),
        rotate: track(layer.ks.r, fr, ([v]) => +(last - v!).toFixed(3)),
        x: first && track(layer.ks.p, fr, ([v]) => +(v! - first.s[0]!).toFixed(3)),
        y: first && track(layer.ks.p, fr, ([, v]) => +(v! - first.s[1]!).toFixed(3)),
      }).filter(([, value]) => value),
    ) as Record<string, Track>;
    // Bir süre görünen katman öncesinde ve sonrasında saydamdır, duran görüntüde yoktur.
    const brief = layer.ty === 4 && layer.op < lottie.op;
    if (brief) tracks.opacity = [[0, 0], [+(layer.ip / fr).toFixed(4), 1, 'hold'], [+(layer.op / fr).toFixed(4), 0, 'hold']];
    const some = { ...(Object.keys(tracks).length ? { tracks } : {}), ...(brief ? { gone: 1 as const } : {}) };
    const kids = layers.filter(({ parent }) => parent === layer.ind).reverse().map((kid) => build(kid, turns));
    if (layer.ty !== 4) return { n: layer.nm, ...some, k: kids };
    const [x, y] = spot(layer);
    const groups = layer.shapes!.map((group) => ({ d: group.it!.filter(({ ty }) => ty === 'sh').map((shape) => pathOf(shape, 0.1, x, y, turns)).join(''), color: group.it!.find(({ ty }) => ty === 'fl')!.c!.k.slice(0, 3).map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('') }));
    // Lottie'de ilk biçim en üsttedir.
    if (groups.length === 1) return { n: layer.nm, d: groups[0]!.d, fill: fillOf(groups[0]!.color, layer.nm), ...some };
    return { n: layer.nm, ...some, k: groups.reverse().map((group, i) => ({ n: `${layer.nm}-${i + 1}`, d: group.d, fill: fillOf(group.color, layer.nm) })) };
  };
  return { ...lottie, seconds: lottie.op / fr, nodes: layers.filter(({ parent }) => parent === undefined).reverse().map((layer) => build(layer)) };
}

if (import.meta.main) {
  const ink: Record<string, string> = Object.fromEntries(['accent', 'record', 'ink'].flatMap((group) => easings.filter(({ id }) => id.startsWith(`ref.${group}.`)).map(({ id, value }) => [String(value).slice(1).toLowerCase(), id.replaceAll('.', '/')])));
  const fill = (color: string) => ({ '8350da': 'spinner/full', d7cbf7: 'spinner/empty', ...ink })[color] ?? (() => { throw new Error(`renk tanımsız: ${color}`); })();
  const asked = process.argv.slice(2);
  const { site } = JSON.parse(readFileSync(new URL('docs/yayin.json', root), 'utf8')) as { site: string };
  const viewBox: Record<string, string> = {};
  const item = (file: string, name: string, width: number, edit = (node: Item) => node) => {
    const { w, h, seconds, nodes } = readLottie(file, fill);
    viewBox[name] = `0 0 ${w} ${h}`;
    const walk = (node: Item): Item => edit({ ...node, ...(node.k ? { k: node.k.map(walk) } : {}) });
    return { name, width, height: (width * h) / w, duration: seconds, description: `${file}.json, ${seconds} sn`, nodes: nodes.map(walk) };
  };
  // Renk bulunduğu yazıdan gelir: boş parça aynı rengin saydam hâlidir.
  const inherit = (node: Item): Item => (node.fill === 'spinner/empty' ? { ...node, fill: 'spinner/full', op: 'opacity/rest' } : node);
  const items = [item('emblem-loading', 'hareket/emblem-loading/default', 48), item('emblem-loading', 'hareket/emblem-loading/inherit', 48, inherit)];
  // Köşe izi: aynı biçim, tek renk, duran.
  const flat = item('emblem-loading', 'emblem-flat', 480);
  const plain = (node: Item): Item[] => (node.k ? node.k.flatMap(plain) : node.d && (!node.n.endsWith('-empty') || node.n === 'pad') ? [{ n: node.n, d: node.d, fill: 'spinner/full' }] : []);
  items.push({ ...flat, description: 'Tek renkli amblem. Rengini bulunduğu yüzey verir.', nodes: flat.nodes.flatMap(plain) });
  items.push(item('emblem-fill', 'hareket/emblem-fill', 480), item('stamp-press', 'hareket/stamp-press', 512));
  const { files } = writePayload('hareketler', ['animasyon'], { page: 'Hareketler', items: asked.length ? items.filter(({ name }) => asked.includes(name)) : items, viewBox, note: `Figma önizlemesidir, üründe .lottie kullanılır.\n\n[Storybook: Hareket](${site}/storybook/?path=/docs/temel-hareket--belge)` });
  console.log(files.join('\n'), JSON.stringify(items[0]).slice(0, 1800));
}
