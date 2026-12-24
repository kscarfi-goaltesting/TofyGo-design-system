import { attribute, inCounterExample, meta, tagOf, written } from './shared.js';

/** Kendi ana butonu olabilen ayrı katmanlar. */
const layers = /^(?:Dialog|Sheet|Popover)$/;

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: meta('Ekranda tek ana buton olur, o da altta durur.', [{ type: 'object', properties: { counterExamples: { type: 'array', items: { type: 'string' } } }, additionalProperties: false }]),
  create(context) {
    const { counterExamples = [] } = context.options[0] ?? {};
    /** @type {Map<any, any[]>} */
    const screens = new Map();
    return {
      JSXElement(/** @type {any} */ node) {
        // `variant={…}` hesaplanıyorsa hangi buton olduğu bilinmez.
        const primary = tagOf(node) === 'FeedbackBar' || (tagOf(node) === 'Button' && (!attribute(node, 'variant') || written(node, 'variant') === 'primary'));
        if (!primary || inCounterExample(node, counterExamples)) return;
        let screen = node;
        for (let parent = node.parent; parent; parent = parent.parent) {
          if (/^(ConditionalExpression|LogicalExpression)$/.test(parent.type)) return;
          if (parent.type === 'JSXElement' || parent.type === 'JSXFragment') screen = parent;
          if (layers.test(tagOf(parent)) || /Function/.test(parent.type)) break;
        }
        screens.set(screen, [...(screens.get(screen) ?? []), node]);
      },
      'Program:exit'() {
        for (const buttons of screens.values())
          for (const extra of buttons.slice(1))
            context.report({
              node: extra.openingElement,
              messageId: 'found',
              data: { message: 'This screen already has a primary button. Keep one, at the bottom; give this one variant="secondary" or variant="quiet".' },
            });
      },
    };
  },
};
