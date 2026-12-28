import { attribute, bare, inCounterExample, meta, tagOf } from './shared.js';

/** Zeminine dev iz basabilen parçalar. */
const grounds = /^(?:Surface|SafeAreaScreen)$/;
/** Yan yana dizilen parçalar: içlerindeki iz ekranda çoğalır. */
const repeats = /^(?:Card|SelectableCard|Grid|List|ListItem|Carousel)$/;

/** İz istenmiş mi? `emblem={undefined}` istemez, `emblem={wide ? 'top-right' : undefined}` ister. */
const wears = (/** @type {any} */ element) => {
  const found = attribute(element, 'emblem');
  const value = bare(found?.value?.type === 'JSXExpressionContainer' ? found.value.expression : found?.value);
  return Boolean(found) && !(value?.type === 'Identifier' && value.name === 'undefined') && !(value?.type === 'Literal' && !value.value);
};

/** İçinde durduğu parça ekranda çoğalıyor mu: `cards.map(…)` ya da bir kart, bir liste. */
const repeated = (/** @type {any} */ node) => {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (repeats.test(tagOf(parent))) return true;
    if (parent.type === 'CallExpression' && parent.callee.property?.name === 'map') return true;
    if (parent.type === 'FunctionDeclaration') return false;
  }
  return false;
};

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: meta('Dev iz yalnızca kapaktadır, tekrar etmez.', [{ type: 'object', properties: { counterExamples: { type: 'array', items: { type: 'string' } } }, additionalProperties: false }]),
  create(context) {
    const { counterExamples = [] } = context.options[0] ?? {};
    let covers = 0;
    return {
      JSXElement(/** @type {any} */ node) {
        if (!grounds.test(tagOf(node)) || !wears(node) || inCounterExample(node, counterExamples)) return;
        covers += 1;
        if (repeated(node)) context.report({ node: node.openingElement, messageId: 'found', data: { message: 'A repeated part must not carry the giant emblem: it turns into wallpaper. Keep `emblem` on the cover of the app; use a plain `tone` here.' } });
        else if (covers > 1) context.report({ node: node.openingElement, messageId: 'found', data: { message: 'This file already has a giant emblem. Keep `emblem` on the cover of the app; use a plain `tone` here.' } });
      },
    };
  },
};
