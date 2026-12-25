// Ham renk, ölçü, süre, eğri ve yazı arayan tek yer. CSS'i Stylelint kuralı, TypeScript'i ESLint kuralı buradan denetler.
import { language } from './brand.js';

/** CSS'in adlı renkleri. Sistem renkleri (CanvasText) yüksek kontrast içindir, serbesttir. */
const colorNames =
  'aliceblue|antiquewhite|aqua|aquamarine|azure|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|cadetblue|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgr[ae]y|darkgreen|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategr[ae]y|darkturquoise|darkviolet|deeppink|deepskyblue|dimgr[ae]y|dodgerblue|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gr[ae]y|green|greenyellow|honeydew|hotpink|indianred|indigo|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgr[ae]y|lightgreen|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategr[ae]y|lightsteelblue|lightyellow|lime|limegreen|linen|magenta|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|seagreen|seashell|sienna|silver|skyblue|slateblue|slategr[ae]y|snow|springgreen|steelblue|tan|teal|thistle|tomato|turquoise|violet|wheat|white|whitesmoke|yellow|yellowgreen';

const hex = /#[0-9a-f]{3,8}\b(?![-\w])/gi;
const colorFunction = /\b(?:rgba?|hsla?|hwb|lch|oklch|lab|oklab|color-mix|color)\((?:[^()]*\))?/g;
const named = new RegExp(`(?<![\\w-])(?:${colorNames})(?![\\w-(])`, 'gi');
const measure = /(?<![\w.-])-?(?!-?0(?:px|ms|s|rem|em)\b|-?1px)\d*\.?\d+(?:px|rem|em|pt|ch|ms|s|vh|vw|dvh|dvw|svh|lvh)\b/g;
const easing = /cubic-bezier\(|(?<![\w.-])ease(?:-in|-out|-in-out)?(?![\w.(-])/g;

/** Hata kırmızısı diye okunan renkler: tonu 345 ile 12 derece arasında, canlı ve ne çok açık ne çok koyu. */
const redNames = /^(?:red|crimson|darkred|firebrick|indianred|maroon|tomato|orangered)$/i;
/** @param {string} color `#c62838`, `rgb(198 40 56)`, `hsl(353 66% 47%)` ya da `crimson` */
export function isRed(color) {
  if (redNames.test(color.trim())) return true;
  const code = /^#([\da-f]{3,8})$/i.exec(color.trim())?.[1];
  const numbers = [...color.matchAll(/-?[\d.]+/g)].map(Number);
  let [hue = 90, saturation = 0, light = 0] = numbers;
  if (/^hsla?\(/i.test(color)) [saturation, light] = [saturation / 100, light / 100];
  else {
    const channels = code ? (code.length < 6 ? [...code].map((one) => one + one) : (code.match(/../g) ?? [])).map((pair) => parseInt(pair, 16)) : /^rgba?\(/i.test(color) ? numbers : [];
    if (channels.length < 3) return false;
    const [r, g, b] = /** @type {[number, number, number]} */ (channels.slice(0, 3).map((value) => value / 255));
    const [most, least] = [Math.max(r, g, b), Math.min(r, g, b)];
    const range = most - least;
    light = (most + least) / 2;
    saturation = range === 0 ? 0 : range / (1 - Math.abs(2 * light - 1));
    hue = range === 0 || most !== r ? 90 : (((g - b) / range) * 60 + 360) % 360;
  }
  return (hue >= 345 || hue <= 12) && saturation >= 0.5 && light >= 0.15 && light <= 0.7;
}

/** Rengi yazılabilen özellikler: `color`, `backgroundColor`, `border-top`, `fill`. */
export const takesColor = (/** @type {string} */ property) => /color$|^(?:background|border|outline|fill|stroke|caret|accent|column-rule|text-decoration|--)/i.test(property);
const isFont = (/** @type {string} */ property) => /^font-?family$/i.test(property);

/**
 * Bir özelliğin değerindeki ham parçalar.
 * @param {string} property
 * @param {string} value
 * @returns {{ index: number, match: string, kind: 'color' | 'measure' | 'easing' | 'font' }[]}
 */
export function rawParts(property, value) {
  // Yasak görünüşün kendi kuralı var; içindeki renk ve ölçü ayrıca söylenmez.
  if (forbiddenStyle(property, value)) return [];
  // Token adları ve adresler değer değildir; yerleri boşlukla tutulur ki sıra numarası kaymasın.
  const text = value.replace(/--[\w-]+|(?<![\w-])token\([^)]*\)|url\([^)]*\)|(["']).*?\1/g, (part) => (isFont(property) ? part : ' '.repeat(part.length)));
  if (isFont(property)) return /^\s*(?:var\(|inherit|initial|unset)/.test(text) ? [] : [{ index: 0, match: value.trim(), kind: 'font' }];
  /** @type {[RegExp, 'color' | 'measure' | 'easing'][]} */
  const patterns = [[hex, 'color'], [colorFunction, 'color'], [measure, 'measure'], [easing, 'easing'], ...(takesColor(property) ? /** @type {[[RegExp, 'color']]} */ ([[named, 'color']]) : [])];
  return patterns.flatMap(([pattern, kind]) => [...text.matchAll(pattern)].map((found) => ({ index: found.index, match: found[0], kind }))).sort((a, b) => a.index - b.index);
}

/** Sayı olarak yazılınca ham ölçü ya da süre olan stil adları. 0 ve 1 serbesttir. */
export const measureKey =
  /^(?:(?:padding|margin|inset)\w*|gap|rowGap|columnGap|border\w*(?:Radius|Width)|outline(?:Width|Offset)|strokeWidth|fontSize|lineHeight|letterSpacing|(?:min|max)?(?:[wW]idth|[hH]eight)|flexBasis|top|left|right|bottom|start|end|\w*[dD]uration|\w*[dD]elay)$/;
/** Katman sırası: iki basamaktan başlayarak token'dan gelir. */
export const isLayer = (/** @type {string} */ property, /** @type {number} */ value) => /^z-?index$/i.test(property) && Math.abs(value) >= 10;

/** Gölge, süzgeç ve kontur. Değeri "yok" olanlar serbesttir. */
const effects = /^(?:box-?shadow|text-?shadow\w*|shadow(?:Color|Offset|Opacity|Radius)|elevation|(?:-?webkit-?)?(?:backdrop-?)?filter|-?webkit-?text-?stroke\S*|mix-?blend-?mode)$/i;
const gradient = /\b(?:repeating-)?(?:linear|radial|conic)-gradient\(/i;

/**
 * Yasak görünüş varsa nasıl anlatılacağı, yoksa `null`.
 * @param {string} property
 * @param {string} value
 */
export function forbiddenStyle(property, value) {
  if (gradient.test(value)) return `Gradients are not part of ${language.name}. Use one flat surface: a surface.* or tone.* token, or <Surface tone="calm">.`;
  if (!effects.test(property) || /^(?:none|normal|0|unset|initial|transparent)$/i.test(value.trim())) return null;
  if (/stroke/i.test(property)) return `Outlined text is not part of ${language.name}. Use a text.* color that reads on the surface.`;
  if (/filter|blend/i.test(property)) return `"${property}" (blur, glass and image effects) is not part of ${language.name}. Use a solid surface.* color; behind a layer use the scrim token.`;
  return `"${property}" is not allowed: ${language.name} has no shadows. Show height with surface color: surface.canvas, surface.default, surface.raised, surface.overlay.`;
}

/**
 * "token-dışı: neden" kaçışı. Aynı ya da bir üst satırda durur; neden yazılmamışsa sayılmaz.
 * @param {readonly string[]} lines
 * @param {number} line 1'den başlar
 */
export const hasReason = (lines, line) => [lines[line - 1], lines[line - 2]].some((text) => /token-dışı:\s*(?:(?!\*\/)[^\s])/u.test(text ?? ''));
export const howToExcuse = 'No token fits? Say why in a comment on this line: "token-dışı: <reason>".';
