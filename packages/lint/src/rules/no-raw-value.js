import { hasReason, howToExcuse, isLayer, measureKey, rawParts } from '../values.js';
import { tokenFor } from '../tokens.js';
import { bare, inCounterExample, inStyle, leaves, nameOf, numberOf, textOf } from './shared.js';

const colorProp = /^(?:fill|stroke|color|stopColor|floodColor|\w+Color)$/;
/** Adres ve kimlik: `href="#fade"` bir renk değildir. */
const address = /^(?:href|to|id|htmlFor|xlinkHref|aria-\w+)$/;
const curves = /^Easing\.(?:ease|quad|cubic|poly|sin|circle|exp|elastic|back|bounce|in|out|inOut)$/;

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: { description: 'Renk, ölçü, süre, eğri ve yazı tipi token’dan gelir; elle yazılmaz.' },
    messages: {
      color: 'Raw color "{{ value }}". {{ fix }} {{ excuse }}',
      measure: 'Raw size or duration "{{ value }}". {{ fix }} {{ excuse }}',
      easing: 'Raw easing "{{ value }}". {{ fix }} {{ excuse }}',
      font: 'Raw font "{{ value }}". {{ fix }} {{ excuse }}',
      layer: 'Raw stacking order "{{ value }}". Use a layer.* token: var(--tg-layer-overlay) on web, t.layer.overlay in React Native. {{ excuse }}',
    },
    schema: [
      {
        type: 'object',
        properties: {
          /** Stil olmayan nesneler ve zamanlayıcı süreleri de okunur. Bileşen kodu içindir. */
          everywhere: { type: 'boolean' },
          counterExamples: { type: 'array', items: { type: 'string' } },
        },
        additionalProperties: false,
      },
    ],
  },
  create(context) {
    const { everywhere = false, counterExamples = [] } = context.options[0] ?? {};
    const lines = context.sourceCode.lines;
    const seen = new Set();
    const say = (/** @type {any} */ node, /** @type {string} */ property, /** @type {string} */ value, /** @type {'color' | 'measure' | 'easing' | 'font' | 'layer'} */ kind) => {
      if (seen.has(node) || hasReason(lines, node.loc.start.line) || inCounterExample(node, counterExamples)) return;
      seen.add(node);
      context.report({ node, messageId: kind, data: { value, fix: kind === 'layer' ? '' : tokenFor(property, value, kind), excuse: howToExcuse } });
    };
    const check = (/** @type {string} */ property, /** @type {any} */ node) => {
      const number = numberOf(node);
      if (number !== null) {
        if (isLayer(property, number)) say(node, property, String(number), 'layer');
        else if (measureKey.test(property) && Math.abs(number) > 1) say(node, property, String(number), 'measure');
        return;
      }
      const text = textOf(node);
      const [first] = text ? rawParts(property, text) : [];
      if (first) say(node, property, first.match, first.kind);
    };
    return {
      Property(/** @type {any} */ node) {
        const property = nameOf(node.key);
        if (!property || !(inStyle(node) || (everywhere && measureKey.test(property)))) return;
        for (const leaf of leaves(node.value)) if (leaf.type !== 'ObjectExpression') check(property, leaf);
      },
      JSXAttribute(/** @type {any} */ node) {
        const property = nameOf(node.name);
        if (colorProp.test(property)) for (const leaf of leaves(node.value)) check(property, leaf);
        // Web'de `style` metin alamaz ama kopyalanan HTML'de gelir.
        if (property === 'style') for (const [, name, value] of (textOf(node.value) ?? '').matchAll(/([\w-]+)\s*:\s*([^;]+)/g)) for (const part of rawParts(name, value).slice(0, 1)) say(node.value, name, part.match, part.kind);
      },
      Literal(/** @type {any} */ node) {
        // Stil dışındaki renk kodu: `const purple = '#8350DA'`.
        if (typeof node.value !== 'string' || !/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(node.value)) return;
        if (node.parent.type === 'JSXAttribute' && address.test(nameOf(node.parent.name))) return;
        say(node, '', node.value, 'color');
      },
      CallExpression(/** @type {any} */ node) {
        const callee = nameOf(node.callee);
        const numbers = node.arguments.map(bare).map(numberOf);
        if (/^(?:Easing\.bezier(?:Fn)?|cubicBezier)$/.test(callee) && numbers.some((/** @type {number | null} */ value) => value !== null)) say(node, '', callee, 'easing');
        if (callee === 'withDelay' && (numbers[0] ?? 0) > 1) say(node.arguments[0], 'delay', String(numbers[0]), 'measure');
        if (everywhere && /(?:^|\.)set(?:Timeout|Interval)$/.test(callee) && (numbers[1] ?? 0) >= 10) say(node.arguments[1], 'delay', String(numbers[1]), 'measure');
      },
      MemberExpression(/** @type {any} */ node) {
        const name = nameOf(node);
        if (curves.test(name) && node.parent.type !== 'MemberExpression') say(node, '', name, 'easing');
      },
    };
  },
};
