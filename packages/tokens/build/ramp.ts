// Birkaç renkten bütün ham renkleri çıkarır. Markanın rengi tonu ve doygunluğu verir, basamağın açıklığını merdiven söyler.
// Sonra her çift ölçülür: okunmayan basamak okunana kadar koyulaşır ya da açılır, birbirine karışan iki zeminden biri ayrılır.
import Color from 'colorjs.io';
import { measureContrast, ratio, rawOf, suggest } from './contrast.ts';
import { loadTokens, type TokenTable } from './load.ts';
import { apart, enough, surfacePairs } from './surfaces.ts';

type Step = readonly [lightness: number, chroma: number];

/** Verilen renk ailenin bu basamağına oturur. Doygunluk, o rengin doygunluğunun katıdır. */
const ladder = {
  brand: { seat: '500', steps: { 500: [0, 1], 600: [-0.05, 0.94], 700: [-0.1, 0.8] } },
  accent: { seat: '400', steps: { 100: [0.945, 0.55], 200: [0.92, 0.75], 400: [0, 1], 500: [-0.045, 1.06], 800: [0.49, 0.71], 900: [0.39, 0.5] } },
  green: { seat: '500', steps: { 100: [0.92, 0.43], 200: [0.87, 0.57], 500: [0, 1], 800: [0.47, 0.72], 900: [0.385, 0.57] } },
  red: { seat: '600', steps: { 100: [0.94, 0.16], 200: [0.895, 0.28], 300: [0.84, 0.46], 400: [0.77, 0.71], 600: [0, 1], 700: [-0.075, 0.87], 800: [-0.16, 0.7], 900: [0.345, 0.45] } },
  record: { seat: '100', steps: { 100: [0, 1], 200: [-0.03, 2] } },
  play: { seat: '100', steps: { 100: [0, 1], 200: [-0.04, 1.45] } },
} as const satisfies Record<string, { seat: string; steps: Record<number, Step> }>;

/** Ana renkten çıkan aileler: yumuşak eş, metin ve koyu zemin, sayfa. */
const fromBrand = {
  soft: { 100: [0.942, 0.13], 200: [0.912, 0.21], 300: [0.866, 0.3], 400: [0.732, 0.6], 450: [0.696, 0.63], 500: [0.667, 0.52], 550: [0.594, 0.58], 600: [0.569, 0.6], 650: [0.498, 0.57], 700: [0.441, 0.54] },
  ink: { 500: [0.469, 0.38], 600: [0.378, 0.52], 700: [0.315, 0.48], 800: [0.278, 0.43], 900: [0.238, 0.36], 950: [0.205, 0.32] },
  page: { 100: [0.976, 0.06] },
} as const satisfies Record<string, Record<number, Step>>;

export type Family = keyof typeof ladder;
export const families = Object.keys(ladder) as Family[];
/** Bir aile verilince yazılan basamaklar. Ana renk yumuşak eşini, metni, sayfayı ve örtüyü de getirir. */
export const writes: Record<Family, readonly string[]> = { brand: ['brand', 'soft', 'ink', 'page', 'scrim', 'white'], accent: ['accent'], green: ['green'], red: ['red'], record: ['record'], play: ['play'] };

/** Marka vermezse: sarı "henüz değil", yeşil "doğru", kırmızı "danger" anlamını korur; öbür ikisi sıcak ve soluktur. */
const usual: Record<Exclude<Family, 'brand'>, string> = { accent: '#ffd45c', green: '#4fae68', red: '#c62a2f', record: '#fbf2e2', play: '#fcd9cf' };

type Lch = readonly [lightness: number, chroma: number, hue: number];
const read = (hex: string): Lch => {
  const [l, c, h] = new Color(hex).to('oklch').coords.map((value) => value ?? 0) as [number, number, number];
  return [l, c, Number.isNaN(h) ? 0 : h];
};
const write = ([l, c, h]: Lch): string => new Color('oklch', [Math.min(1, Math.max(0, l)), c, h]).to('srgb').toGamut({ space: 'srgb' }).toString({ format: 'hex', collapse: false });

/** Çok doygun renk zemini boğmaz. Gri ve siyahın tonu yoktur: eşleri de gri kalır. */
const calm = (chroma: number): number => (chroma < 0.015 ? 0 : Math.min(0.21, Math.max(0.03, chroma)));

function climb(seeds: Record<Family, string>): Map<string, string> {
  const out = new Map([['white', '#ffffff']]);
  for (const family of families) {
    const [l, c, h] = read(seeds[family]);
    for (const [step, [light, chroma]] of Object.entries(ladder[family].steps) as [string, Step][]) out.set(`${family}.${step}`, step === ladder[family].seat ? seeds[family].toLowerCase() : write([light > 0 ? light : l + light, c * chroma, h]));
  }
  const [, c, h] = read(seeds.brand);
  for (const [family, steps] of Object.entries(fromBrand)) for (const [step, [light, chroma]] of Object.entries(steps) as [string, Step][]) out.set(`${family}.${step}`, write([light, calm(c) * chroma, h]));
  return out;
}

export interface Ramp {
  /** `brand.500` → `#1f6feb`. Örtünün son iki hanesi opaklığıdır. */
  colors: Map<string, string>;
  /** Verilen renk okunmadığı için yerinden oynadıysa: ne verildi, ne yazıldı. */
  moved: { name: string; from: string; to: string }[];
}

interface Pair {
  fg: string;
  bg: string;
  minimum: number;
}
interface Rules {
  /** Üst üste gelen iki renk ve istenen kontrast. */
  pairs: Pair[];
  /** Yan yana gelen ve karışmaması gereken iki zemin. */
  sides: [string, string][];
}
let known: Promise<Rules> | undefined;

/** Merdivenin renkleriyle kurulmuş token ağacı. */
export async function tableOf(colors: ReadonlyMap<string, string>, others: Record<string, string>): Promise<TokenTable> {
  const leaf = (hex: string, alpha?: number) => ({ $value: { colorSpace: 'srgb', components: (hex.slice(1, 7).match(/../g) ?? []).map((pair) => parseInt(pair, 16) / 255), ...(alpha && { alpha }), hex: hex.slice(0, 7) } });
  const night = colors.get('ink.900')!;
  const ref: Record<string, unknown> = { $type: 'color', scrim: { light: leaf(night, 0.64), dark: leaf(night, 0.8) } };
  for (const [name, hex] of colors) {
    if (name.startsWith('scrim.')) continue;
    const [family, step] = name.split('.') as [string, string?];
    ref[family] = step ? { ...(ref[family] as object | undefined), [step]: leaf(hex) } : leaf(hex);
  }
  return loadTokens({ overrides: { 'brand/color.json': JSON.stringify({ ref }), ...others } });
}

/** Hangi ham renkler karşılaşır? Token ağacından okunur; hangi markanın rengi olduğu fark etmez. */
async function rulesOf(colors: ReadonlyMap<string, string>, others: Record<string, string>): Promise<Rules> {
  const table = await tableOf(colors, others);
  const all = measureContrast(table).results.map(({ fg, bg, mode, fgMode, minimum }) => ({ fg: rawOf(table, fg, fgMode), bg: rawOf(table, bg, mode), minimum }));
  const sides = new Map(surfacePairs(table).pairs.map(({ a, b, mode }) => [rawOf(table, a, mode), rawOf(table, b, mode)].sort() as [string, string]).map((side) => [side.join(), side]));
  const ours = (a: string, b: string): boolean => colors.has(a) && colors.has(b) && a !== b;
  return { pairs: all.filter(({ fg, bg }) => ours(fg, bg)), sides: [...sides.values()].filter(([a, b]) => ours(a, b)) };
}

/** Zemin yerinde durur, üstündeki oynar. Beyaz hiç oynamaz: beyaz yazının zemini koyulaşır. */
const still = (name: string): number => (name === 'white' ? 3 : /^(page|record|play)\.|\.[123]00$|^ink\.([789]00|950)$/.test(name) ? 2 : 1);

/** Karışan iki zeminden hangisi yerinde kalır? Kullanıcının verdiği renk, sonra ana renkten çıkanlar, sonra anlamı olan yeşil, sarı ve kırmızı. */
const firm = (name: string, given: ReadonlySet<string>): number => (given.has(name) || name === 'white' ? 9 : /^(soft|ink|page|brand)\./.test(name) ? 5 : /^(green|accent|red)\./.test(name) ? 3 : 1);
const spread = (values: number[]): number[] => [0, ...values.flatMap((value) => [value, -value])];
/** Rengin çevresi, en az değişenden başlayarak: önce doygunluk ve açıklık, sonra ton. Anlamı olan renk tonunu 24 dereceden çok değiştirmez. */
const near = [false, true].map((free) =>
  spread([0.01, 0.02, 0.03, 0.04, 0.05])
    .flatMap((light) => spread([0.01, 0.02, 0.03, 0.04, 0.05, 0.06]).flatMap((chroma) => spread(free ? [8, 16, 24, 40, 60, 90, 120, 150, 180] : [8, 16, 24]).map((hue) => ({ light, chroma, hue, cost: 2 * Math.abs(light) + Math.abs(chroma) + Math.abs(hue) / 500 }))))
    .sort((a, b) => a.cost - b.cost),
);

/** Birbirine karışan zeminleri ayırır. Yeni renk hem bütün komşularından ayrı durur hem üstündeki yazıyı okutur. */
function separate(colors: Map<string, string>, { pairs, sides }: Rules, given: ReadonlySet<string>, kept: ReadonlyMap<string, string>): void {
  for (let round = 0; round < 12; round += 1) {
    const close = sides.filter(([a, b]) => apart(colors.get(a)!, colors.get(b)!) < enough);
    if (!close.length) return;
    for (const [a, b] of close) {
      const name = kept.has(b) || (!kept.has(a) && firm(a, given) <= firm(b, given)) ? a : b;
      if (kept.has(name)) continue;
      const [l, c, h] = read(colors.get(name)!);
      const beside = sides.filter((side) => side.includes(name)).map(([one, two]) => colors.get(one === name ? two : one)!);
      const above = pairs.filter(({ fg, bg }) => fg === name || bg === name).map(({ fg, bg, minimum }) => ({ other: colors.get(fg === name ? bg : fg)!, minimum }));
      for (const { light, chroma, hue } of near[firm(name, given) === 1 ? 1 : 0]!) {
        const next = write([l + light, Math.max(0, c + chroma), h + hue]);
        if (beside.some((other) => apart(next, other) < enough + 0.001) || above.some(({ other, minimum }) => ratio(next, other) < minimum)) continue;
        colors.set(name, next);
        break;
      }
    }
  }
}

/**
 * `rampFrom({ brand: '#1f6feb' })` → 45 ham renk, hepsi okunur, zeminleri birbirinden ayrılır.
 * @param others Rengin dışındaki marka dosyaları. Yalnızca token ağacını kurmak içindir, sonucu değiştirmez.
 * @param kept Markada duran ve değişmeyecek renkler: yeni renkler onlara uyar.
 */
export async function rampFrom(seeds: { brand: string } & Partial<Record<Family, string>>, others: Record<string, string>, kept: ReadonlyMap<string, string> = new Map()): Promise<Ramp> {
  const colors = new Map([...climb({ ...usual, ...seeds }), ...kept]);
  const rules = await (known ??= rulesOf(colors, others));
  // İki ucu da yerinde duran çift bu işin değildir: onu derleme ölçer.
  const ours = (a: string, b: string): boolean => !kept.has(a) || !kept.has(b);
  const pairs = rules.pairs.filter(({ fg, bg }) => ours(fg, bg));
  const sides = rules.sides.filter(([a, b]) => ours(a, b));
  for (let round = 0; round < 60; round += 1) {
    let clean = true;
    for (const { fg, bg, minimum } of pairs) {
      const [a, b] = [colors.get(fg)!, colors.get(bg)!];
      if (ratio(a, b) >= minimum) continue;
      clean = false;
      const [moves, stays] = kept.has(bg) || (!kept.has(fg) && still(fg) <= still(bg)) ? [fg, b] : [bg, a];
      // Az pay bırakır: iki basamak aynı eşiğe iki yandan dayanınca ileri geri gidip gelmez.
      const next = suggest(moves === fg ? a : b, stays, minimum + 0.02);
      if (next) colors.set(moves, next);
    }
    if (clean) break;
  }
  separate(colors, { pairs, sides }, new Set(families.filter((family) => seeds[family]).map((family) => `${family}.${ladder[family].seat}`)), kept);
  const left = pairs.filter(({ fg, bg, minimum }) => ratio(colors.get(fg)!, colors.get(bg)!) < minimum);
  if (left.length) throw new Error(`Bu renkten okunur bir merdiven çıkmadı: ${[...new Set(left.map(({ fg, bg }) => `${fg} / ${bg}`))].join(', ')}. Biraz daha koyu ya da daha açık bir renk dene.`);
  const close = sides.filter(([a, b]) => apart(colors.get(a)!, colors.get(b)!) < enough);
  if (close.length) throw new Error(`Bu renkten birbirinden ayrılan zeminler çıkmadı: ${close.map(([a, b]) => `${a} / ${b}`).join(', ')}. O ailenin rengini kendin ver, örneğin green=#4fae68.`);
  colors.set('scrim.light', `${colors.get('ink.900')!}a3`).set('scrim.dark', `${colors.get('ink.900')!}cc`);
  const moved = families.flatMap((family) => {
    const name = `${family}.${ladder[family].seat}`;
    const [from, to] = [seeds[family]?.toLowerCase(), colors.get(name)!];
    return from && from !== to ? [{ name, from, to }] : [];
  });
  return { colors, moved };
}
