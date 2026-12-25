import { attribute, bare as unwrap, inCounterExample, leaves, meta, nameOf, tagOf, textOf, written } from './shared.js';

/** Ne sileceğini söylemeyen sözler. */
const bare = /^(?:delete|remove|erase|clear|yes|ok|okay|confirm|continue|go on|sil|kaldır|temizle|evet|tamam|onayla|devam)[.!?]?$/i;
/** Kendi kırmızı butonu olabilen ayrı katmanlar. */
const layers = /^(?:Dialog|AlertDialog|Sheet|Popover)$/;
const buttons = /^(?:Button|IconButton)$/;

/** @typedef {any} Node */

/** Prop'un alabileceği metinler: `label="Delete"`, `label={busy ? 'Deleting' : 'Delete'}`. @returns {(string | null)[]} */
const wordsOf = (/** @type {Node} */ element, /** @type {string} */ name) => leaves(attribute(element, name)?.value).map(textOf);
/** Etiketler arasındaki yazı: `Delete`, `{'Delete'}`, `Delete {name}`. Hesaplanan parça ne silineceğini söylüyor sayılır. @returns {(string | null)[]} */
function childWords(/** @type {Node} */ element) {
  const parts = element.children.filter((/** @type {Node} */ child) => child.type !== 'JSXText' || child.value.trim());
  const [only] = parts;
  if (parts.length === 1) return only.type === 'JSXText' ? [only.value.trim()] : only.type === 'JSXExpressionContainer' ? leaves(only).map(textOf) : [];
  const words = parts.map((/** @type {Node} */ child) => (child.type === 'JSXText' ? child.value : child.type === 'JSXExpressionContainer' ? textOf(unwrap(child.expression)) : null));
  return words.includes(null) ? [] : [words.join('').trim()];
}

/** Butonun bağlı olduğu koşullar: `a ? <Button/> : …`, `a && <Button/>`. */
function conditions(/** @type {Node} */ node, /** @type {Node} */ screen, /** @type {(node: Node) => string} */ source) {
  const found = [];
  for (let child = node, parent = node.parent; parent && child !== screen; child = parent, parent = parent.parent) {
    if (parent.type === 'ConditionalExpression' && child !== parent.test) found.push({ test: parent.test, holds: child === parent.consequent });
    if (parent.type === 'LogicalExpression' && parent.operator === '&&' && child === parent.right) found.push({ test: parent.left, holds: true });
  }
  return found.map(({ test, holds }) => {
    const [inner, yes] = test.type === 'UnaryExpression' && test.operator === '!' ? [test.argument, !holds] : [test, holds];
    const equal = inner.type === 'BinaryExpression' && inner.operator === '===' ? [source(inner.left), source(inner.right)] : undefined;
    return { text: source(inner), yes, equal };
  });
}
/** İki koşul aynı anda doğru olamaz mı: `a` ile `!a`, `step === 1` ile `step === 2`. */
const apart = (/** @type {ReturnType<typeof conditions>} */ one, /** @type {ReturnType<typeof conditions>} */ two) =>
  one.some((a) => two.some((b) => (a.text === b.text ? a.yes !== b.yes : Boolean(a.yes && b.yes && a.equal && b.equal && a.equal[0] === b.equal[0] && a.equal[1] !== b.equal[1]))));

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: meta('Kırmızı buton ne sileceğini söyler, ikonu vardır ve ekranda tektir.', [{ type: 'object', properties: { counterExamples: { type: 'array', items: { type: 'string' } } }, additionalProperties: false }]),
  create(context) {
    const { counterExamples = [] } = context.options[0] ?? {};
    const source = (/** @type {Node} */ node) => context.sourceCode.getText(node);
    /** @type {Map<Node, { node: Node, when: ReturnType<typeof conditions> }[]>} */
    const screens = new Map();
    const say = (/** @type {Node} */ node, /** @type {string} */ message) => context.report({ node: node.openingElement, messageId: 'found', data: { message } });
    return {
      JSXElement(/** @type {Node} */ node) {
        const tag = tagOf(node);
        const red = buttons.test(tag) && written(node, 'variant') === 'danger';
        if ((!red && tag !== 'AlertDialog' && !(tag === 'Link' && written(node, 'tone') === 'danger')) || inCounterExample(node, counterExamples)) return;
        if (tag === 'IconButton') return say(node, 'A red icon does not say what goes away. Use a Button with words, or put the action in a menu with tone="danger".');
        const words = tag === 'AlertDialog' ? wordsOf(node, 'confirmLabel') : childWords(node);
        const empty = words.find((text) => text && bare.test(text));
        if (empty) say(node, `"${empty}" does not say what ${tag === 'AlertDialog' ? 'happens' : 'goes away'}. Name it: "Delete class 4B".`);
        if (!red) return;
        if (!attribute(node, 'icon')) say(node, 'Red alone says nothing. Show an icon beside the words, such as icon={TrashIcon}.');
        let screen = node;
        for (let parent = node.parent; parent; parent = parent.parent) {
          if (parent.type === 'JSXElement' || parent.type === 'JSXFragment') screen = parent;
          if (layers.test(tagOf(parent))) break;
          if (/Function/.test(parent.type)) {
            if (parent.parent?.type === 'CallExpression' && /\.(?:map|flatMap)$/.test(nameOf(unwrap(parent.parent.callee)))) return say(node, 'This red button repeats in every row. Keep rows quiet: put the action in a menu with tone="danger", or use a Link with tone="danger".');
            break;
          }
        }
        screens.set(screen, [...(screens.get(screen) ?? []), { node, when: conditions(node, screen, source) }]);
      },
      'Program:exit'() {
        for (const own of screens.values())
          own.forEach(({ node, when }, index) => {
            if (own.slice(0, index).some((other) => !apart(when, other.when))) say(node, 'This screen already has a red button. Keep one; put the others in a menu with tone="danger", or use a Link with tone="danger".');
          });
      },
    };
  },
};
