import { forbiddenMotion, unknownKeyframe } from '../motion.js';
import { inCounterExample, leaves, meta, nameOf, numberOf, textOf } from './shared.js';

const inReanimated = 'Use react-native-reanimated, which runs on the UI thread: animate([rise(t.offset.enter), t.motion.open]) or transition(t.motion.state, "opacity") from @tofygo/react-native.';

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: meta('Yalnızca `transform` ve `opacity` canlanır; hareket JavaScript iş parçacığında çalışmaz (karar 0005).', [
    { type: 'object', properties: { counterExamples: { type: 'array', items: { type: 'string' } } }, additionalProperties: false },
  ]),
  create(context) {
    const { counterExamples = [] } = context.options[0] ?? {};
    const say = (/** @type {any} */ node, /** @type {string} */ message) => inCounterExample(node, counterExamples) || context.report({ node, messageId: 'found', data: { message } });
    /** Anahtar kare nesnesi: `{ from: { opacity: 0 } }` ya da `[{ height: 0 }]`. */
    const keyframes = (/** @type {any} */ node, nested = true) => {
      for (const frame of leaves(node)) {
        if (frame.type !== 'ObjectExpression') continue;
        for (const property of frame.properties) {
          if (property.type !== 'Property') continue;
          if (nested && property.value.type === 'ObjectExpression') keyframes(property.value, false);
          else {
            const message = unknownKeyframe(nameOf(property.key));
            if (message) say(property, message);
          }
        }
      }
    };
    return {
      ImportDeclaration(/** @type {any} */ node) {
        if (node.source.value !== 'react-native') return;
        for (const item of node.specifiers) if (/^(?:Animated|LayoutAnimation)$/.test(item.imported?.name)) say(item, `${item.imported.name} from react-native runs on the JavaScript thread and drops frames. ${inReanimated}`);
      },
      Property(/** @type {any} */ node) {
        const property = nameOf(node.key);
        if (property === 'useNativeDriver' && node.value.value === false) return say(node, `useNativeDriver: false moves on the JavaScript thread. ${inReanimated}`);
        if (property === 'transition' || property === 'transitionProperty')
          for (const leaf of leaves(node.value)) {
            const text = textOf(leaf);
            const message = text !== null && forbiddenMotion(property === 'transition' ? 'transition' : 'transition-property', text);
            if (message) say(leaf, message);
          }
        if (property === 'animationName') keyframes(node.value);
      },
      CallExpression(/** @type {any} */ node) {
        const callee = nameOf(node.callee);
        const [first, second] = node.arguments;
        // Web'de `element.animate(kareler)`.
        if (/\.animate$/.test(callee)) keyframes(first, false);
        // Native'de her kare hesaplanan stil: genişlik ve renk değil, `transform` ve `opacity`.
        if (callee === 'useAnimatedStyle' && first?.type === 'ArrowFunctionExpression') {
          const body = first.body.type === 'BlockStatement' ? first.body.body.find((/** @type {any} */ line) => line.type === 'ReturnStatement')?.argument : first.body;
          keyframes(body, false);
        }
        if (/^(?:window\.)?setInterval$/.test(callee) && numberOf(second) !== null && /** @type {number} */ (numberOf(second)) < 100) say(node, `A timer this fast moves things from the JavaScript thread. On web use a CSS transition with var(--tg-motion-…). In React Native: ${inReanimated}`);
        // Kendini yeniden çağıran kare döngüsü.
        if (/^(?:window\.)?requestAnimationFrame$/.test(callee) && first?.type === 'Identifier') {
          for (let parent = node.parent; parent; parent = parent.parent) {
            const own = parent.type === 'FunctionDeclaration' ? nameOf(parent.id) : /Function/.test(parent.type) && parent.parent.type === 'VariableDeclarator' ? nameOf(parent.parent.id) : '';
            if (own === first.name) return say(node, `This loop moves things frame by frame from JavaScript. On web use a CSS transition or keyframes with var(--tg-motion-…). In React Native: ${inReanimated}`);
          }
        }
      },
    };
  },
};
