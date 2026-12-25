// JavaScript ve TypeScript çıktıları: web için değişken adları, native için hazır nesneler.
import { audiences, colorModes, type ModeKey, type TokenRecord, type TokenTable } from './load.ts';
import { hexOf, inCss, keptWhenReduced, type Transition, type Typography } from './css.ts';
import type { FontLine } from '../../brand/build/sfnt.ts';
import { cssName, jsKey, jsPath } from './names.ts';

type Tree = { [key: string]: Tree | string };
const HEADER = '// Elle değiştirilmez: kaynak packages/tokens/tokens, komut `pnpm marka`.\n';

function put(tree: Tree, path: string[], value: string, id: string): void {
  let node = tree;
  for (const key of path.slice(0, -1)) {
    const next = (node[key] ??= {});
    if (typeof next === 'string') throw new Error(`"${id}" hem değer hem grup.`);
    node = next;
  }
  const last = path.at(-1)!;
  if (last in node) throw new Error(`"${id}" ikinci kez yazılıyor.`);
  node[last] = value;
}
const print = (tree: Tree, indent = ''): string =>
  `{${Object.entries(tree)
    .map(([key, v]) => `\n${indent}  ${jsKey(key)}: ${typeof v === 'string' ? v : print(v, `${indent}  `)},`)
    .join('')}\n${indent}}`;
const printType = (tree: Tree, indent = ''): string =>
  `{${Object.entries(tree)
    .map(([key, v]) => `\n${indent}  ${typeof v === 'string' ? `${v.startsWith('/**') ? v.replace(/\*\/ ([\s\S]*)$/, `*/ readonly ${jsKey(key)}: $1`) : `readonly ${jsKey(key)}: ${v}`}` : `readonly ${jsKey(key)}: ${printType(v, `${indent}  `)}`};`)
    .join('')}\n${indent}}`;

export function buildWeb(table: TokenTable): { js: string; dts: string } {
  const vars: Tree = {};
  const types: Tree = {};
  for (const t of table.tokens.filter(inCss)) {
    put(vars, jsPath(t.id), `'var(${cssName(t.id)})'`, t.id);
    put(types, jsPath(t.id), `${t.description ? `/** ${t.description} */ ` : ''}'var(${cssName(t.id)})'`, t.id);
  }
  const breakpoints = Object.fromEntries(table.tokens.filter((t) => t.id.startsWith('breakpoint.')).map((t) => [t.id.split('.')[1]!, (t.values['light|child'] as { value: number }).value]));
  const js = `${HEADER}/** CSS değişkenleri, tipli adlarla: \`vars.fill.primary.default\` */\nexport const vars = ${print(vars)};\n/** Kabın genişliği, px. CSS'te \`token(breakpoint.lg)\` yazılır. */\nexport const breakpoints = ${JSON.stringify(breakpoints)};\nexport { colorSchemes, audiences, contrasts } from './modes.js';\n`;
  const dts = `${HEADER}/** CSS değişkenleri, tipli adlarla: \`vars.fill.primary.default\` */\nexport declare const vars: ${printType(types)};\n/** Kabın genişliği, px. CSS'te \`token(breakpoint.lg)\` yazılır. */\nexport declare const breakpoints: { ${Object.entries(breakpoints).map(([k, v]) => `readonly ${k}: ${v}`).join('; ')} };\nexport { colorSchemes, audiences, contrasts, type ColorScheme, type Audience, type Contrast } from './modes.js';\n`;
  return { js, dts };
}

export function buildModes(): { js: string; dts: string } {
  return {
    js: `${HEADER}export const colorSchemes = ['light', 'dark'];\nexport const audiences = ['child', 'adult'];\nexport const contrasts = ['normal', 'high'];\n`,
    dts: `${HEADER}export declare const colorSchemes: readonly ['light', 'dark'];\nexport declare const audiences: readonly ['child', 'adult'];\nexport declare const contrasts: readonly ['normal', 'high'];\nexport type ColorScheme = 'light' | 'dark';\nexport type Audience = 'child' | 'adult';\nexport type Contrast = 'normal' | 'high';\n`,
  };
}

/** Native'de her ağırlık ayrı dosyadır; `fontWeight` verilirse Android yalancı kalın çizer. */
export interface FontFace {
  file: string;
  family: string;
  weight: number;
}
function nativeFont(t: Typography, faces: readonly FontFace[]): string {
  const family = faces.filter((face) => face.family === t.fontFamily[0]);
  const face = family.find((one) => one.weight === t.fontWeight);
  if (!face) throw new Error(`fonts/fonts.json içinde ${t.fontFamily[0]} ${t.fontWeight} yok. Olanlar: ${family.map((one) => one.weight).join(', ') || 'bu aileden hiç yüz yok'}.`);
  return face.file;
}

export function nativeValue(token: TokenRecord, key: ModeKey, faces: readonly FontFace[]): unknown {
  const v = token.values[key];
  switch (token.type) {
    case 'color':
      return hexOf(v as Parameters<typeof hexOf>[0]);
    case 'dimension':
    case 'duration':
      return (v as { value: number }).value;
    case 'typography': {
      const t = v as Typography;
      return { fontFamily: nativeFont(t, faces), fontSize: t.fontSize.value, lineHeight: Math.round(t.fontSize.value * t.lineHeight), ...(t.letterSpacing.value ? { letterSpacing: t.letterSpacing.value } : {}) };
    }
    case 'transition': {
      const t = v as Transition;
      return { duration: t.duration.value, delay: t.delay.value, easing: t.timingFunction };
    }
    default:
      return v;
  }
}
const nativeTypes: Record<string, string> = { color: 'string', dimension: 'number', duration: 'number', number: 'number', string: 'string', cubicBezier: 'Bezier', typography: 'TypeStyle', transition: 'Motion' };

/** `lines`: her yazı yüzünün kendi satırı, font dosyasından okunur. */
export function buildNative(table: TokenTable, faces: readonly FontFace[], lines: Record<string, FontLine>): { js: string; dts: string } {
  const tokens = table.tokens.filter((t) => t.layer !== 'ref');
  const tree = (list: TokenRecord[], key: ModeKey): Tree => {
    const out: Tree = {};
    for (const t of list) put(out, jsPath(t.id), JSON.stringify(nativeValue(t, key, faces)), t.id);
    return out;
  };
  const base = tree(tokens.filter((t) => t.dependsOn === 'none'), 'light|child');
  const color = Object.fromEntries(colorModes.map((m) => [m, tree(tokens.filter((t) => t.dependsOn === 'color'), `${m}|child`)]));
  const audience = Object.fromEntries(audiences.map((a) => [a, tree(tokens.filter((t) => t.dependsOn === 'audience'), `light|${a}`)]));
  // Anlamsal renk → onu gösteren bileşen token'ları. CSS'te bunu değişken zinciri kendisi yapar.
  const dependents: Record<string, string[]> = {};
  const semanticColors = tokens.filter((t) => t.type === 'color' && t.layer !== 'component');
  for (const t of tokens.filter((t) => t.type === 'color' && t.layer === 'component')) {
    const from = Object.fromEntries(colorModes.map((m) => [m, t.alias[`${m}|child`]]));
    if (new Set(Object.values(from)).size !== 1) throw new Error(`${t.id}: bileşen token'ı her modda aynı anlamsal adı göstermeli.`);
    (dependents[jsPath(from.light!).join('.')] ??= []).push(jsPath(t.id).join('.'));
  }
  const types: Tree = {};
  for (const t of tokens) {
    const type = t.type === 'string' ? [...new Set(Object.values(t.values))].map((v) => `'${String(v)}'`).join(' | ') : nativeTypes[t.type];
    if (!type) throw new Error(`${t.id}: ${t.type} için native tipi yok.`);
    put(types, jsPath(t.id), `${t.description ? `/** ${t.description} */ ` : ''}${type}`, t.id);
  }
  const js = `${HEADER}const base = ${print(base)};
const color = {${colorModes.map((m) => `\n  '${m}': ${print(color[m]!, '  ')},`).join('')}\n};
const audience = {${audiences.map((a) => `\n  ${a}: ${print(audience[a]!, '  ')},`).join('')}\n};
const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
const merge = (a, b) => {
  const out = { ...a };
  for (const key in b) out[key] = isObject(out[key]) && isObject(b[key]) ? merge(out[key], b[key]) : b[key];
  return out;
};
const cache = {};
/** Üç mod için hazır token nesnesi. Aynı modlar hep aynı nesneyi verir. */
export const getTokens = ({ theme = 'light', contrast = 'normal', audience: who = 'child' } = {}) => {
  const mode = contrast === 'high' ? theme + '-high' : theme;
  return (cache[mode + who] ??= merge(merge(base, color[mode]), audience[who]));
};
/** Fontun kendi satırı ve bu satırın taban çizgisi altında kalan payı, yazı boyunun katı. Font dosyasında böyle yazar. */
export const fontLines = ${JSON.stringify(lines, null, 2)};
const dependents = ${JSON.stringify(dependents, null, 2)};
const put = (tree, [key, ...rest], value) => ({ ...tree, [key]: rest.length ? put(tree[key], rest, value) : value });
/** Anlamsal rengi ve onu gösteren bütün bileşen token'larını değiştirir. CSS değişkenini bir kapsamda ezmenin karşılığı. */
export const overrideColors = (tokens, colors) => {
  let out = tokens;
  for (const name in colors) for (const path of [name, ...(dependents[name] ?? [])]) out = put(out, path.split('.'), colors[name]);
  return out;
};
/** Azaltılmış hareket: belirme ve durum rengi dışındaki süreler ve bütün beklemeler 0 olur. \`data-motion=reduce\` karşılığı. */
export const reduceMotion = (tokens) => ({
  ...tokens,
  motion: Object.fromEntries(Object.entries(tokens.motion).map(([name, value]) => [name, ${JSON.stringify([...keptWhenReduced].map((id) => jsPath(id).at(-1)))}.includes(name) ? value : { ...value, duration: 0, delay: 0 }])),
  delay: Object.fromEntries(Object.keys(tokens.delay).map((name) => [name, 0])),
});
`;
  const dts = `${HEADER}import type { Audience, ColorScheme, Contrast } from './modes.js';
export type Bezier = readonly [number, number, number, number];
export interface TypeStyle { readonly fontFamily: string; readonly fontSize: number; readonly lineHeight: number; readonly letterSpacing?: number }
export interface Motion { readonly duration: number; readonly delay: number; readonly easing: Bezier }
export interface TokenModes { theme?: ColorScheme; contrast?: Contrast; audience?: Audience }
export interface Tokens ${printType(types)}
/** Üç mod için hazır token nesnesi. Aynı modlar hep aynı nesneyi verir. */
export declare const getTokens: (modes?: TokenModes) => Tokens;
/** Fontun kendi satırı ve bu satırın taban çizgisi altında kalan payı, yazı boyunun katı */
export declare const fontLines: Readonly<Record<string, { readonly line: number; readonly below: number }>>;
/** Bir kapsamda değiştirilebilen anlamsal renkler. */
export type ColorName = ${semanticColors.map((t) => `'${jsPath(t.id).join('.')}'`).join(' | ')};
/** Anlamsal rengi ve onu gösteren bütün bileşen token'larını değiştirir. CSS değişkenini bir kapsamda ezmenin karşılığı. */
export declare const overrideColors: (tokens: Tokens, colors: Partial<Record<ColorName, string>>) => Tokens;
/** Azaltılmış hareket: belirme ve durum rengi dışındaki süreler ve bütün beklemeler 0 olur. \`data-motion=reduce\` karşılığı. */
export declare const reduceMotion: (tokens: Tokens) => Tokens;
export type { Audience, ColorScheme, Contrast } from './modes.js';
`;
  return { js, dts };
}
