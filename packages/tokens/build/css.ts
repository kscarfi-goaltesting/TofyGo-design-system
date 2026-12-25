// CSS çıktısı. Yöntem: her mod ekseninin kendi anahtarı var, değer her mod sınırında yeniden hesaplanır (karar 0003).
import type { Audience, ColorMode, ModeKey, TokenRecord, TokenTable } from './load.ts';
import { cssName } from './names.ts';

type Dimension = { value: number; unit: 'px' | 'rem' };
export type Color = { components: [number, number, number]; alpha?: number; hex?: string };
export type Typography = { fontFamily: string[]; fontSize: Dimension; fontWeight: number; lineHeight: number; letterSpacing: Dimension };
export type Transition = { duration: { value: number }; delay: { value: number }; timingFunction: number[] };

const round = (n: number, digits = 4): string => String(+n.toFixed(digits)).replace(/^0\./, '.').replace(/^-0\./, '-.');
export const hexOf = (c: Color): string => {
  const hex = `#${c.components.map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('')}`;
  return c.alpha !== undefined && c.alpha < 1 ? `${hex}${Math.round(c.alpha * 255).toString(16).padStart(2, '0')}` : hex;
};
/** Yazı stilinin ailesi hangi değişkendir? Tek fontlu markada ikisi aynı değeri taşır. */
export const familyRole = (family: readonly string[], table: TokenTable): 'title' | 'text' =>
  family[0] === (table.byId.get('ref.font-family.text')?.values['light|child'] as string[])[0] ? 'text' : 'title';
const shortHex = (hex: string): string => (/^#(.)\1(.)\2(.)\3$/.test(hex) ? hex.replace(/^#(.)\1(.)\2(.)\3$/, '#$1$2$3') : hex);
const px = (d: Dimension): string => (d.value === 0 ? '0px' : `${round(d.value)}${d.unit}`);
/** Yazı boyu ve yazının sığacağı genişlik `rem`: tarayıcının yazı boyu ayarı çalışsın diye. Çevirme yalnızca burada, bir kez yapılır. */
const rem = (d: Dimension): string => `${round(d.value / 16)}rem`;
const ms = (v: number): string => (v !== 0 && v % 100 === 0 ? `${round(v / 1000)}s` : `${v}ms`);
const bezier = (v: number[]): string => `cubic-bezier(${v.map((n) => round(n)).join(',')})`;

/** CSS'e yazılmayanlar: kırılım (değişken `@container` içinde çalışmaz), ses düzeyi, yalnızca telefonda olan bileşenler ve yalnızca kodun okuduğu süreler. Bunlar JavaScript çıktısındadır. */
export const inCss = (t: TokenRecord): boolean => t.layer !== 'ref' && !t.outOfCss && !/^(breakpoint|sound)\./.test(t.id) && t.type !== 'string';

function literal(token: TokenRecord, key: ModeKey, table: TokenTable): string {
  const v = token.values[key];
  switch (token.type) {
    case 'color':
      return shortHex(hexOf(v as Color));
    case 'dimension':
      return token.withText ? rem(v as Dimension) : px(v as Dimension);
    case 'duration':
      return ms((v as { value: number }).value);
    case 'cubicBezier':
      return bezier(v as number[]);
    case 'transition': {
      const t = v as Transition;
      return [ms(t.duration.value), bezier(t.timingFunction), ...(t.delay.value ? [ms(t.delay.value)] : [])].join(' ');
    }
    case 'typography': {
      const t = v as Typography;
      return `${t.fontWeight} ${rem(t.fontSize)}/${round(t.lineHeight)} var(--ds-font-${familyRole(t.fontFamily, table)})`;
    }
    case 'number':
      return round(v as number);
    default:
      throw new Error(`${token.id}: ${token.type} CSS'e nasıl yazılacak belli değil.`);
  }
}

function value(token: TokenRecord, key: ModeKey, table: TokenTable): string {
  const alias = token.alias[key];
  const target = alias ? table.byId.get(alias) : undefined;
  return target && target.layer !== 'ref' && inCss(target) ? `var(${cssName(target.id)})` : literal(token, key, table);
}

function colorExpression(token: TokenRecord, table: TokenTable): string {
  const v = (mode: ColorMode) => value(token, `${mode}|child`, table);
  const pair = (light: string, dark: string) => (light === dark ? light : `var(--ds-l,${light}) var(--ds-d,${dark})`);
  const normal = pair(v('light'), v('dark'));
  const high = pair(v('light-high'), v('dark-high'));
  if (normal === high) return normal;
  const wrap = (key: string, text: string) => `var(${key},${text})`;
  return `${wrap('--ds-n', normal)} ${wrap('--ds-h', high)}`;
}

/** Azaltılmış harekette 0 olan hareketler. Belirme ve durum rengi kalır: karar 0011. */
export const keptWhenReduced = new Set(['motion.fade', 'motion.state', 'motion.reduced']);

/**
 * Işıklı parça (`data-lit`): koyu temada da açık temanın renklerini taşıyan kart. Kendi odak halkası dışarıda, koyu zeminde çizilir;
 * bu yüzden halkanın rengi kartın kendisinde değil, içindekilerde açık temaya döner.
 */
const ring = 'border.focus';

export function buildCss(table: TokenTable): string {
  const tokens = table.tokens.filter(inCss);
  const fonts = table.tokens.filter((t) => t.type === 'fontFamily' && t.layer === 'ref');
  const line = (name: string, text: string) => `${name}:${text};`;
  const constant = tokens.filter((t) => t.dependsOn === 'none');
  const byColor = tokens.filter((t) => t.dependsOn === 'color' && t.id !== ring);
  const byAudience = tokens.filter((t) => t.dependsOn === 'audience');
  const audience = (a: Audience) => byAudience.map((t) => line(cssName(t.id), value(t, `light|${a}`, table))).join('');
  // Beklemeler de sıfırlanır: son kare en geç 150 ms'de belirir, sırası gelmesini beklemez.
  const reduced = tokens.filter((t) => (t.type === 'transition' && !keptWhenReduced.has(t.id) && !t.alias['light|child']) || t.id.startsWith('delay.')).map((t) => line(cssName(t.id), '0ms')).join('');

  const light = '--ds-l:initial;--ds-d: ;';
  const dark = '--ds-l: ;--ds-d:initial;';
  const normal = '--ds-n:initial;--ds-h: ;';
  const high = '--ds-n: ;--ds-h:initial;';
  const css = [
    '/* Marka token’ları. Elle değiştirilmez: kaynak packages/tokens/tokens, komut `pnpm marka`. */',
    `:root{${light}${normal}color-scheme:light;${fonts.map((t) => line(`--ds-font-${t.id.split('.').at(-1)}`, (t.values['light|child'] as string[]).map((f) => (/^[\w-]+$/.test(f) ? f : `"${f}"`)).join(','))).join('')}${constant.map((t) => line(cssName(t.id), value(t, 'light|child', table))).join('')}}`,
    `:root,[data-audience=child]{${audience('child')}}`,
    `[data-audience=adult]{${audience('adult')}}`,
    `[data-theme=light]{${light}color-scheme:light}`,
    `[data-theme=dark]{${dark}color-scheme:dark}`,
    `@media (prefers-color-scheme:light){[data-theme=auto]{${light}color-scheme:light}}`,
    `@media (prefers-color-scheme:dark){[data-theme=auto]{${dark}color-scheme:dark}}`,
    `[data-lit]{${light}color-scheme:light}`,
    `[data-contrast=normal]{${normal}}`,
    `[data-contrast=high]{${high}}`,
    `@media (prefers-contrast:more){[data-contrast=auto]{${high}}}`,
    `@media not (prefers-contrast:more){[data-contrast=auto]{${normal}}}`,
    `:root,[data-theme],[data-contrast],[data-audience],[data-lit]{${byColor.map((t) => line(cssName(t.id), colorExpression(t, table))).join('')}}`,
    `:root,[data-theme],[data-contrast],[data-audience],[data-lit]>*{${line(cssName(ring), colorExpression(table.byId.get(ring)!, table))}}`,
    `@media (prefers-reduced-motion:reduce){:root:not([data-motion=full]){${reduced}}}`,
    `[data-motion=reduce]{${reduced}}`,
  ];
  return `${css.join('\n')}\n`.replace(/;}/g, (m, i: number, all: string) => (all.slice(i - 2, i) === ': ' ? m : '}'));
}
