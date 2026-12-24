// Neyin canlanabileceği. CSS ve TypeScript kuralları aynı listeyi okur.
import { tokens } from './tokens.js';

const allowed = /^(?:transform|opacity|translate|rotate|scale)$/;
/** Canlanmaz, geçişin sonunda bir kez değişir: kapanan panel hareketi bitene kadar görünür kalır. */
const discrete = /^(?:display|overlay|visibility)$/;
const settling = new Set(tokens.filter((token) => token.type === 'transition' && / settle\b/.test(String(token.value))).map((token) => token.css));
const why = 'Only transform and opacity may move.';
/** @type {Record<string, string>} */
const instead = {
  height: 'Reveal the content with opacity and translateY; Collapsible and Accordion already do it.',
  width: 'Move the full-size bar with translateX inside a clipped track, as ProgressBar does.',
  color: 'Fade a second layer in with opacity.',
  position: 'Use transform: translate().',
};
const kindOf = (/** @type {string} */ property) =>
  /height|block-size/i.test(property) ? 'height' : /width|inline-size/i.test(property) ? 'width' : /color|background|fill|stroke|border/i.test(property) ? 'color' : 'position';
const refuse = (/** @type {string} */ property) => `"${property}" must not be animated. ${why} ${instead[kindOf(property)]}`;

/** Virgülle ayrılmış parçalar; parantez içindeki virgül ayırmaz. */
const split = (/** @type {string} */ value) => value.split(/,(?![^(]*\))/).map((part) => part.trim());

/**
 * `transition` ya da `transition-property` değerindeki sorun.
 * @param {string} property
 * @param {string} value
 * @returns {string | null}
 */
export function forbiddenMotion(property, value) {
  for (const part of split(value)) {
    if (/^(?:none|inherit|initial|unset|revert)?$/.test(part)) continue;
    const [first = ''] = part.split(/\s+/);
    const named = /^-?[a-z][\w-]*$/i.test(first) && !/^(?:ease|linear|step)/.test(first) ? first : 'all';
    if (named === 'all') return `Name what moves: "${part}" animates every property. ${why} Write "opacity var(--tg-motion-fade)" or "transform var(--tg-motion-open)".`;
    if (!allowed.test(named) && !discrete.test(named)) return refuse(named);
    const token = /var\((--[\w-]+)/.exec(part)?.[1];
    if (property === 'transition' && named === 'opacity' && token && settling.has(token)) return `"${token}" uses the settle curve, which overshoots; opacity would blink. Use var(--tg-motion-fade) for opacity.`;
  }
  return null;
}

/** Anahtar karedeki sorun. Eğri, dolgu ve sıra özellikleri hareket değildir. @returns {string | null} */
export function unknownKeyframe(/** @type {string} */ property) {
  if (!property || allowed.test(property) || discrete.test(property) || /^(?:animation-?timing-?function|easing|offset|composite|zIndex|z-index|content|--.*)$/i.test(property)) return null;
  return refuse(property);
}
