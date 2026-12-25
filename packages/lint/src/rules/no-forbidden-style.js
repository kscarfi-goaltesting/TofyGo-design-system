import { language } from '../brand.js';
import { forbiddenStyle, hasReason } from '../values.js';
import { inCounterExample, inStyle, leaves, meta, nameOf, numberOf, textOf } from './shared.js';

/** Gölge, gradyan ve bulanıklık veren hazır parçalar. */
const packages = /^(?:expo-linear-gradient|react-native-linear-gradient|expo-blur|@react-native-community\/blur|react-native-shadow-\d|expo-glass-effect)$/;
const elements = /^(?:(?:linear|radial)Gradient|LinearGradient|RadialGradient|BlurView|feGaussianBlur|feDropShadow|FeGaussianBlur|FeDropShadow)$/;
/** Hazır sınıf adları: `shadow-lg`, `bg-gradient-to-r`, `backdrop-blur`. */
const classes = /(?<![\w-])(?:(?:drop-|text-)?shadow(?:-(?:sm|md|lg|xl|2xl|inner))?|bg-(?:gradient-to|linear|radial|conic)-?[\w-]*|(?:backdrop-)?blur(?:-\w+)?)(?![\w-])/;

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: meta('Gölge, gradyan, cam, bulanıklık ve metin konturu yok. Yükseklik yüzey rengiyle anlatılır.', [
    { type: 'object', properties: { excusable: { type: 'boolean' }, counterExamples: { type: 'array', items: { type: 'string' } } }, additionalProperties: false },
  ]),
  create(context) {
    const { excusable = false, counterExamples = [] } = context.options[0] ?? {};
    const say = (/** @type {any} */ node, /** @type {string} */ message) => {
      if ((excusable && hasReason(context.sourceCode.lines, node.loc.start.line)) || inCounterExample(node, counterExamples)) return;
      context.report({ node, messageId: 'found', data: { message } });
    };
    return {
      Property(/** @type {any} */ node) {
        const property = nameOf(node.key);
        for (const leaf of leaves(node.value)) {
          const value = textOf(leaf) ?? numberOf(leaf);
          // Gölge adları stil dışında da stildir; `filter` ise yalnızca stilin içinde.
          if (!/shadow|elevation|stroke/i.test(property) && !inStyle(node)) continue;
          const message = leaf.type === 'Identifier' && leaf.name === 'undefined' ? null : forbiddenStyle(property, value === null ? '?' : String(value));
          if (message) return say(node, message);
        }
      },
      ImportDeclaration(/** @type {any} */ node) {
        if (packages.test(node.source.value)) say(node, `"${node.source.value}" draws an effect ${language.name} does not use. Use one flat surface color: <Surface tone="calm"> or a surface.* token.`);
      },
      JSXOpeningElement(/** @type {any} */ node) {
        const name = nameOf(node.name);
        if (elements.test(name)) say(node, `<${name}> is not allowed: no gradients, shadows or blur. Use one flat surface color: <Surface tone="calm"> or a surface.* token.`);
      },
      JSXAttribute(/** @type {any} */ node) {
        if (!/^class(?:Name)?$/.test(nameOf(node.name))) return;
        for (const leaf of leaves(node.value)) {
          const found = classes.exec(textOf(leaf) ?? '');
          if (found) say(leaf, `Class "${found[0]}" adds a shadow, gradient or blur. Show height with surface color instead: surface.default, surface.raised, surface.overlay.`);
        }
      },
    };
  },
};
