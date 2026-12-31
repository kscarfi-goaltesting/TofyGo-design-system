// Okunan sayfayı Figma ağacına çevirir: flex → auto layout, token izi → değişken adı.
import { readFileSync } from 'node:fs';
import type { Raw, Tags } from '../../apps/docs/figma/tip.ts';
import type { Capture } from '../../apps/docs/figma/tip.ts';
import { artNames } from './cizim-adlari.ts';
import { lookOf, matchCopy } from './kopya.ts';
import { layout, natural, type Off } from './yerlesim.ts';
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
  /** Çok renkli çizimin renkleri, çizimde ilk göründükleri sırayla. */
  dyes?: string[];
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
  /** Yazı ve gerilmemiş eni */
  text?: string;
  ink?: number;
  style?: string;
  /** Stili olmayan yazı: kalınlık, boy, satır aralığı, aile */
  font?: [number, Bound, Bound, string];
  align?: 'CENTER' | 'RIGHT';
  lines?: number;
  /** Alt çizginin kalınlığı ve yazıdan uzaklığı. Figma ikisini de değişkene bağlamaz. */
  deco?: [number, number];
  /** İkonun, çizimin ya da slotun adı */
  of?: string;
  prop?: string;
  /** Yalnızca bu seçmeli prop'la var olan parça: açma kapama ona bağlanır. */
  only?: string;
  turn?: number;
  /** Kendi temasını taşıyan kutu */
  /** `of`: aynı adlı parçaların sayısı; `kind`: türü içindeki sırası. Kümede katman sayısı başkaysa tür sırası geçerlidir. */
  over?: { n: string; i: number; of?: number; kind?: ['T' | 'I', number]; fill?: string; stroke?: string; rad?: Bound[] }[];
  mode?: string;
  /** Kopyanın varyantı, yazıları ve ikonları */
  variant?: string;
  texts?: Record<string, string>;
  icons?: Record<string, string>;
  zoom?: number;
  arts?: Record<string, string>;
  /** Kopyanın yuvalarına konan içerik */
  slots?: Record<string, Node[]>;
  /** En boy oranı kilitli */
  ratio?: 1;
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

const slashed = (id: string) => id.replaceAll('.', '/');
const sides = ['top', 'right', 'bottom', 'left'] as const;
const corners = ['top-left', 'top-right', 'bottom-right', 'bottom-left'] as const;
const clear = (color: unknown) => /^rgba\(.*, 0\)$|^transparent$/.test(String(color));
export const keyOf = (combo: Record<string, unknown>) => Object.entries(combo).map(([name, value]) => `${name}=${value}`).join(', ');
const ascii = (text: string) => text.replace(/[çğıöşü]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' })[c]!).replace(/[^a-z0-9]+/gi, '-').toLowerCase();
const near = (a: number, b: number) => Math.abs(a - b) <= Math.max(0.00015, Math.abs(a) * 0.000006);

/** Kendi yazısını taşıyan küçük parça: yazısı dıştaki bileşenin prop'uysa örnek değil düğüm olur, prop doğrudan bağlanır. */
const wordy = new Set(['Heading', 'Text', 'Label', 'HintText', 'FieldMessage', 'Icon']);
export interface Miss { of: string; why: string; needs?: string }
/** `target`: Figma'da kümesi olan bileşenin okunmuş hâli. */
interface Variable { name: string; type?: string; hidden?: boolean; values: Record<string, number | string | { alias: string }> }
const figmaTokens = JSON.parse(readFileSync(new URL('../../packages/tokens/dist/figma.json', import.meta.url), 'utf8')) as { collections: { variables: Variable[] }[]; textStyles: { name: string; bind: Record<string, string> }[] };
const byVariable = new Map(figmaTokens.collections.flatMap((x) => x.variables.map((one) => [one.name, one] as const)));
const valueOf = (name: string): number => {
  const [value] = Object.values(byVariable.get(name)!.values);
  return typeof value === 'object' ? valueOf(value.alias) : Number(value);
};
/** Renk token'ının verilen temadaki değeri, `#rrggbb`. */
const colorOf = (name: string, mode: string): string => {
  const { values } = byVariable.get(name) ?? { values: { '': '' } };
  const value = (values as Variable['values'])[mode] ?? Object.values(values)[0]!;
  return typeof value === 'object' ? colorOf(value.alias, mode) : String(value).slice(0, 7).toLowerCase();
};
const rgbOf = (value: unknown): string | undefined => {
  const [, ...parts] = /^rgba?\((\d+), (\d+), (\d+)/.exec(String(value)) ?? [];
  return parts.length ? `#${parts.map((x) => Number(x).toString(16).padStart(2, '0')).join('')}` : undefined;
};
const colorNames = [...byVariable.values()].filter(({ type, name }) => type === 'COLOR' && !name.startsWith('ref/')).map(({ name }) => name);
const rawNames = [...byVariable.values()].filter(({ type, name }) => type === 'COLOR' && name.startsWith('ref/')).map(({ name }) => name);
/** Yazı stillerinin boyu, kalınlığı ve satır aralığı. */
const textTypes = new Map(figmaTokens.textStyles.map(({ name, bind }) => [name, { size: valueOf(bind.fontSize!), weight: valueOf(bind.fontWeight!), line: valueOf(bind.lineHeight!) }]));
export function convert(capture: Capture, component: string, target: (name: string) => Capture | undefined = () => undefined, quick = false) {
  const misses: Miss[] = [];
  const problems: Problem[] = [];
  /** Kümesinden farklı görünen örnekler: bakılacak liste. */
  const looks: { of: string; variant: string; unlike: string[] }[] = [];
  const derived = new Map<string, Derived>();
  const { fine, other, coarse } = capture.tags;
  const idsOf = (key: 'size' | 'number' | 'font') => Object.keys(fine[key]).filter((id) => id in other[key]);
  const sizes = idsOf('size');
  // Hesaplanan değer yalnızca bileşenin kendi token'larından ve anlamsal ölçülerden aranır.
  const nearby = sizes.filter((id) => id.startsWith(`${component}.`) || byId.get(id)!.layer === 'semantic');
  const rates = idsOf('number').filter((id) => id.startsWith(`${component}.`) || id.startsWith('pill.'));
  const cache = new Map<string, Bound>();
  /** İçteki parçanın token ailesi: `/field/box` içinde `field.*` de aranır. */
  const families = new Map<string, string[]>();
  const familyOf = (path: string): string[] => {
    const known = families.get(path);
    if (known) return known;
    const own = new Set(path.split('/').filter(Boolean));
    const found = sizes.filter((id) => byId.get(id)!.layer === 'component' && !id.startsWith(`${component}.`) && own.has(id.split('.')[0]!));
    families.set(path, found);
    return found;
  };
  let at: { combo: number; path: string; line?: [number, number, number]; mode?: 'light' | 'dark' | undefined } = { combo: 0, path: '' };
  const problem = (what: string) => problems.push({ ...at, what });
  // Figma değişken adında nokta kabul etmez.
  const factor = (k: number) => (k === 1 ? '' : `${k < 0 ? 'eksi-' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k) === 0.5 ? 'yari-' : `${Math.abs(k)}-`}`);
  const derive = (value: number, terms: [number, string][]): Bound => {
    const formula = terms.map(([k, id], i) => `${k < 0 ? '− ' : i ? '+ ' : ''}${Math.abs(k) === 1 ? '' : `${Math.abs(k)} × `}${id}`).join(' ');
    const name = `hesap/${terms.map(([k, id]) => `${factor(k)}${id.replaceAll('.', '-').replace(' × ', '-kere-')}`).join('_')}`;
    derived.set(name, { name, value: +value.toFixed(4), formula });
    return [+value.toFixed(4), name];
  };
  /** Değişkenin takma adlar çözülünce kalan sayısı. */
  const baseOf = (name: string): number | undefined => {
    const value = Object.values(byVariable.get(name)?.values ?? {})[0] as number | { alias: string } | undefined;
    return typeof value === 'object' ? baseOf(value.alias) : value;
  };
  /**
   * Rastlantı: üç token'lı ya da türü karışık toplam sayıyı tutturur ama kural değildir (`radius.card − 2 × radius.control.xs + …`).
   * Köşe yalnız köşeyle, odak payıyla, çizgiyle ya da bileşenin kendi iç payıyla toplanır. Üç terimin en az ikisi bileşen token'ıdır.
   */
  const sound = (terms: [number, string][]) => {
    const ids = terms.map(([, id]) => id);
    const round = ids.filter((id) => /(^|\.)radius(\.|$)/.test(id));
    const rest = ids.filter((id) => !round.includes(id));
    if (terms.length > 1 && ids.some((id) => /^offset\.(?!focus)/.test(id))) return false;
    if (round.length > 1 || (round.length && !rest.every((id) => /^(offset\.focus|line-width\.)|\.(inset|ring|halo|padding)(\.|$)/.test(id)))) return false;
    if (terms.length < 3) return true;
    // Üçüncü terim ya çizgi ya odak payıdır ya da iki yandan da düşülür.
    const [, [k], [j, last]] = terms as [[number, string], [number, string], [number, string]];
    return ids.filter((id) => byId.get(id)?.layer === 'component').length > 1 && (/^(offset\.focus|line-width\.)/.test(last) || (k === j && k < 0));
  };
  /** Ölçünün adı aynı türdeki kendi token'ında aranır: `min()` ile sınırlanan boyda iz okunmaz, sayı tutar. */
  const kinds: [RegExp, RegExp][] = [
    [/köşe/, /radius/],
    [/pay|aralık|içeri/, /padding|gap|inset|space/],
    [/^(en|boy|max-width|min-width|min-height|çizim eni|çizim boyu|width|height)$/, /size|height|width|ring|line|heading|print|\.(xs|sm|md|lg|xl)$/],
  ];
  const ownOf = (what: string, real: number) => {
    const kind = kinds.find(([name]) => name.test(what))?.[1];
    return kind && sizes.find((id) => id.startsWith(`${component}.`) && kind.test(id) && (kind.source === 'radius' || !/radius|padding|gap/.test(id) || /padding/.test(kind.source)) && Math.abs((baseOf(slashed(id)) ?? NaN) - real) < 0.01);
  };
  /** Ölçünün token'ı. `real` okurun gördüğü, `f` ve `o` iki izli turda okunan değerdir. */
  const size = (real: number, f: number, o: number, what: string): Bound => {
    if (Math.abs(real) < 0.01) return [0];
    // Yalnızca kopyalar aranıyorsa token eşleşmesi gerekmez.
    if (quick) return [real, 'aranmadı'];
    const family = familyOf(at.path);
    const key = `${real}|${f}|${o}|${family[0] ?? ''}|${at.line?.[0] ?? ''}`;
    const known = cache.get(key);
    if (known) return known;
    const find = (nearby: string[], last: boolean): Bound | undefined => {
      const one = sizes.filter((id) => near(fine.size[id]!, f) && near(other.size[id]!, o));
      if (one.length) {
        const best = one.find((id) => id.startsWith(`${component}.`)) ?? one[0]!;
        // Bileşen başka ailenin değişkenini kendi token'ıyla değiştirebilir (Timeline `icon`): adın değeri ekrandaki sayı olmalı.
        const own = sizes.find((id) => id.startsWith(`${component}.`) && baseOf(slashed(id)) === real);
        return [real, slashed(own && Math.abs((baseOf(slashed(best)) ?? real) - real) > 0.6 ? own : best)];
      }
      const sum = (terms: [number, string][]) => sound(terms) && near(terms.reduce((s, [k, id]) => s + k * fine.size[id]!, 0), f) && near(terms.reduce((s, [k, id]) => s + k * other.size[id]!, 0), o);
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
      // Yazının satır boyu (CSS `1lh`): işaret ilk satırın ortasında durur.
      if (at.line) {
        const [lineReal, lineFine, lineOther] = at.line;
        const id = `satir-boyu-${String(+lineReal.toFixed(2)).replace('.', '-')}`;
        const fits = (k: number, j: number, a?: string) => Math.abs(k * lineFine + (a ? j * fine.size[a]! : 0) - f) < 0.05 && Math.abs(k * lineOther + (a ? j * other.size[a]! : 0) - o) < 0.05;
        if (fits(1, 0)) return derive(real, [[1, id]]);
        for (const a of nearby) for (const [k, j] of [[0.5, -0.5], [-0.5, 0.5], [1, 2], [2, 2], [1, 1]] as const) if (fits(k, j, a)) return derive(real, [[k, id], [j, a]]);
      }
      if (!last) return undefined;
      const own = ownOf(what, real);
      if (own) return [real, slashed(own)];
      problem(`${what} ${+real.toFixed(2)} bağsız`);
      // Kapta ya da ekranda ölçülen değer: kuralı token'lardan çıkarılamadı, nedeni açıklamada durur.
      const name = `olculen/${component}/${at.path.split('/').slice(2).join('-') || 'kok'}-${ascii(what)}-${String(+real.toFixed(2)).replace('.', '-')}`;
      derived.set(name, { name, value: +real.toFixed(3), formula: '' });
      return [+real.toFixed(3), name];
    };
    const found = (family.length ? find(nearby, false) ?? find([...family, ...nearby.filter((id) => byId.get(id)!.layer === 'semantic')], true) : find(nearby, true))!;
    cache.set(key, found);
    return found;
  };
  const color = (four: Four, name: string, what: string): string | undefined => {
    const value = four.f.s[name];
    if (clear(value)) return undefined;
    const id = fine.color[String(value)];
    if (!id) {
      // Token'ı doğrudan değeriyle gösteren örnek (renk sayfasındaki kutular): iki temada da aynı rengi veren değişken, önce ham katmandan.
      const both = [four.p, four.d].map((raw) => rgbOf(raw?.s[name]));
      const same = (key: string) => ['Açık', 'Koyu'].every((mode, i) => !both[i] || colorOf(key, mode) === both[i]);
      const named = both[0] && (rawNames.find(same) ?? colorNames.find((key) => !byVariable.get(key)!.hidden && same(key)));
      if (!named) problem(`${what} ${value} bağsız`);
      return named || undefined;
    }
    // Bileşenin token'ı bir zeminin üstünde başka bir anlamsal renge bağlanabilir (mor zeminde beyaz düğme): adın verdiği renk ekrandakiyle iki temada da aynı olmalı.
    const seen = [four.p, four.d].map((raw) => rgbOf(raw?.s[name]));
    const page = ['Açık', 'Koyu'];
    const modes = at.mode ? [at.mode === 'dark' ? 'Koyu' : 'Açık', at.mode === 'dark' ? 'Koyu' : 'Açık'] : page;
    // Işıklı kartın odak halkası sayfanın rengindedir.
    if (name === 'outline-color' && page.every((mode, i) => !seen[i] || colorOf(slashed(id), mode) === seen[i])) return slashed(id);
    const right = (key: string) => modes.every((mode, i) => !seen[i] || colorOf(key, mode) === seen[i]);
    if (right(slashed(id))) return slashed(id);
    const kind = name === 'color' ? /^(text|icon)\// : name.startsWith('bg') ? /^(fill|surface)\// : /^(border|text|fill)\//;
    const other = [...colorNames.filter((key) => key.startsWith(`${component}/`)), ...colorNames.filter((key) => kind.test(key)), ...colorNames.filter((key) => !byVariable.get(key)!.hidden)].find(right);
    if (!other) problem(`${what} ${slashed(id)} ekrandakinden başka: ${seen.join(' ')}`);
    return other ?? slashed(id);
  };
  /** Yazının stili: boyu aynı token'dan gelenler içinde kalınlığı ve satır aralığı da tutan. */
  const styleOf = ({ p, f, o }: Four): string | undefined => {
    const same = idsOf('font').filter((x) => near(fine.font[x]!, Number(f.s['font-size'])) && near(other.font[x]!, Number(o.s['font-size'])));
    const named = [...new Set(same.map((id) => {
      const semantic = id.startsWith('type.') ? id : byId.get(id)!.chain.find((x) => x.startsWith('type.'));
      return semantic && `${slashed(semantic).slice(5)}${byId.get(semantic)!.dependsOn === 'audience' ? '/child' : ''}`;
    }).filter((x) => x !== undefined))];
    const [weight, line] = [Number(p.s['font-weight']), Number(p.s['line-height'])];
    const score = (name: string) => {
      const type = textTypes.get(name);
      return type ? (type.weight === weight ? 0 : 2) + (Math.abs(type.line - line) < 0.6 ? 0 : 1) : 9;
    };
    const pool = named.length ? [...named, ...[...textTypes.keys()].filter((x) => textTypes.get(x)!.size === textTypes.get(named[0]!)?.size)] : [];
    const best = pool.sort((a, b) => score(a) - score(b))[0];
    return best !== undefined && score(best) === 0 ? best : undefined;
  };

  interface Tuck { node: Node; key: string; i: 1 | 3; bare: Bound }
  const tucks: Tuck[] = [];
  type Four = { p: Raw; w: Raw; f: Raw; o: Raw; c: Raw; d?: Raw | undefined };
  const kidsOf = ({ p, w, f, o, c, d }: Four): Four[] =>
    p.kids.map((kid, i) => {
      // Kap büyüyünce çizimin oranı kutusuna uyabilir: iki okumada da aynı biçim kullanılır.
      const like = (raw: Raw | undefined): Raw | undefined => {
        if (!raw || raw.name === kid.name) return raw;
        if (kid.name === 'frame' && raw.t === 'art') return { ...raw, t: 'box', name: 'frame', kids: [{ ...raw, name: kid.kids[0]!.name }] };
        return raw.name === 'frame' && kid.t === 'art' ? { ...raw.kids[0]!, name: kid.name, box: raw.box, s: raw.s } : raw;
      };
      const four: Four & { c: Raw } = { p: kid, w: like(w.kids[i])!, f: like(f.kids[i])!, o: like(o.kids[i])!, c: like(c.kids[i])! };
      // Kaba turda ölçüler çok büyür, dar yerleşime geçen parça kaybolabilir: o tur yalnızca kenar ve odak halkasını ayırır.
      if (four.c?.t !== kid.t || four.c.name !== kid.name) four.c = four.f;
      if (Object.values(four).some((x) => x?.t !== kid.t || x.name !== kid.name)) throw new Error(`${at.combo}: ${at.path}/${kid.name} izli turda başka çizildi`);
      const night = d?.kids[i];
      if (night?.t === kid.t && night.name === kid.name) four.d = night;
      return four;
    });
  const line = (four: Four, side: string): { width: Bound; tagged: number; other: number } => {
    const width = Number(four.p.s[`border-${side}`]);
    if (!width) return { width: [0], tagged: 0, other: 0 };
    const seen = Number(four.c.s[`border-${side}`]);
    const ids = sizes.filter((x) => near(coarse.size[x]!, seen));
    // Kaba turda başka bileşenin token'ı rastlantıyla aynı sayıyı verebilir: önce kendi token'ları, sonra ikisinin toplamı.
    const close = ids.find((x) => nearby.includes(x)) ?? ids.find((x) => familyOf(at.path).includes(x));
    if (!close && width > 4) for (const a of nearby) for (const b of nearby) if (a.startsWith(`${component}.`) && b.startsWith('line-width.') && near(coarse.size[a]! + coarse.size[b]!, seen) && Math.abs(fine.real[a]! + fine.real[b]! - width) < 0.01) return { width: derive(width, [[1, a], [1, b]]), tagged: fine.size[a]! + fine.size[b]!, other: other.size[a]! + other.size[b]! };
    const id = close ?? ids[0];
    const same = sizes.find((x) => x.startsWith('line-width.') && fine.real[x] === width);
    if (!id && same) return { width: [width, slashed(same)], tagged: width, other: width };
    if (!id) problem(`kenar ${width} bağsız`);
    return id ? { width: [width, slashed(id)], tagged: fine.size[id]!, other: other.size[id]! } : { width: loner('cizgi', width), tagged: width, other: width };
  };
  const num = (four: Four, name: string, what = name): Bound | undefined => {
    const value = four.p.s[name];
    if (typeof value !== 'number' || typeof four.f.s[name] !== 'number') return undefined;
    return size(value, four.f.s[name], Number(four.o.s[name]), what);
  };
  /** Kaynakta token'sız yazılmış ölçü: aynı sayı tek bir "ölçülen değer" değişkenini paylaşır. */
  const loner = (kind: string, value: number, stored = value): Bound => {
    const name = `olculen/${kind}-${String(stored).replace('.', '-')}`;
    derived.set(name, { name, value: stored, formula: '' });
    return [value, name];
  };
  const opacity = ({ p, f, o }: Four): Bound | undefined => {
    const value = Number(p.s.opacity);
    const id = idsOf('number').find((x) => Math.abs(fine.number[x]! - Number(f.s.opacity)) < 0.0000011 && Math.abs(other.number[x]! - Number(o.s.opacity)) < 0.0000011);
    if (id) return [value, slashed(id)];
    // 0,95'in üstü bitmek üzere olan bir geçiştir.
    if (value > 0.95) return undefined;
    if (value !== 0) problem(`opaklık ${value} bağsız`);
    return value === 0 ? [value] : loner('opaklik', +value.toFixed(3), Math.round(value * 100));
  };
  const { text = {}, icons = {} } = capture.spec;

  /** Kalan boyu doldurur; içindeki büyüyen parça da doldurur. */
  const stretch = (node: Node) => {
    if (!node.h?.[1]) node.sv = 'FILL';
    for (const kid of node.k ?? []) if (kid.t === 'F' && !kid.abs && node.lay === 'V' && grown.has(kid)) stretch(kid);
  };
  const grown = new Set<Node>();
  const lifted = new Map<Raw, [Bound, number]>();
  const source = new WeakMap<Node, Four>();
  const visible = (node: Node) => node.fill ?? node.stroke;
  /** Eksi boşlukla dışarı taşan kutu kendi iç payından kısalır; boyası taşan yerinde ayrı katman olarak kalır. */
  const trim = (node: Node, side: 0 | 1 | 2 | 3, amount: [number, number, number]): boolean => {
    const four = source.get(node);
    if (!four || node.t !== 'F') return false;
    const pads = [four.p, four.f, four.o].map((x) => Number(x.s[`padding-${sides[side]}`]) + Number(x.s[`border-${sides[side]}`] || 0)) as [number, number, number];
    const rest = pads.map((x, i) => x - amount[i]!) as [number, number, number];
    const whole = [...node.b] as Node['b'];
    const kids = (node.k ?? []).filter((kid) => !kid.abs);
    if (rest[0] < -0.6 && !(kids.length === 1 && trim(kids[0]!, side, rest.map((x) => -x) as [number, number, number]))) return false;
    node.pad ??= [[0], [0], [0], [0]];
    node.pad[side] = rest[0] > 0.6 ? size(rest[0], rest[1], rest[2], 'iç pay') : [0];
    if (visible(node)) {
      const { fill, stroke, sw, rad } = node;
      (node.k ??= []).unshift({ t: 'R', n: 'surface', b: whole, abs: ['STRETCH', 'STRETCH'], ...(fill ? { fill } : {}), ...(stroke ? { stroke, sw: sw! } : {}), ...(rad ? { rad } : {}) });
      for (const key of ['fill', 'stroke', 'sw', 'rad', 'clip'] as const) delete node[key];
    }
    const m = amount[0];
    if (side === 0) node.b = [node.b[0], node.b[1] + m, node.b[2], node.b[3] - m];
    if (side === 1) node.b = [node.b[0], node.b[1], node.b[2] - m, node.b[3]];
    if (side === 2) node.b = [node.b[0], node.b[1], node.b[2], node.b[3] - m];
    if (side === 3) node.b = [node.b[0] + m, node.b[1], node.b[2] - m, node.b[3]];
    delete node.clip;
    return true;
  };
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
      if (node.lay === 'V' && kids.every((kid) => Math.abs(kid.b[0] - start - (start + inner - kid.b[0] - kid.b[2])) < 1.5) && kids.some((kid) => kid.b[0] - start > 1 || (node.clip && kid.b[0] - start < -1))) node.cross = 'CENTER';
    }
    // Yuvanın eni ağaçta yazmaz: içerik iki yandan eşit ve az içerideyse yuvayı doldurur.
    if (node.t === 'C' && node.sh !== 'HUG') for (const kid of Object.values(node.slots ?? {}).flat()) {
      const [before, after] = [kid.b[0] - node.b[0], node.b[0] + node.b[2] - kid.b[0] - kid.b[2]];
      if (kid.sh === 'HUG' && 'FTSC'.includes(kid.t) && Math.abs(before - after) < 1 && before < 48 && kid.b[2] > node.b[2] / 2) kid.sh = 'FILL';
    }
    node.k?.forEach(settle);
    Object.values(node.slots ?? {}).flat().forEach(settle);
  };
  /** Gerilen parça: CSS kabı kadar uzatır, Figma'da bunu "Fill" söyler. Fark azalmıyorsa geri alınır. */
  const repair = (tree: Node) => {
    // Boyu içeriğinden gelen kapta çizim kendi boyunu verir.
    const upright = (node: Node) => {
      for (const kid of node.k ?? []) {
        if (!kid.abs && node.sv === 'HUG' && kid.sv === 'FILL' && (kid.t === 'A' || kid.t === 'R')) delete kid.sv;
        upright(kid);
      }
    };
    upright(tree);
    for (let round = 0; round < 6; round++) {
      let better = false;
      const walk = (node: Node) => {
        const [top = [0], right = [0], bottom = [0], left = [0]] = node.pad ?? [];
        const kids = (node.k ?? []).filter((kid) => !kid.abs);
        for (const kid of kids) {
          if (kid.sh === 'HUG' && 'FTSC'.includes(kid.t) && node.lay === 'V' && Math.abs(kid.b[2] - (node.b[2] - left[0] - right[0])) < 1 && natural(kid) < kid.b[2] - 1) better = attempt(tree, kid, 'sh') || better;
          if (kid.sh === 'HUG' && 'FTSC'.includes(kid.t) && node.lay === 'H' && !node.wrap && natural(kid) < kid.b[2] - 1) better = attempt(tree, kid, 'sh') || better;
          if (kid.sh === 'FILL' && node.sh === 'HUG' && 'FTSC'.includes(kid.t)) better = attempt(tree, kid, 'sh', 'HUG') || better;
          if (kid.sv === 'HUG' && kid.t === 'F' && (node.lay === 'H' || kids.length === 1 || Number(source.get(kid)?.p.s.grow) > 0)) {
            const room = node.lay === 'H' || kids.length === 1 ? node.b[3] - top[0] - bottom[0] : kid.b[3];
            if (Math.abs(kid.b[3] - room) < 1) better = attempt(tree, kid, 'sv') || better;
          }
        }
        node.k?.forEach(walk);
      };
      walk(tree);
      if (!better) return;
    }
  };
  /** İçeriğinden küçük ya da büyük kalan kutu ölçülen boyuna sabitlenir. */
  /** Ölçülen değer; üç turda da ölçülmüşse token aranabilsin diye üçü de verilir. */
  const measured = (node: Node, i: 2 | 3): Bound => {
    const four = source.get(node);
    const [f, o] = four && Math.abs(four.p.box[i] - node.b[i]) < 0.6 ? [four.f.box[i], four.o.box[i]] : [node.b[i], node.b[i]];
    return size(node.b[i], f, o, i === 2 ? 'en' : 'boy');
  };
  const pinned = (tree: Node) => {
    for (let round = 0; round < 30; round++) {
      const all = layout(tree);
      // En içteki fark önce: kabı çoğu zaman onunla düzelir.
      const deep = all.filter((x) => x.node.t === 'F' && x.node.op?.[0] !== 0 && !all.some((y) => y !== x && x.node.k?.includes(y.node)));
      const next = deep.find((x) => (Math.abs(x.dw) > 1 && x.node.sh === 'HUG') || (Math.abs(x.dh) > 1 && x.node.sv === 'HUG'));
      if (!next) return;
      const { node, dw, dh, path } = next;
      at = { ...at, path: `/${path}` };
      if (Math.abs(dw) > 1 && node.sh === 'HUG') {
        // Sonda kalan küçük boşluk iç paydır (yana kaydırılmış yazı gibi): kutu yazısıyla uzamayı sürdürür.
        const slack = node.b[2] - natural(node);
        const starts = node.lay === 'H' ? (node.main ?? 'MIN') === 'MIN' : (node.cross ?? 'MIN') === 'MIN';
        if (node === tree && slack > 1 && slack <= 24 && starts && !node.wrap && node.k?.some((kid) => !kid.abs && kid.t !== 'I' && kid.t !== 'A')) {
          const rest = (node.pad?.[1]?.[0] ?? 0) + slack;
          (node.pad ??= [[0], [0], [0], [0]])[1] = size(rest, rest, rest, 'iç pay');
          continue;
        }
        Object.assign(node, { sh: 'FIXED', w: measured(node, 2) });
      }
      if (Math.abs(dh) > 1 && node.sv === 'HUG') Object.assign(node, { sv: 'FIXED', h: measured(node, 3) });
    }
  };
  /** Ağaçtaki bütün farklar: ölçüler ve yerler. */
  const gapsOf = (tree: Node) => {
    const spots: Off[] = [];
    return [...layout(tree, spots), ...spots];
  };
  const total = (tree: Node) => gapsOf(tree).reduce((sum, x) => sum + Math.abs(x.dw) + Math.abs(x.dh) + Math.abs(x.dx ?? 0) + Math.abs(x.dy ?? 0), 0);
  /** Yeri kayan parçanın kabında hizalar denenir; farkı en çok azaltan kalır. */
  const aligned = (tree: Node) => {
    const seen = new Set<Node>();
    for (let round = 0; round < 40; round++) {
      const parent = gapsOf(tree).find((x) => x.parent && !seen.has(x.parent))?.parent;
      if (!parent) return;
      seen.add(parent);
      const { main, cross } = parent;
      let best = { cost: total(tree) - 0.5, main, cross };
      for (const m of ['MIN', 'CENTER', 'MAX', 'SPACE_BETWEEN'] as const)
        for (const c of ['MIN', 'CENTER', 'MAX'] as const) {
          Object.assign(parent, { main: m, cross: c });
          const now = total(tree);
          if (now < best.cost) best = { cost: now, main: m, cross: c };
        }
      Object.assign(parent, { main: best.main, cross: best.cross });
      for (const key of ['main', 'cross'] as const) if (!parent[key]) delete parent[key];
    }
  };
  /** Auto layout'un anlatamadığı dizilim (üst üste binen, kavis çizen): parçalar ölçülen yerinde durur. */
  /** Kenardan içeride duran parça: iç payı olan bir kutuya girer, akış bozulmaz. */
  const inset = (tree: Node, parent: Node): boolean => {
    const row = parent.lay === 'H';
    const i = row ? 1 : 0;
    const [top, , , left] = parent.pad ?? [[0], [0], [0], [0]];
    const edge = parent.b[i]! + (row ? top![0] : left![0]);
    const before = { k: parent.k!, cross: parent.cross };
    const cost = total(tree);
    parent.k = parent.k!.map((kid): Node => {
      const away = kid.b[i]! - (kid.dy && row ? kid.dy[0] : 0) - edge;
      if (kid.abs || away < 0.6) return kid;
      // Kabın ortasında ya da sağında duran parça: kap daralınca da orada kalır.
      const right = parent.pad?.[1]?.[0] ?? 0;
      const rest = parent.b[2] - right - (kid.b[0] - parent.b[0]) - kid.b[2];
      if (!row && parent.sh !== 'HUG' && kid.sh !== 'FILL' && (Math.abs(rest) < 1 || Math.abs(rest - away) < 1.2))
        return { t: 'F', n: 'yer', b: [edge, kid.b[1], parent.b[2] - left![0] - right, kid.b[3]], lay: 'V', sh: 'FILL', sv: 'HUG', cross: Math.abs(rest) < 1 ? 'MAX' : 'CENTER', k: [kid] };
      const [mine, own] = [source.get(kid), source.get(parent)];
      const turns = (['p', 'f', 'o'] as const).map((x) => (mine && own ? mine[x].box[i]! - own[x].box[i]! - (away - (mine.p.box[i]! - own.p.box[i]!) < 0 ? edge - parent.b[i]! : 0) : away));
      const step = Math.abs(turns[0]! - away) < 0.6 ? size(away, turns[1]!, turns[2]!, 'içeri') : size(away, away, away, 'içeri');
      const b: Node['b'] = row ? [kid.b[0], edge, kid.b[2], kid.b[3] + away] : [edge, kid.b[1], kid.b[2] + away, kid.b[3]];
      return { t: 'F', n: 'yer', b, lay: 'V', sh: kid.sh === 'FILL' ? 'FILL' : 'HUG', sv: 'HUG', pad: row ? [step, [0], [0], [0]] : [[0], [0], [0], step], k: [kid] };
    });
    parent.cross = 'MIN';
    if (total(tree) < cost - 0.5 && !gapsOf(tree).some((x) => x.parent === parent)) return true;
    Object.assign(parent, before);
    if (!parent.cross) delete parent.cross;
    return false;
  };
  const loosen = (tree: Node) => {
    // Çözülemeyen fark atlanır, arkasındakiler yine çözülür.
    const stuck = new Set<Node>();
    for (let round = 0; round < 80; round++) {
      const first = gapsOf(tree).find(({ node }) => !stuck.has(node));
      if (!first) return;
      if (first.parent && inset(tree, first.parent)) continue;
      if (first.parent) {
        const kids = first.parent.k!.filter((kid) => !kid.abs);
        at = { ...at, path: `/${first.path}` };
        const [left, , wide] = first.parent.b;
        for (const kid of kids) {
          // Kabının enini dolduran parça kabıyla birlikte daralır.
          const spans = 'SCFT'.includes(kid.t) && !(kid.t === 'F' && kid.sh === 'FIXED') && wide > 60 && kid.b[0] <= left + 1 && kid.b[0] + kid.b[2] >= left + wide - 1;
          kid.abs = [spans ? 'STRETCH' : 'MIN', 'MIN'];
          if (kid.sh === 'FILL' || kid.sv === 'FILL') hold(kid);
        }
        hold(first.parent);
        problem(`serbest yerleşim: ${first.path.split('/').slice(0, -1).join('/')}`);
      } else if (!hold(first.node)) stuck.add(first.node);
    }
  };
  const hold = (node: Node): boolean => {
    if (node.t === 'T') {
      if (node.sh === 'FIXED') return false;
      node.sh = 'FIXED';
      return true;
    }
    if (node.t === 'S' || node.t === 'C') {
      if (node.sh === 'FIXED') return false;
      node.sh = 'FIXED';
      return true;
    }
    const done = node.sh === 'FIXED' && node.sv === 'FIXED' && Math.abs((node.w?.[0] ?? node.b[2]) - node.b[2]) < 0.6 && Math.abs((node.h?.[0] ?? node.b[3]) - node.b[3]) < 0.6;
    if (done) return false;
    for (const key of ['minW', 'maxW', 'minH', 'maxH'] as const) {
      const limit = node[key]?.[0];
      const real = key.endsWith('W') ? node.b[2] : node.b[3];
      if (limit !== undefined && (key.startsWith('min') ? limit > real + 0.6 : limit < real - 0.6)) delete node[key];
    }
    Object.assign(node, { sh: 'FIXED', sv: 'FIXED', w: Math.abs((node.w?.[0] ?? -1) - node.b[2]) < 0.6 ? node.w : measured(node, 2), h: Math.abs((node.h?.[0] ?? -1) - node.b[3]) < 0.6 ? node.h : measured(node, 3) });
    return true;
  };
  const cost = (tree: Node) => layout(tree).reduce((sum, { dw, dh }) => sum + Math.abs(dw) + Math.abs(dh), 0);
  const attempt = (tree: Node, kid: Node, key: 'sh' | 'sv', value: 'FILL' | 'HUG' = 'FILL'): boolean => {
    const old = kid[key]!;
    const before = cost(tree);
    if (before < 1) return false;
    kid[key] = value;
    if (cost(tree) < before - 0.5) return true;
    kid[key] = old;
    return false;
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
    if (node.only) one.only = node.only;
    // Yeni düğüm okunduğu parçayı unutmaz: katman sırası oradan gelir.
    const read = source.get(kid) ?? source.get(node);
    if (read) source.set(one, read);
    if (grown.has(node) || grown.has(kid)) grown.add(one);
    return one;
  };
  const artName = (of: string) => artNames.get(of) ?? of;
  /** Basınca inen parça birkaç piksel iner. Daha uzun kayma yerleşimdir (yazısı gizli kartta ortaya inen resim). */
  const sunk = (raw: Raw) => {
    const y = capture.combos[at.combo]!.state === 'pressed' ? Number(/^matrix\(1, 0, 0, 1, 0, (-?[\d.]+)\)$/.exec(String(raw.s.transform))?.[1] ?? 0) : 0;
    return Math.abs(y) <= 6 ? y : 0;
  };
  function copied(four: Four, parent?: { four: Four; lay: 'H' | 'V' }): Node | undefined {
    const { p, w } = four;
    const inside = kidsOf(four)[0];
    if (!inside) return undefined;
    const words = (raw: Raw): string[] => [...(raw.text ? [raw.text] : []), ...raw.kids.flatMap(words)];
    const icon = (raw: Raw): string[] => [...(raw.t === 'icon' ? [raw.of!] : []), ...raw.kids.flatMap(icon)];
    const own = wordy.has(p.of!) && (words(p).some((word) => Object.values(text).includes(word)) || icon(p).some((name) => Object.values(icons).some((each) => each.name === name)));
    const known = own ? undefined : target(p.of!);
    if (!known) return build(inside, parent);
    const match = matchCopy(p, known, artName, at.mode);
    if (!('copy' in match)) {
      misses.push({ of: p.of!, ...match });
      return build(inside, parent);
    }
    const { copy } = match;
    // Kopyanın içindeki çizim kabının boyuna göre küçülemez: başka boyda duran şık kendi katmanlarıyla çizilir.
    const artsIn = (raw: Raw): Raw['box'][] => [...(raw.t === 'art' ? [raw.box] : []), ...raw.kids.flatMap(artsIn)];
    const [mine, base, wider] = [p, known.plain[copy.index]!, known.wider[copy.index]!].map(artsIn) as [Raw['box'][], Raw['box'][], Raw['box'][]];
    const [now, then] = [p.box[2], known.plain[copy.index]!.box[2]];
    const fits = mine.length !== base.length || mine.every((art, i) => {
      const [own, big] = [base[i]!, wider[i] ?? base[i]!];
      const grown = own[2] + (big[2] - own[2] > 16 ? now - then : 0);
      return [[grown, (own[3] * grown) / own[2]], [(own[2] * now) / then, (own[3] * now) / then], [own[2], own[3]]].some(([w, h]) => Math.abs(art[2] - w!) < 3 && Math.abs(art[3] - h!) < 3);
    });
    if (!fits) {
      misses.push({ of: p.of!, why: 'çizimi başka boyda' });
      return build(inside, parent);
    }
    const box = build(inside, parent);
    if (!box) return undefined;
    // Kabını dolduran ama içi başa yaslı duran çıplak kutu (sahnedeki dinle butonu) esnemez: Figma'da içi ortaya kayardı.
    const left = p.kids[0]!.s['justify-items'] === 'start' && known.plain[copy.index]!.s['justify-items'] !== 'start' && p.box[2] - known.plain[copy.index]!.box[2] > 1;
    const grows = !left && w.box[2] - p.box[2] > 16;
    const wide = known.wider[copy.index]!.box[2] - known.plain[copy.index]!.box[2] > 16;
    // Basılınca inen kopya akıştaki yerinde durur: inişi kendi basılı varyantının içindedir.
    const node: Node = { t: 'C', n: p.name, b: box.dy ? [box.b[0], +(box.b[1] - box.dy[0]).toFixed(3), box.b[2], box.b[3]] : box.b, of: p.of!, variant: copy.variant, texts: copy.texts, icons: copy.icons, sh: grows ? 'FILL' : wide ? 'FIXED' : 'HUG', sv: 'HUG', ...(box.abs ? { abs: box.abs } : {}), ...(box.op ? { op: box.op } : {}) };
    if (Object.keys(copy.arts).length) node.arts = copy.arts;
    if (p.zoom) node.zoom = p.zoom;
    // Katman sırası ve kenar boşluğu kopya olunca da okunduğu yerden gelir.
    source.set(node, source.get(box) ?? four);
    // Zemininin rengini alan örnek (renkli düğmedeki ses dalgası): kümesinden ayrılan renk örneğin üstüne yazılır.
    const drawn = (at.mode === 'dark' ? known.dark : known.plain)[copy.index]!;
    const unlike = lookOf(p.kids[0]!, drawn);
    // Renk ve köşe örneğin üstüne yazılır, kalan fark bildirilir.
    const rest = unlike.filter((x) => !/^\S+ \S+ (bg|color|border-color-top|radius-\S+|tek-satır-align) /.test(x));
    if (rest.length) looks.push({ of: p.of!, variant: copy.variant, unlike: rest });
    const bared = new Set(unlike.filter((x) => /^box \S+ bg (rgba\(\d+, \d+, \d+, 0\)|transparent|undefined) /.test(x)).map((x) => x.split(' ')[1]!));
    const apart = new Set(unlike.filter((x) => /^\S+ \S+ (bg|color|border-color-top|radius-\S+) /.test(x)).map((x) => x.split(' ')[1]!));
    // Birleşik düğmelerin içteki köşeleri düzleşir.
    const tinted = new Set(lookOf(p.kids[0]!, drawn).filter((x) => /^\S+ \S+ (bg|color|border-color-top) /.test(x)).map((x) => x.split(' ')[1]!));
    const round = new Set(lookOf(p.kids[0]!, drawn).filter((x) => / radius-/.test(x)).map((x) => x.split(' ')[1]!));
    if (apart.size) {
      const count = new Map<string, number>();
      const over: NonNullable<Node['over']> = [];
      const paint = (each: Node, up: string): void => {
        const i = count.get(each.n) ?? 0;
        if (each !== box) count.set(each.n, i + 1);
        const type = each.t === 'T' || each.t === 'I' ? each.t : undefined;
        const turn = type && (count.get(`@${type}`) ?? 0);
        if (type) count.set(`@${type}`, turn! + 1);
        if ((apart.has(each.n) || (each.n === 'surface' && apart.has(up))) && (each.fill || each.stroke || each.rad || bared.has(each.n))) over.push({ n: each === box ? '' : each.n, i, ...(type ? { kind: [type, turn!] as ['T' | 'I', number] } : {}), ...(round.has(each.n) || (each.n === 'surface' && round.has(up)) ? { rad: each.rad ?? [[0], [0], [0], [0]] } : {}), ...(each.fill && (tinted.has(each.n) || tinted.has(up)) ? { fill: each.fill } : !each.fill && each.t === 'F' && bared.has(each.n) ? { fill: '' } : {}), ...(each.stroke && (tinted.has(each.n) || tinted.has(up)) ? { stroke: each.stroke } : {}) });
        each.k?.forEach((kid) => paint(kid, each.n));
      };
      paint(box, '');
      for (const one of over) if (one.kind) one.of = count.get(one.n)!;
      if (over.length) node.over = over;
    }
    const slots = Object.entries(copy.slots).map(([key, paths]) => [key, paths.flatMap((path) => {
      let at = inside;
      for (const i of path) at = kidsOf(at)[i]!;
      return build(at, { four: inside, lay: 'V' }) ?? [];
    })] as const);
    // Örneğin yuvasındaki yazı dıştaki bileşenin özelliğine bağlanamaz: o zaman örnek değil, kendi katmanları kurulur.
    const bound = (each: Node): boolean => !!(each.prop || each.only || each.t === 'S') || !!each.k?.some(bound);
    if (slots.some(([, kids]) => kids.some(bound))) return box;
    if (slots.length) node.slots = Object.fromEntries(slots);
    if (grown.has(box)) grown.add(node);
    return node;
  }
  function build(four: Four, parent?: { four: Four; lay: 'H' | 'V' }): Node | undefined {
    const { p, w } = four;
    if (p.t === 'copy') {
      const copy = copied(four, parent);
      if (copy && p.only) copy.only = p.only;
      return copy;
    }
    // Yalnızca ekran okuyucuya yazılan 1 piksellik kutu.
    if (p.box[2] <= 1.01 && p.box[3] <= 1.01 && p.t !== 'slot') return undefined;
    const { path: before, line: lineBefore, mode: modeBefore } = at;
    at.path += `/${p.name}`;
    if (p.theme) at.mode = p.theme as 'light' | 'dark';
    const lines = [p, four.f, four.o].map((x) => Number(x.s['line-height'])) as [number, number, number];
    if (lines.every((x) => x > 0)) at.line = lines;
    try {
      const abs = p.s.position === 'absolute' || p.s.position === 'fixed';
      const op = opacity(four);
      if (op?.[0] === 0 && abs && p.name !== 'before' && p.name !== 'state') return undefined;
      const kind = { box: 'F', text: 'T', icon: 'I', art: 'A', slot: 'S', copy: 'C' }[p.t] as Node['t'];
      const node: Node = { t: kind, n: p.name, b: p.box.map((x) => +x.toFixed(3)) as Node['b'] };
      source.set(node, four);
      const grows = w.box[2] - p.box[2] > 16;
      if (op) node.op = op;
      // Yazı varken halkayı başka bir parça çizer: Figma'da hep o çizer, boyu seçmeli yazıyla değişmez.
      const halo = /^(before|after)$/.test(p.name);
      if (p.only && !halo) node.only = p.only;
      if (Number(p.s.grow) > 0) grown.add(node);
      if (abs && parent) {
        const [px, py, pw, ph] = parent.four.p.box;
        const [x, y, width, height] = p.box;
        const pin = (start: number, end: number, whole: number, moves: boolean) => (Math.abs(start - end) < 1 && start < 1 + whole * 0.02 ? 'STRETCH' : Math.abs(start - end) < 1 ? 'CENTER' : moves || end < start ? 'MAX' : 'MIN');
        const right = px + pw - x - width;
        const bottom = py + ph - y - height;
        // Sözde öğe kabıyla uzar; kabın yarısından dar olup bir kenara yaslanan ise (yol çizgisi) yerinde kalır.
        const reach = (start: number, end: number, whole: number, own: number) => (Math.abs(start - end) < 1 || own > whole / 2 ? 'STRETCH' : end < start ? 'MAX' : 'MIN');
        if (/^(before|after)$/.test(p.name)) node.abs = [reach(x - px, right, pw, width), reach(y - py, bottom, ph, height)];
        else if (p.name === 'state') node.abs = ['STRETCH', 'STRETCH'];
        else node.abs = [grows ? 'STRETCH' : pin(x - px, right, pw, w.box[0] - p.box[0] - (parent.four.w.box[0] - px) > 16), pin(y - py, bottom, ph, false)];
      }
      if (p.t === 'text') {
        node.text = p.text!;
        if (p.ink !== undefined) node.ink = p.ink;
        if (p.codes?.length) node.codes = p.codes;
        // Kod bloğu Figma'da `helper` stilindedir: tasarımcının bilgisayarında aynı eşit aralıklı yazı yoktur.
        const style = p.name === 'kod' ? 'helper' : styleOf(four);
        if (style) node.style = style;
        else {
          // Stili olmayan boy (küçültülmüş önizleme, takvimin kâğıt başlığı): ölçülen boy değişkenden gelir.
          node.font = [Number(p.s['font-weight']), size(Number(p.s['font-size']), Number(four.f.s['font-size']), Number(four.o.s['font-size']), 'yazı'), size(Number(p.s['line-height']), Number(four.f.s['line-height']), Number(four.o.s['line-height']), 'satır'), String(p.s['font-family'] ?? '')];
          problem(`stilsiz yazı ${p.s['font-size']}/${p.s['font-weight']}`);
        }
        const fill = color(four, 'color', 'yazı rengi');
        if (fill) node.fill = fill;
        if (p.s.align === 'center') node.align = 'CENTER';
        if (p.s.align === 'end' || p.s.align === 'right') node.align = 'RIGHT';
        if (/^\d+$/.test(String(p.s['max-lines']))) node.lines = Number(p.s['max-lines']);
        if (String(p.s.deco).includes('underline')) node.deco = [Number(p.s['deco-line']) || 0, Number(p.s['deco-away']) || 0];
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
        const fill = color(four, 'color', 'ikon rengi');
        if (fill) node.fill = fill;
        node.w = width ?? [p.box[2]];
        node.h = height ?? [p.box[3]];
        if (p.turn) node.turn = p.turn;
        const prop = Object.entries(icons).find(([, icon]) => icon.name === p.of)?.[0];
        if (prop) node.prop = prop;
        return node;
      }
      if (p.t === 'art') {
        node.of = p.of || p.name;
        if (p.of?.startsWith('foto:')) {
          const prop = Object.entries(capture.spec.arts ?? {}).find(([, art]) => art.name === p.of)?.[0];
          if (prop) node.prop = prop;
        }
        if (p.of?.startsWith('d:')) {
          // Dosyası olmayan şekil (balonun ucu, karekod) ekrandan alınır: `sekil/<kimlik>`.
          const known = artNames.get(p.of);
          node.of = known ?? `sekil/${p.of.slice(2)}`;
          const prop = Object.entries(capture.spec.arts ?? {}).find(([, art]) => art.name === known)?.[0];
          if (prop) node.prop = prop;
        }
        if (p.turn) node.turn = +p.turn.toFixed(3);
        const paint = fine.color[String(four.f.s.paint)];
        if (paint && fine.color[String(four.f.s.paint)] === other.color[String(four.o.s.paint)]) node.fill = slashed(paint);
        // Ekranda tek renge dönen çok parçalı çizim (renkli yüzeydeki logo) yüzeyin rengini taşır, bağlanmaz.
        else if (four.f.s.dyes && p.s.dyes) {
          const of = (map: Record<string, string>, list: unknown) => String(list).split('|').map((one) => map[one]);
          const [mine, theirs] = [of(fine.color, four.f.s.dyes), of(other.color, four.o.s.dyes)];
          if (mine.every((one, i) => one && one === theirs[i])) node.dyes = mine.map((one) => slashed(one!));
        }
        // Parçalarının rengi token'a varmayan pati izi yazının rengindedir (dolu butondaki bekleme işareti).
        if (!node.fill && !node.dyes && (p.of?.endsWith('/inherit') || p.of === 'emblem-flat')) {
          const fill = color(four, 'color', 'çizim rengi');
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
      const fill = color(four, 'bg', 'zemin');
      if (fill) node.fill = fill;
      if (edges.some((e) => e.width[0] > 0)) {
        const i = edges.findIndex((e) => e.width[0] > 0);
        const stroke = color(four, `border-color-${sides[i]}`, 'kenar rengi');
        if (stroke) {
          node.stroke = stroke;
          node.sw = edges.map((e) => e.width);
        }
      }
      // Yarım boy köşe haptır: Figma'da `radius/full` aynı görünür.
      const pill = (r: number) => r > 0 && Math.abs(r - Math.min(p.box[2], p.box[3]) / 2) < 0.1 && !sizes.some((id) => near(fine.size[id]!, Number(four.f.s['radius-top-left'])));
      const round = (baseOf(`${component}/radius`) ?? 0) >= 999 ? `${component}/radius` : 'radius/full';
      const rad = corners.map((corner) => (four.p.s[`radius-${corner}`] === '50%' ? [9999, 'radius/full'] : pill(Number(four.p.s[`radius-${corner}`])) ? [9999, round] : (num(four, `radius-${corner}`, 'köşe') ?? [0]))) as Bound[];
      if (rad.some(([r]) => r > 0)) node.rad = rad;
      // Kapalı panel: boyu sıfırdır, içi görünmez.
      if (/hidden|clip/.test(String(p.s.overflow)) || (p.name === 'panel' && p.box[3] < 0.5)) node.clip = 1;
      if ((p.name === 'before' || p.name === 'after') && (p.s.outline ?? 'none') === 'none') {
        node.t = 'R';
        return node;
      }
      const pad = sides.map((side, i) => {
        const [a, b, c] = [four.p, four.f, four.o].map((x) => Number(x.s[`padding-${side}`]) || 0);
        // Figma kenarı iç paya katmaz: kenarı geri eklenince token'ın kendisi kalır.
        return size(a! + edges[i]!.width[0], b! + edges[i]!.tagged, c! + edges[i]!.other, `iç pay ${side}`);
      }) as [Bound, Bound, Bound, Bound];
      for (const { key, side, pad: [a, b, c] } of p.bare ?? []) {
        const i = side === 'left' ? 3 : 1;
        tucks.push({ node, key, i, bare: size(a + edges[i]!.width[0], b + edges[i]!.tagged, c + edges[i]!.other, `yalın iç pay ${side}`) });
      }
      const up = lifted.get(p);
      if (up) {
        pad[0] = up[0];
        node.b = [node.b[0], node.b[1] + up[1], node.b[2], node.b[3] - up[1]];
        delete node.clip;
      }
      if (pad.some(([x]) => x > 0)) node.pad = pad;
      const kids = kidsOf(four);
      // Basılınca inen parça komşusuna binmiş sayılmaz: sıra ve dizilim inmeden önceki yerden okunur.
      const top = ({ p: k }: Four) => k.box[1] - sunk(k);
      const over = (a: Four, b: Four) => a.p.box[0] < b.p.box[0] + b.p.box[2] - 1 && b.p.box[0] < a.p.box[0] + a.p.box[2] - 1 && top(a) < top(b) + b.p.box[3] - 1 && top(b) < top(a) + a.p.box[3] - 1;
      // Aynı gözde üst üste duran seçeneklerden görünmeyeni çizilmez.
      // Görünmeyen ama kutuya enini veren içerik kalır, üstündeki parça akıştan çıkar.
      const spacer = kids.find((kid) => kid.p.s.opacity === 0 && !['before', 'state'].includes(kid.p.name) && !['absolute', 'fixed'].includes(String(kid.p.s.position)) && kids.some((x) => x !== kid && over(x, kid) && x.p.s.opacity !== 0 && x.p.box[2] < kid.p.box[2] - 1));
      const covers = (kid: Four) => !!spacer && kid !== spacer && over(kid, spacer) && kid.p.s.opacity !== 0;
      const ghost = (kid: Four) => kid !== spacer && kid.p.s.opacity === 0 && !['before', 'state'].includes(kid.p.name) && kids.some((x) => x !== kid && over(x, kid) && x.p.s.opacity !== 0);
      const placed = kids.filter((kid) => !ghost(kid)).filter(({ p: k }) => k.s.position !== 'absolute' && k.s.position !== 'fixed').filter((kid) => !covers(kid));
      const flex = String(p.s.display).includes('flex');
      // Izgarada ekrandaki sıra koddakinden başka olabilir.
      // Dikey dizilimde sıra yalnızca yukarıdan aşağıyadır: alttakine biraz binen parça onun yanında sayılmaz.
      const upright = flex && String(p.s.dir).startsWith('column');
      const flow = [...placed].sort((a, b) => (!upright && Math.abs(top(a) - top(b)) < 1 || (!upright && top(a) < top(b) + b.p.box[3] - 1 && top(b) < top(a) + a.p.box[3] - 1) ? a.p.box[0] - b.p.box[0] : top(a) - top(b)));
      // Yukarı taşan ilk parça: eksi boşluk kendi üst payından düşülür, taşanı kesmez.
      const [head] = flow;
      const lift = head ? Number(head.p.s['margin-top']) : 0;
      if (head && lift < 0) {
        const at = [head.p, head.f, head.o].map((x) => Number(x.s['margin-top']) + Number(x.s['padding-top']));
        if (at[0]! >= 0) lifted.set(head.p, [size(at[0]!, at[1]!, at[2]!, 'üst pay'), -lift]);
      }
      let lay: 'H' | 'V' = flex ? (String(p.s.dir).startsWith('column') ? 'V' : 'H') : 'V';
      if (!flex && flow.length > 1 && top(flow[1]!) < top(flow[0]!) + flow[0]!.p.box[3] - 1 && !over(flow[0]!, flow[1]!)) lay = 'H';
      // Her satırı tek parça olan sarma alt alta dizilimdir.
      const stacked = lay === 'H' && String(p.s.wrap).startsWith('wrap') && flow.length > 1 && flow.slice(1).every((kid, i) => top(kid) >= top(flow[i]!) + flow[i]!.p.box[3] - 1);
      if (stacked) lay = 'V';
      node.lay = lay;
      node.k = [];
      for (const kid of [...flow, ...kids.filter((x) => !flow.includes(x))]) {
        if (ghost(kid)) continue;
        const built = build(kid, { four, lay });
        if (built && covers(kid)) built.abs ??= ['CENTER', 'CENTER'];
        // Boyası ve içi olmayan kutu (dokunma alanı) Figma'ya geçmez.
        // Yazısı henüz olmayan satır (canlı bölge) yer tutmaz.
        if (built?.t === 'F' && !built.k?.length && (built.b[2] < 0.5 || built.b[3] < 0.5)) continue;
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
          // İlk parçayla aynı ende duran, kabıyla birlikte uzar.
          const whole = built.t === 'F' && Math.abs(kid.p.box[2] - first.p.box[2]) < 0.6 && kid.p.kids.length > 0 && kid.p.kids.every((one) => one.box[2] < kid.p.box[2] - 1);
          built.abs = [whole ? 'STRETCH' : 'CENTER', 'CENTER'];
          if (whole) Object.assign(built, { sh: 'FIXED', w: size(kid.p.box[2], kid.f.box[2], kid.o.box[2], 'en') });
        }
        // Yana kaydırılmış parça (dolan çubuk) akışta yer tutmaz: kaydığı yerde durur.
        const slid = /^matrix\(1, 0, 0, 1, (-?[\d.]+), 0\)$/.exec(String(kid.p.s.transform));
        if (built.t === 'F' && !built.abs && slid && Math.abs(Number(slid[1])) > 1 && kid.p.t !== 'copy' && kid.p.box[0] < p.box[0] - 1)
          Object.assign(built, { abs: ['MIN', 'MIN'], sh: 'FIXED', sv: 'FIXED', w: size(kid.p.box[2], kid.f.box[2], kid.o.box[2], 'en'), h: size(kid.p.box[3], kid.f.box[3], kid.o.box[3], 'boy') });
        // Eksi boşluk: taşan kutu kısalır.
        const bleed: number[] = [];
        if (built.t === 'F' && !built.abs && kid.p.t !== 'copy')
          sides.forEach((side, i) => {
            const out = [kid.p, kid.f, kid.o].map((x) => -Number(x.s[`margin-${side}`])) as [number, number, number];
            if (out[0] > 0.6 && !(i === 0 && lifted.has(kid.p)) && !trim(built, i as 0, out)) bleed.push(i);
          });
        if (bleed.length && !(built.n === 'grup')) {
          // İç payı olmayan taşan düğme: akışta kısa bir yer tutar, kendisi taşar.
          const at = (x: Raw, i: number) => (bleed.includes(i) ? Number(x.s[`margin-${sides[i]}`]) : 0);
          const [w, wf, wo] = [kid.p, kid.f, kid.o].map((x) => x.box[2] + at(x, 1) + at(x, 3)) as [number, number, number];
          const [h, hf, ho] = [kid.p, kid.f, kid.o].map((x) => x.box[3] + at(x, 0) + at(x, 2)) as [number, number, number];
          if (built.sh !== 'FILL' && w > 1 && h > 1) {
            node.k.push({ t: 'F', n: 'yer', b: [+(built.b[0] - at(kid.p, 3)).toFixed(3), +(built.b[1] - at(kid.p, 0) - (built.dy?.[0] ?? 0)).toFixed(3), +w.toFixed(3), +h.toFixed(3)], lay: 'H', sh: 'FIXED', w: size(w, wf, wo, 'en'), sv: 'FIXED', h: size(h, hf, ho, 'boy'), k: [{ ...built, abs: ['MIN', 'MIN'] }] });
            continue;
          }
        }
        const [above, below] = ['margin-top', 'margin-bottom'].map((name) => Number(kid.p.s[name]));
        if ((built.t === 'I' || built.t === 'A') && !built.abs && above! < -0.4 && below! < -0.4) {
          // Yazı satırından uzun ikon: satırın boyunu büyütmez, ortasında taşar.
          const [h, hf, ho] = [kid.p, kid.f, kid.o].map((x) => x.box[3] + Number(x.s['margin-top']) + Number(x.s['margin-bottom'])) as [number, number, number];
          node.k.push({ t: 'F', n: 'icon-line', b: [built.b[0], +(built.b[1] - above!).toFixed(3), built.b[2], +h.toFixed(3)], lay: 'V', main: 'CENTER', cross: 'CENTER', sh: 'HUG', sv: 'FIXED', h: size(h, hf, ho, 'satır boyu'), k: [built] });
          continue;
        }
        node.k.push(built);
      }
      // Birden çok sütunlu ızgara: Figma'da satır satır kurulur.
      const cells = node.k.filter((k) => !k.abs);
      const isFlexWrap = flex && p.s.wrap === 'wrap';
      const rows: Node[][] = [];
      for (const cell of cells) {
        const last = rows.at(-1);
        const top = last && Math.min(...last.map((x) => x.b[1]));
        const bottom = last && Math.max(...last.map((x) => x.b[1] + x.b[3]));
        if (last && cell.b[0] >= last.at(-1)!.b[0] + last.at(-1)!.b[2] - 1 && cell.b[1] < bottom! - 1 && cell.b[1] >= top! - 40) last.push(cell);
        else rows.push([cell]);
      }
      if ((!flex || (isFlexWrap && cells.some((x) => x.sh === 'FILL'))) && rows.length > 1 && rows.some((r) => r.length > 1)) {
        lay = 'V';
        node.lay = 'V';
        const between = num(four, 'column-gap', 'boşluk');
        node.k = [
          ...rows.map((r): Node => {
            const left = Math.min(...r.map((x) => x.b[0]));
            const top = Math.min(...r.map((x) => x.b[1]));
            const wide = Math.max(...r.map((x) => x.b[0] + x.b[2])) - left;
            const steps = r.slice(1).map((x, i) => x.b[0] - r[i]!.b[0] - r[i]!.b[2]);
            const gap: Bound | undefined = between && steps.every((x) => Math.abs(x - between[0]) < 0.6) ? between : steps.length && steps.every((x) => Math.abs(x - steps[0]!) < 0.6) && Math.abs(steps[0]!) > 0.6 ? size(+steps[0]!.toFixed(2), +steps[0]!.toFixed(2), +steps[0]!.toFixed(2), 'satır aralığı') : undefined;
            return { t: 'F', n: 'row', b: [left, top, wide, Math.max(...r.map((x) => x.b[1] + x.b[3])) - top], lay: 'H', sh: r.some((x) => x.sh === 'FILL') || grows ? 'FILL' : 'HUG', sv: 'HUG', ...(gap ? { gap } : {}), cross: r.every((x) => Math.abs(x.b[1] + x.b[3] / 2 - (r[0]!.b[1] + r[0]!.b[3] / 2)) < 1) && r.some((x) => Math.abs(x.b[3] - r[0]!.b[3]) > 1) ? 'CENTER' : 'MIN', k: r };
          }),
          ...node.k.filter((k) => k.abs),
        ];
      }
      const inFlow = node.k.filter((k) => !k.abs);
      const gapName = lay === 'H' && !stacked ? 'column-gap' : 'row-gap';
      const gap = flex || String(p.s.display).includes('grid') ? num(four, gapName, 'boşluk') : undefined;
      const between = (a: Node, b: Node) => (lay === 'V' ? b.b[1] - (b.dy?.[0] ?? 0) - a.b[1] + (a.dy?.[0] ?? 0) - a.b[3] : b.b[0] - a.b[0] - a.b[2]);
      const even = !gap || node.main === 'SPACE_BETWEEN' || /between|around|evenly/.test(String(p.s.main)) || p.s.wrap === 'wrap' || inFlow.slice(1).every((k, i) => Math.abs(between(inFlow[i]!, k) - gap[0]) < 0.6);
      if (gap && inFlow.length > 1 && even) node.gap = gap;
      else if (inFlow.length > 1) {
        const all = flow.flatMap((x) => (lay === 'V' ? ['margin-top', 'margin-bottom'] : ['margin-left', 'margin-right']).map((side) => ({ x, side, value: Number(x.p.s[side]) }))).filter(({ value }) => value);
        const bind = (one: number): Bound => {
          if (gap && Math.abs(gap[0] - one) < 0.6) return gap;
          const mixed = gap && all.find(({ value }) => Math.abs(gap[0] + value - one) < 0.6);
          if (mixed) {
            const sums = [four.p, four.f, four.o].map((x, i) => Number(x.s[gapName]) + Number([mixed.x.p, mixed.x.f, mixed.x.o][i]!.s[mixed.side]));
            return size(sums[0]!, sums[1]!, sums[2]!, 'aralık');
          }
          const by = rows.length > 1 && inFlow[0]!.n === 'row' ? undefined : all.find(({ value }) => Math.abs(value - one) < 0.6);
          const margin = by && num(by.x, by.side, 'boşluk');
          const bound: Bound = margin ?? (Math.abs(one) < 0.6 ? [0] : [+one.toFixed(2)]);
          return bound[1] || !bound[0] ? bound : size(one, one, one, 'aralık');
        };
        let list = inFlow;
        // Aralıkları farklı olan dizide yakın duranlar bir grup olur.
        for (;;) {
          const gaps = list.slice(1).map((k, i) => between(list[i]!, k));
          const least = Math.min(...gaps);
          if (gaps.every((g) => Math.abs(g - least) < 0.6)) {
            node.gap = bind(least);
            break;
          }
          const next: Node[][] = [[list[0]!]];
          list.slice(1).forEach((k, i) => (Math.abs(gaps[i]! - least) < 0.6 ? next.at(-1)!.push(k) : next.push([k])));
          list = next.map((group): Node => {
            if (group.length === 1) return group[0]!;
            const [x, y] = [Math.min(...group.map((k) => k.b[0])), Math.min(...group.map((k) => k.b[1]))];
            const b: Node['b'] = [x, y, Math.max(...group.map((k) => k.b[0] + k.b[2])) - x, Math.max(...group.map((k) => k.b[1] + k.b[3])) - y];
            return { t: 'F', n: 'grup', b, lay, gap: bind(least), sh: group.some((k) => k.sh === 'FILL') ? 'FILL' : 'HUG', sv: 'HUG', k: group };
          });
        }
        node.k = [...list, ...node.k.filter((k) => k.abs)];
      }
      // Çocuğun dış boşluğu Figma'da yoktur: kabın iç payına eklenir.
      const settled = node.k.filter((k) => !k.abs);
      if (settled.length) {
        const [x0, y0, bw, bh] = node.b;
        const now = (node.pad ?? [[0], [0], [0], [0]]) as [Bound, Bound, Bound, Bound];
        const rest = [Math.min(...settled.map((k) => k.b[1] - (k.dy?.[0] ?? 0))) - y0 - now[0][0], x0 + bw - now[1][0] - Math.max(...settled.map((k) => k.b[0] + k.b[2])), y0 + bh - now[2][0] - Math.max(...settled.map((k) => k.b[1] + k.b[3] - (k.dy?.[0] ?? 0))), Math.min(...settled.map((k) => k.b[0])) - x0 - now[3][0]];
        const lowest = Number(p.s['min-height']) || 0;
        const free = [!(height && height[0] > 0) && bh > lowest + 0.6, !(width && width[0] > 0) && !grows && bw > (Number(p.s['min-width']) || 0) + 0.6];
        const marginOf = (side: string, amount: number, from: Four[]): Four | undefined => {
          for (const x of from) {
            if (Math.abs(Number(x.p.s[`margin-${side}`]) - amount) < 0.6) return x;
            const deep = x.p.t === 'box' && x.p.kids.length ? marginOf(side, amount, side === 'bottom' ? kidsOf(x).slice(-1) : kidsOf(x).slice(0, 1)) : undefined;
            if (deep) return deep;
          }
          return undefined;
        };
        sides.forEach((side, i) => {
          const amount = rest[i]!;
          if (Math.abs(amount) < 0.6) return;
          const by = marginOf(side, amount, flow);
          // Kenara taşan düğme: taşma kabın iç payından düşülür.
          if (amount < 0) {
            if (!by || now[i]![0] + amount < -0.6 || now[i]![0] === 0) return;
            const all = [four.p, four.f, four.o].map((x, j) => Number(x.s[`padding-${side}`]) + [edges[i]!.width[0], edges[i]!.tagged, edges[i]!.other][j]! + Number([by.p, by.f, by.o][j]!.s[`margin-${side}`]));
            node.pad![i] = all[0]! < 0.6 ? [0] : size(all[0]!, all[1]!, all[2]!, `iç pay ${side}`);
            return;
          }
          const across = i % 2 === 1;
          // İki yanda eşit kalan yer: içerik ortalıdır, boşluk iç pay değildir.
          if (!by && Math.abs(rest[(i + 2) % 4]! - amount) < 1.5) {
            if (across) node.cross = lay === 'V' ? 'CENTER' : node.cross;
            return;
          }
          // Dış boşluğu olmayan artık yer iç pay değildir: kutu ölçülen boyunda kalır.
          if (!by) return;
          if (!free[across ? 1 : 0] && !(by && (i === 3 || settled.some((k) => k.sh === 'FILL')) && across)) return;
          const pads = [four.p, four.f, four.o].map((x, j) => now[i]![0] && edges[i]!.width[0] ? (Number(x.s[`padding-${side}`]) + [edges[i]!.width[0], edges[i]!.tagged, edges[i]!.other][j]!) : Number(x.s[`padding-${side}`]));
          const margins = by ? [by.p, by.f, by.o].map((x) => Number(x.s[`margin-${side}`])) : [amount, amount, amount];
          node.pad ??= [[0], [0], [0], [0]];
          node.pad[i] = size(pads[0]! + margins[0]!, pads[1]! + margins[1]!, pads[2]! + margins[2]!, `iç pay ${side}`);
        });
      }
      // Kalan yeri sıfırdan paylaşan parça (ikonun yanındaki yazı) satıra kaymaz, daralır. `min(100%, ölçü)` sınırının ölçüsü kalır.
      const cap = (x: Raw) => Number(/^min\(100%, ([\d.]+)px\)$/.exec(String(x.s['max-width']))?.[1]);
      const sharing = (k: Node) => k.t === 'F' && grown.has(k) && /^0(px|%)$/.test(String(source.get(k)?.p.s.basis)) && cap(source.get(k)!.p) > 0;
      if (p.s.wrap === 'wrap' && lay === 'H' && !stacked && inFlow.every((k) => k.b[1] < inFlow[0]!.b[1] + inFlow[0]!.b[3])) for (const k of inFlow) if (sharing(k)) {
        const { p, f, o } = source.get(k)!;
        k.sh = 'FILL';
        k.maxW = size(cap(p), cap(f), cap(o), 'max-width');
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
        node.cross = cross === 'center' ? 'CENTER' : /end/.test(cross) ? 'MAX' : /baseline/.test(cross) && lay === 'H' ? 'BASELINE' : 'MIN';
      } else if (String(p.s.display).includes('grid') && lay === 'V') {
        if (cross === 'center' || p.s['align-content'] === 'center') node.main = 'CENTER';
        if (p.s['justify-items'] === 'center' || main === 'center') node.cross = 'CENTER';
      } else if (String(p.s.display).includes('grid') && (cross === 'center' || p.s['align-content'] === 'center')) node.cross = 'CENTER';
      // `margin: auto`: kalan yer parçanın soluna gider ya da iki yanına bölünür. Okunan ende yer kalmamış olabilir.
      const roomy = (kid: Node) => ['left', 'right'].map((side) => source.get(kid)?.p.s[`margin-${side}`] === 'auto');
      for (const kid of inFlow) {
        const [before, after] = roomy(kid);
        if (lay === 'V' && before && after && inFlow.every((k) => k === kid || (k.sh === 'FILL' && !k.maxW))) node.cross = 'CENTER';
        if (lay === 'H' && before && !after && kid === inFlow.at(-1) && kid.t === 'F' && kid.lay === 'H' && kid.sh !== 'FILL') {
          Object.assign(kid, { sh: 'FILL', main: 'MAX' });
          // Beklenen kutu artık kalan yerin tamamıdır, içindeki sağa yaslı durur.
          const prev = inFlow.at(-2);
          const from = prev ? prev.b[0] + prev.b[2] + (node.gap?.[0] ?? 0) : kid.b[0];
          kid.b = [+from.toFixed(3), kid.b[1], +(kid.b[0] + kid.b[2] - from).toFixed(3), kid.b[3]];
          delete kid.w;
        }
      }
      // Kare kutu: boyu token'dan geliyorsa eni de ondandır (`min(100%, …)` kabı geçmez).
      const square = !width && grows && height?.[1] && Math.abs(p.box[2] - p.box[3]) < 0.6 ? height : undefined;
      // İçerik ölçüsü yazılmış kutu: iç pay ve kenar üstüne eklenir.
      const outer = (one: Bound | undefined, name: string, i: 2 | 3, [a, b]: [string, string]): Bound | undefined => {
        const extra = (x: Raw) => Number(x.s[`padding-${a}`]) + Number(x.s[`padding-${b}`]) + Number(x.s[`border-${a}`]) + Number(x.s[`border-${b}`]);
        if (!one || one[0] <= 0 || Math.abs(one[0] - p.box[i]) < 0.6 || Math.abs(one[0] + extra(p) - p.box[i]) > 0.6) return one;
        return size(p.box[i], Number(four.f.s[name]) + extra(four.f), Number(four.o.s[name]) + extra(four.o), name);
      };
      const limited = width && width[0] > p.box[2] + 1 && (!parent || grows) ? width : undefined;
      const wide = limited ? undefined : (outer(width, 'width', 2, ['left', 'right']) ?? square);
      if (limited) node.maxW = limited;
      const high = outer(height, 'height', 3, ['top', 'bottom']);
      node.sh = wide && wide[0] > 0 ? 'FIXED' : grows || limited ? 'FILL' : 'HUG';
      if (node.sh === 'FIXED') node.w = wide!;
      const whole = !parent && Math.abs(p.box[3] - (capture.heights?.[at.combo] ?? NaN)) < 1;
      node.sv = whole || (height && height[0] > 0) ? 'FIXED' : 'HUG';
      // Yazılı boyu aşan büyüyen kutu: boyu kabından gelir.
      if (height && height[0] > 0 && !(Number(p.s.grow) > 0 && parent && Math.abs(height[0] - p.box[3]) > 1)) node.h = high!;
      if (node.sv === 'FIXED')
        // Boyu belli kutuda büyüyen parça kalan yeri doldurur.
        for (const kid of inFlow) {
          const source = flow.find((x) => x.p.box[1] - 0.01 <= kid.b[1] && Math.abs(x.p.box[1] - kid.b[1]) < 0.01 && x.p.name === kid.n);
          if (kid.t === 'F' && lay === 'V' && Number(source?.p.s.grow) > 0) stretch(kid);
        }
      for (const [key, name] of [['minW', 'min-width'], ['maxW', 'max-width'], ['minH', 'min-height'], ['maxH', 'max-height']] as const) {
        // Kapla birlikte büyüyen sınır yüzdedir: Figma'da FILL zaten kabı aşmaz.
        if (typeof p.s[name] === 'number' && Math.abs(Number(w.s[name]) - Number(p.s[name])) > 1) continue;
        const value = num(four, name);
        if (value && value[0] > 0 && !(key.startsWith('min') && value[0] <= 1)) node[key] = value;
      }
      if (sunk(p)) {
        const parts = [four.p, four.f, four.o].map((x) => parseFloat(/, ([\d.e-]+)\)$/.exec(String(x.s.transform))?.[1] ?? '0'));
        node.dy = size(parts[0]!, parts[1]!, parts[2]!, 'kayma');
      }
      if (p.s.outline !== 'none' && Number(p.s['outline-width']) > 0) {
        const id = sizes.find((x) => near(coarse.size[x]!, Number(four.c.s['outline-width'])));
        // Tarayıcı çizginin uzaklığını da tam piksele yuvarlar: iri turdan okunur.
        const away = sizes.find((x) => near(coarse.size[x]!, Number(four.c.s['outline-offset'])));
        const offset: Bound = [Number(p.s['outline-offset']), ...(away ? [slashed(away)] : [])] as Bound;
        const inward = offset[0] < 0 ? sizes.find((x) => near(-coarse.size[x]!, Number(four.c.s['outline-offset']))) : undefined;
        if (!id || (offset[0] && !away && !inward)) problem('odak halkası bağsız');
        const stroke = color(four, 'outline-color', 'odak rengi');
        const grown = rad.map(([r, name]): Bound => {
          // İçeri çizilen halkanın köşesi kenarınkinden çizginin kalınlığı kadar dardır; hap biçim hap kalır.
          if (r && name && inward && (name === 'radius/full' || r >= 9999)) return [r, name];
          if (r && name && inward && !derived.has(name)) return derive(r + offset[0], [[1, name.replaceAll('/', '.')], [-1, inward]]);
          const step = away ?? inward;
          if (!r || !name || !step) return [r];
          const own = derived.get(name);
          if (!own) return derive(r + offset[0], [[1, name.replaceAll('/', '.')], [1, step]]);
          const sum = { name: `${name}_${inward ? 'eksi-' : ''}${step.replaceAll('.', '-')}`, value: own.value + offset[0], formula: `${own.formula || name} ${inward ? '−' : '+'} ${step}` };
          derived.set(sum.name, sum);
          return [sum.value, sum.name];
        });
        const o = offset[0];
        node.k.push({ t: 'R', n: 'focus-ring', b: [node.b[0] - o, node.b[1] - o, node.b[2] + 2 * o, node.b[3] + 2 * o], abs: ['STRETCH', 'STRETCH'], ...(stroke ? { stroke } : {}), sw: Array.from({ length: 4 }, () => (id ? [Number(p.s['outline-width']), slashed(id)] : [Number(p.s['outline-width'])]) as Bound), rad: grown });
      }
      // Küçültülmüş duran parça (gizli onay işareti) kendi boyuyla yazılır.
      const [, a = '1', b = '0'] = /^matrix\(([-\d.e]+), ([-\d.e]+)/.exec(String(p.s.transform)) ?? [];
      const zoom = Math.hypot(Number(a), Number(b));
      const [lone] = node.k ?? [];
      const veiled = Number(p.s.opacity) === 0;
      if (veiled && Math.abs(Number(b)) > 0.01 && zoom > 0.05 && node.k?.length === 1 && lone!.t === 'I' && lone!.w && lone!.h) {
        // Dönmüş bekleyen işaret: okunan kutu dönmüş hâlinin çevresidir.
        const [w, h] = [lone!.w[0], lone!.h[0]];
        node.b = [+(node.b[0] + node.b[2] / 2 - w / 2).toFixed(3), +(node.b[1] + node.b[3] / 2 - h / 2).toFixed(3), w, h];
        lone!.b = [...node.b];
      } else if (veiled && Math.abs(zoom - 1) > 0.01 && zoom > 0.05) {
        const [cx, cy] = [node.b[0] + node.b[2] / 2, node.b[1] + node.b[3] / 2];
        const full = (n: Node) => {
          n.b = [cx + (n.b[0] - cx) / zoom, cy + (n.b[1] - cy) / zoom, n.b[2] / zoom, n.b[3] / zoom].map((x) => +x.toFixed(3)) as Node['b'];
          n.k?.forEach(full);
        };
        full(node);
      }
      return node;
    } finally {
      at.path = before;
      at.line = lineBefore;
      at.mode = modeBefore;
    }
  }
  /**
   * Seçmeli ikonla değişen iç pay: kutu ikonsuz payını taşır, ikon aradaki fark kadar dar bir kutudan taşarak eski yerinde durur.
   * İkon kapatılınca yazı kendi payına döner.
   */
  const tuck = ({ node, key, i, bare }: Tuck) => {
    const now = node.pad?.[i] ?? [0];
    const kids = (node.k ?? []).filter((kid) => !kid.abs);
    const kid = i === 3 ? kids[0] : kids.at(-1);
    if (!kid || kid.only !== key || node.lay !== 'H') {
      problem(`${key} ile değişen iç pay taşınamadı`);
      return;
    }
    const less = bare[0]! - now[0]!;
    const { only: _, ...inner } = kid;
    const b: Node['b'] = [kid.b[0] + (i === 3 ? less : 0), kid.b[1], kid.b[2] - less, kid.b[3]];
    const terms: [number, string | undefined][] = [[1, (kid.w ?? [])[1]], [1, now[1]], [-1, bare[1]]];
    const own = terms.every(([, id]) => id && !id.startsWith('hesap/') && id !== 'aranmadı');
    const w = own ? derive(b[2], terms.map(([k, id]) => [k, id!.replaceAll('/', '.')])) : ([b[2]] as Bound);
    node.pad = (node.pad ?? [[0], [0], [0], [0]]).map((x, j) => (j === i ? bare : x)) as [Bound, Bound, Bound, Bound];
    node.k![node.k!.indexOf(kid)] = { t: 'F', n: `${key}-tuck`, b, lay: 'H', main: i === 3 ? 'MAX' : 'MIN', cross: 'CENTER', sh: 'FIXED', sv: 'HUG', w, only: key, k: [inner as Node] };
  };
  const trees = capture.plain.map((p, i) => {
    at = { combo: i, path: '' };
    tucks.length = 0;
    const tree = build({ p, w: capture.wider[i]!, f: capture.fine[i]!, o: capture.other[i]!, c: capture.coarse[i]!, d: capture.dark?.[i] })!;
    // Bileşenin kökü her zaman kutudur.
    if (tree.k) tree.k = tree.k.map(collapse);
    // Kabını dolduran ama sınırına dayanan kök: eni sınırıdır, içi o ene göre dolar.
    if (tree.sh === 'HUG' && tree.maxW && Math.abs(tree.b[2] - tree.maxW[0]) < 1 && /^(block|flex|grid)$/.test(String(p.s.display))) {
      tree.sh = 'FIXED';
      tree.w = tree.maxW;
    }
    // İçeriği kadar olan ama kabına dayanan kök (iki satırlık haber) kabını doldurur.
    if (tree.sh === 'HUG' && p.s.width === 'fit-content' && capture.wider[i]!.box[2] - p.box[2] > 1) tree.sh = 'FILL';
    settle(tree);
    repair(tree);
    pinned(tree);
    aligned(tree);
    pinned(tree);
    loosen(tree);
    tucks.forEach(tuck);
    const boxed: Node = { t: 'F', n: 'kok', b: tree.b, lay: 'V', sh: tree.sh!, sv: 'HUG', k: [tree] };
    return tree.t === 'F' ? tree : boxed;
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
      if (node.t === 'I') {
        // Kutusuyla aynı boyda olduğu için birleşmiş ikon: kutu geri açılır.
        const { t, of, fill, w, h, prop, dy, abs, dx, ...box } = node as Node & { dx?: Bound };
        const icon: Node = { t, n: 'icon', b: [...node.b], ...(of ? { of } : {}), ...(fill ? { fill } : {}), ...(w ? { w } : {}), ...(h ? { h } : {}), ...(prop ? { prop } : {}) };
        for (const key of Object.keys(node)) delete (node as unknown as Record<string, unknown>)[key];
        Object.assign(node, box, { t: 'F', lay: 'V', main: 'CENTER', cross: 'CENTER', sh: 'FIXED', sv: 'FIXED', ...(w ? { w } : {}), ...(h ? { h } : {}), ...(dy ? { dy } : {}), ...(abs ? { abs } : {}), k: [icon] });
      }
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
      // Payı olmayan, içi ortalı kutu: iki katı üst pay içeriği bir kat indirir.
      const bare = !pad[0][0] && !pad[2][0] && (node.lay === 'V' ? node.main : node.cross) === 'CENTER';
      node.pad = bare ? [derive(2 * d, [[2, name.replaceAll('/', '.')]]), pad[1], [0], pad[3]] : [shifted(pad[0], 1), pad[1], shifted(pad[2], -1), pad[3]];
      const lower = (kid: Node) => {
        kid.b = [kid.b[0], +(kid.b[1] + d).toFixed(3), kid.b[2], kid.b[3]];
        kid.k?.forEach(lower);
      };
      // Ekrandan okunan kutu köke göre: kök indiği için içindekiler yerinde görünür.
      if (path.includes('/')) {
        // İçteki kutu ekranda inmiş okunur; Figma'da kutu durur, içi iner.
        node.b = [node.b[0], +(node.b[1] - d).toFixed(3), node.b[2], node.b[3]];
        if (fill || stroke) lower(kids[0]!);
      } else kids.forEach(lower);
    }),
  );
  // Figma yazının en az ve en çok enini değişkene bağlamaz: sınırı yazıyı saran kutu taşır.
  const bounded = (node: Node) => {
    node.k = node.k?.map((kid): Node => {
      bounded(kid);
      // Kendi özelliği olan yazı başka bir anahtarla kapanmaz: ikon kapanınca bağlantının adı da kayboluyordu.
      if (kid.t === 'T' && kid.prop && kid.only && kid.only !== kid.prop) delete kid.only;
      // Metin özelliği bağlanınca Figma elle verilen alt çizgiyi siler; stilden gelen çizgi kalır (`degiskenler.ts`).
      if (kid.t === 'T' && kid.prop && kid.deco && kid.style) {
        kid.style = `link/${kid.style === 'label' ? 'standalone' : 'inline'}${kid.deco[0] > 2 ? '-hover' : ''}`;
        delete kid.deco;
      }
      const limits = (['minW', 'maxW', 'minH', 'maxH'] as const).filter((key) => kid[key]);
      if (kid.t !== 'T' || !limits.length) return kid;
      const { only } = kid;
      delete kid.only;
      const box: Node = { t: 'F', n: `${kid.n}-limit`, b: [...kid.b], lay: 'V', sh: kid.sh === 'FILL' ? 'FILL' : 'HUG', sv: 'HUG', k: [kid] };
      if (only) box.only = only;
      if (kid.abs) box.abs = kid.abs;
      delete kid.abs;
      for (const key of limits) {
        box[key] = kid[key]!;
        delete kid[key];
      }
      return box;
    });
    if (!node.k) delete node.k;
  };
  trees.forEach(bounded);
  const plain = (node: Node, hidden = false) => {
    hidden ||= node.op?.[0] === 0;
    // Token'ı bir sınırla kısalan çizim: görünen boyu yazılır.
    if (!hidden && (node.t === 'I' || node.t === 'A')) {
      at = { ...at, path: `/${node.n}` };
      if (node.w && !node.turn && Math.abs(node.w[0] - node.b[2]) > 0.6) node.w = measured(node, 2);
      if (node.h && !node.turn && Math.abs(node.h[0] - node.b[3]) > 0.6) node.h = measured(node, 3);
    }
    // Akışın dışındaki parça "Fill" olamaz.
    if (node.abs && node.t !== 'T') {
      if (node.sh === 'FILL') node.sh = 'FIXED';
      if (node.sv === 'FILL') node.sv = 'FIXED';
    }
    // "Auto" aralık boş yeri paylaştırır: boş yer kalmayan kutuda (içeriğini saran ya da dolduran parçası olan) aralık yok sayılır.
    const [own, kid] = node.lay === 'H' ? (['sh', 'sh'] as const) : (['sv', 'sv'] as const);
    if (node.main === 'SPACE_BETWEEN' && (node[own] === 'HUG' || node.k?.some((one) => !one.abs && one[kid] === 'FILL'))) node.main = 'MIN';
    // Enini içeriğinden alan kutuda satıra kayma olmaz: Figma o kutuyu sabit ene çevirir.
    if (node.wrap && node.sh === 'HUG') {
      delete node.wrap;
      delete node.cgap;
    }
    // Akışta parçası olmayan kutunun boyu içeriğinden gelemez.
    if (node.t === 'F' && !node.k?.some((kid) => !kid.abs)) {
      at = { ...at, path: `/${node.n}` };
      if (node.sh === 'HUG') node.sh = 'FIXED';
      if (node.sv === 'HUG') node.sv = 'FIXED';
      if (node.sh === 'FIXED') node.w ??= measured(node, 2);
      if (node.sv === 'FIXED') node.h ??= measured(node, 3);
    }
    node.k?.forEach((kid) => plain(kid, hidden));
  };
  trees.forEach((tree) => plain(tree));
  // Tek parçasını saran kök, o parça küçülünce onunla küçülür.
  for (const tree of trees) {
    const flow = tree.k?.filter((kid) => !kid.abs) ?? [];
    if (tree.sv !== 'FIXED' || !tree.h?.[1]?.startsWith('olculen/') || flow.length !== 1 || flow[0]!.sv !== 'HUG' || Math.abs(flow[0]!.b[3] - tree.b[3]) > 0.6) continue;
    tree.sv = 'HUG';
    delete tree.h;
  }
  // Figma'da sıra boyama sırasıdır: akışın dışındaki parça, tarayıcının boyadığı yere konur.
  let order = 0;
  const turnOf = new Map<Raw, number>();
  const above = new Map<Raw, Raw>();
  const count = (raw: Raw) => {
    turnOf.set(raw, order++);
    for (const kid of raw.kids) {
      above.set(kid, raw);
      count(kid);
    }
  };
  capture.plain.forEach(count);
  const level = (node: Node): [number, number] => {
    if (node.n === 'surface') return [-9, 0];
    let raw = source.get(node)?.p;
    // Tek parçalı sargı ağaçta içindekiyle birleşir: katman sırası sargıda yazılı olabilir.
    for (let up = raw && above.get(raw); raw && up?.kids.length === 1 && up.box.every((x, i) => Math.abs(x - raw!.box[i]!) < 0.6); up = above.get(up)) if (!Number.isNaN(Number(up.s.z))) raw = up;
    // Başka kümeden kopyalanan parçanın kaynağı yoktur: kabını dolduran zemin yine arkada boyanır.
    if (!raw && node.t === 'R' && node.abs?.every((side) => side === 'STRETCH') && /^(before|state)$/.test(node.n)) return [node.n === 'state' ? -2 : -1, 0];
    if (!raw) return node.n === 'focus-ring' ? [99, 0] : [0, node.k?.length ? level(node.k[0]!)[1] : 0];
    const { z, position, transform, opacity } = raw.s;
    const own = Number.isNaN(Number(z)) ? 0 : Number(z);
    const lifted = position !== 'static' || (transform !== undefined && transform !== 'none') || Number(opacity) < 1;
    return [own < 0 ? own : own > 0 ? own + 1 : lifted ? 1 : 0, turnOf.get(raw) ?? 0];
  };
  /** Boyu enine bağlı parça (çizim, resim kutusu): kap genişleyince oranı bozulmaz. */
  const locked = (node: Node) => {
    if (node.sh === 'FILL' && (node.t === 'A' || (source.get(node)?.p.s.ratio && node.sv === 'FIXED'))) node.ratio = 1;
    [...(node.k ?? []), ...Object.values(node.slots ?? {}).flat()].forEach(locked);
  };
  trees.forEach(locked);
  /** İçeriği kadar olan kutuda satıra kayan yazı Figma'da o ende donar: kutu kabını doldurur, uzun yazı geniş kapta açılır. */
  const loose = (node: Node) => {
    // Sağa yaslanan yuva içeriği kadardır.
    if (node.lay === 'H' && node.main === 'MAX' && node.sh === 'FILL' && node.k?.length === 1 && node.k[0]!.t === 'S') {
      node.k[0]!.sh = 'HUG';
      delete node.k[0]!.w;
    }
    for (const kid of node.k ?? []) {
      // Kaynakta iki satıra inen kod kutusu (code): yazı kutunun enini doldurur, yoksa tek satıra açılıp taşar.
      if (node.n === 'code' && node.sh === 'FIXED' && kid.t === 'T' && kid.sh === 'HUG' && kid.b[3] > 1.6 * Number(source.get(kid)?.p.s['line-height'] ?? Infinity)) kid.sh = 'FILL';
      if (kid.t === 'F' && kid.sh === 'HUG' && !kid.abs && node.lay === 'V') {
        const words = kid.k?.find((one) => one.n === 'text' && one.t === 'F' && one.sh === 'HUG');
        if (kid.n === 'choice' && words) [kid, words].forEach((one) => (one.sh = 'FILL'));
        else if (node.cross === 'CENTER' && node.sh === 'FILL' && kid.lay === 'V' && kid.cross === 'CENTER' && !kid.fill && !kid.stroke && !kid.w && kid.k?.some((one) => one.t === 'C' || one.t === 'T')) kid.sh = 'FILL';
      }
      loose(kid);
    }
  };
  trees.forEach(loose);
  // Bütün seçenekleri "Fill" olan grubu saran kök en dar parçaya ezilir (RadioGroup): kök okunan ende durur, içi onu doldurur.
  for (const tree of trees) {
    const group = tree.k?.find((kid) => kid.t === 'F' && kid.sh === 'HUG' && kid.lay === 'V' && !!kid.k?.length && kid.k.every((one) => one.abs || one.sh === 'FILL'));
    if (tree.sh !== 'HUG' || tree.lay !== 'V' || !group) continue;
    tree.sh = 'FIXED';
    // Figma yazıyı bir pikselin altında geniş ölçer: küsurat yukarı yuvarlanır, seçenek bir satır artmaz.
    tree.b[2] = Math.ceil(tree.b[2]);
    tree.w = measured(tree, 2);
    group.sh = 'FILL';
  }
  const painted = (node: Node) => {
    node.k?.forEach(painted);
    Object.values(node.slots ?? {}).flat().forEach(painted);
    if (!node.k?.some((kid) => kid.abs)) return;
    const later = (a: Node, b: Node) => {
      const [x, y] = [level(a), level(b)];
      return x[0] - y[0] || x[1] - y[1];
    };
    const flow = node.k.filter((kid) => !kid.abs);
    const holes: Node[][] = Array.from({ length: flow.length + 1 }, () => []);
    for (const kid of node.k.filter((one) => one.abs).sort(later)) {
      let i = flow.length;
      while (i > 0 && later(flow[i - 1]!, kid) > 0) i--;
      holes[i]!.push(kid);
    }
    node.k = [...holes[0]!, ...flow.flatMap((kid, i) => [kid, ...holes[i + 1]!])];
  };
  trees.forEach(painted);
  // Açık kâğıtlı kartın odak halkası sayfanındır: tema kilidi halkayı değil, yanındaki kartı sarar.
  if (trees.some((tree) => tree.mode && tree.k?.some((kid) => kid.n === 'focus-ring')))
    trees.forEach((tree, i) => {
      const ring = tree.k?.filter((kid) => kid.n === 'focus-ring') ?? [];
      const card: Node = { ...tree, n: 'card', k: tree.k?.filter((kid) => kid.n !== 'focus-ring') ?? [] };
      const { sh, sv, w, h } = tree;
      if (sh === 'FIXED') card.sh = 'FILL';
      if (sv === 'FIXED') card.sv = 'FILL';
      if (sh === 'FIXED') delete card.w;
      if (sv === 'FIXED') delete card.h;
      const outer: Node = { t: 'F', n: tree.n, b: [...tree.b], lay: 'V', ...(sh ? { sh } : {}), ...(sv ? { sv } : {}), ...(w ? { w } : {}), ...(h ? { h } : {}), k: [card, ...ring] };
      trees[i] = outer;
    });
  return { trees, derived: [...derived.values()], problems, misses, looks };
}
export type { Tags };
