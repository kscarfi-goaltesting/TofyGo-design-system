import { attribute, inCounterExample, meta, tagOf, written } from './shared.js';

/** Ne sileceğini söylemeyen sözler. */
const bare = /^(?:delete|remove|erase|clear|yes|ok|okay|confirm|continue|go on|sil|kaldır|temizle|evet|tamam|onayla|devam)[.!?]?$/i;
/** Kendi kırmızı butonu olabilen ayrı katmanlar. */
const layers = /^(?:Dialog|Sheet|Popover)$/;

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: meta('Kırmızı buton ne sileceğini söyler, ikonu vardır ve ekranda tektir.', [{ type: 'object', properties: { counterExamples: { type: 'array', items: { type: 'string' } } }, additionalProperties: false }]),
  create(context) {
    const { counterExamples = [] } = context.options[0] ?? {};
    /** @type {Map<any, any[]>} */
    const screens = new Map();
    const say = (/** @type {any} */ node, /** @type {string} */ message) => context.report({ node: node.openingElement, messageId: 'found', data: { message } });
    return {
      JSXElement(/** @type {any} */ node) {
        if (tagOf(node) !== 'Button' || written(node, 'variant') !== 'danger' || inCounterExample(node, counterExamples)) return;
        if (!attribute(node, 'icon')) say(node, 'Red alone says nothing. Show an icon beside the words, such as icon={TrashIcon}.');
        const words = node.children.every((/** @type {any} */ child) => child.type === 'JSXText') ? node.children.map((/** @type {any} */ child) => child.value).join('').trim() : '';
        if (bare.test(words)) say(node, `"${words}" does not say what goes away. Name it: "Delete class 4B".`);
        let screen = node;
        for (let parent = node.parent; parent; parent = parent.parent) {
          if (/^(ConditionalExpression|LogicalExpression)$/.test(parent.type)) return;
          if (parent.type === 'JSXElement' || parent.type === 'JSXFragment') screen = parent;
          if (layers.test(tagOf(parent)) || /Function/.test(parent.type)) break;
        }
        screens.set(screen, [...(screens.get(screen) ?? []), node]);
      },
      'Program:exit'() {
        for (const buttons of screens.values()) for (const extra of buttons.slice(1)) say(extra, 'This screen already has a red button. Keep one; put the others in a menu with tone="danger", or use a Link with tone="danger".');
      },
    };
  },
};
