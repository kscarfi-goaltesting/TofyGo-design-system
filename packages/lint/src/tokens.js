// Token adlarını derlenmiş listeden okur: packages/tokens/dist/meta.json
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { nearest } from './nearest.js';
import { isRed } from './values.js';

/** @typedef {{ id: string, type: string, layer: 'ref' | 'semantic' | 'component', css?: string, js: string, value: string | Record<string, string>, description?: string }} Token */

/** @type {Token[]} */
export const tokens = JSON.parse(readFileSync(createRequire(import.meta.url).resolve('@ds/tokens/meta.json'), 'utf8'));

/** Bileşenlerin okuduğu, token olmayan değişkenler. Uygulama bunlara değer verebilir. */
const settings = ['--ds-screen-height', '--ds-inset', '--ds-bar-width', '--ds-bar-side', '--ds-pinned', '--ds-strip', '--ds-strip-room', '--ds-ground', '--ds-safe-top', '--ds-safe-right', '--ds-safe-bottom', '--ds-safe-left'];
const variables = new Set([...tokens.flatMap((token) => (token.css ? [token.css] : [])), ...settings]);
const ids = new Set(tokens.map((token) => token.id));

/** `space.2xl` → `t.space['2xl']` */
const nativePath = (/** @type {string} */ js) => `t.${js}`.replace(/\.(\d\w*)/g, "['$1']");
const suggest = (/** @type {string[]} */ names) => (names.length ? ` Closest: ${names.join(', ')}.` : '');

/**
 * Metindeki bilinmeyen token adları: `var(--ds-…)` ve derleme sırasında okunan `token(…)`.
 * @param {string} text
 * @returns {{ index: number, match: string, message: string }[]}
 */
export function unknownTokens(text) {
  const found = [];
  for (const { 0: match, index } of text.matchAll(/--ds-[\w-]*/g)) {
    if (variables.has(match)) continue;
    // `--ds-type-${size}`: ad derlenirken bilinmez, başı doğruysa yeter.
    if (match.endsWith('-') && [...variables].some((name) => name.startsWith(match))) continue;
    const message = match.startsWith('--ds-ref-')
      ? `"${match}" is a raw token and is not in the CSS. Use a semantic token instead, such as var(--ds-text-default) or var(--ds-space-md).`
      : `"${match}" is not a design token.${suggest(nearest(match, variables))}`;
    found.push({ index, match, message });
  }
  for (const { 0: match, 1: id, index } of text.matchAll(/(?<![\w-])token\(([\w.-]+)\)/g)) if (!ids.has(id)) found.push({ index, match, message: `"${id}" is not a design token.${suggest(nearest(id, ids))}` });
  return found;
}

/** Özelliğe uyan token aileleri. İlk uyan satır geçerlidir. */
const families = /** @type {[RegExp, string][]} */ ([
  [/radius/i, 'radius.'],
  [/(border|outline).*(width)|stroke-?width/i, 'line-width.'],
  [/(border|outline).*color|^border|^outline/i, 'border.'],
  [/background|^fill$/i, 'surface.|fill.|tone.'],
  [/^(color|tint-?color|text)/i, 'text.|icon.'],
  [/duration|delay|transition|animation/i, 'motion.|delay.'],
  [/^(min-?|max-?)?(width|height|inline-?size|block-?size)|flex-?basis/i, 'size.'],
  [/padding|margin|gap|inset|top|left|right|bottom|start|end/i, 'space.'],
]);

const examples = /** @type {Record<string, string>} */ ({ 'radius.': 'radius.card', 'line-width.': 'line-width.control', 'border.': 'border.control', 'surface.': 'surface.default', 'fill.': 'fill.primary.default', 'text.': 'text.default', 'motion.': 'motion.open', 'size.': 'size.control.md', 'space.': 'space.md' });
const cssNames = /** @type {Record<string, string>} */ ({ white: '#ffffff' });

/**
 * Yazılan ham değerin token karşılığı. Değer bir token'a eşitse onun adı, değilse aynı işi gören aile.
 * @param {string} property
 * @param {string} value
 * @param {'color' | 'measure' | 'easing' | 'font'} kind
 * @param {boolean} [css] CSS dosyasında native yazımı söylenmez
 */
export function tokenFor(property, value, kind, css = false) {
  const both = (/** @type {Token | undefined} */ token) => `var(${token?.css})${css ? '' : ` on web, ${nativePath(token?.js ?? '')} in React Native`}`;
  const named = (/** @type {string} */ id) => both(tokens.find((token) => token.id === id));
  if (kind === 'font' || /^(?:font$|font-?size|line-?height)/i.test(property)) return `Use a whole type token, as ${css ? '"font: var(--ds-type-body)"' : 'font: var(--ds-type-body) on web, t.type.body in React Native'}, or the Text and Heading components.`;
  if (kind === 'easing') return `Use a motion token, which carries its own curve: ${named('motion.open')}.`;
  if (kind === 'color' && isRed(value)) {
    const part = /border|outline|stroke/i.test(property) ? 'border.danger' : /^(?:color|tint-?color|text)/i.test(property) ? 'text.danger' : 'fill.danger.default';
    return `Red is the danger role and only adults see it, with an icon and words. Use ${part}: ${named(part)}. A child's miss is not-yet.`;
  }
  const prefixes = (families.find(([pattern]) => pattern.test(property))?.[1] ?? (kind === 'color' ? 'fill.|surface.|text.' : 'space.|size.')).split('|');
  const lower = value.toLowerCase();
  const written = (cssNames[lower] ?? lower).replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3').replace(/^-/, '');
  const same = tokens.filter((token) => {
    if (token.layer !== 'semantic' || !token.css || !prefixes.some((prefix) => token.id.startsWith(prefix))) return false;
    const light = typeof token.value === 'string' ? token.value : (token.value['light'] ?? token.value['child'] ?? '');
    return light === written || light.replace(' ', '') === written || light === `${written} px` || light.startsWith(`${written.replace(/ms$/, '')} ms`);
  });
  const best = same.find(({ id }) => id.includes('primary')) ?? same.find(({ id }) => id.endsWith('default')) ?? same[0];
  if (best) return `Use ${best.id}: ${both(best)}.`;
  return `Use a ${prefixes.map((prefix) => `${prefix}*`).join(', ').replace(/, ([^,]*)$/, ' or $1')} token, for example ${named(examples[prefixes[0] ?? ''] ?? 'space.md')}.`;
}
