/** @typedef {any} Node ESLint düğümü. TypeScript ve JSX düğümleri ESTree tiplerinde yoktur. */

/** Özelliğin, prop'un ya da değişkenin adı: `padding`, `'aria-label'`, `t.space`. Hesaplanan adda boş döner. @returns {string} */
export function nameOf(/** @type {Node} */ node) {
  if (!node) return '';
  if (node.type === 'Identifier' || node.type === 'JSXIdentifier') return node.name;
  if (node.type === 'Literal') return String(node.value);
  if (node.type === 'JSXNamespacedName') return `${node.namespace.name}:${node.name.name}`;
  if (node.type === 'MemberExpression' && !node.computed) return `${nameOf(node.object)}.${nameOf(node.property)}`;
  if (node.type === 'JSXMemberExpression') return `${nameOf(node.object)}.${nameOf(node.property)}`;
  return '';
}

/** `as const`, `satisfies` ve parantez değeri değiştirmez. */
export const bare = (/** @type {Node} */ node) => {
  let inner = node;
  while (inner && /^(TSAsExpression|TSSatisfiesExpression|TSNonNullExpression|ChainExpression)$/.test(inner.type)) inner = inner.expression;
  return inner;
};

/** Bir değerin alabileceği hâller: `a ? 4 : 8`, `on && '#fff'`. @returns {Node[]} */
export function leaves(/** @type {Node} */ node) {
  const value = bare(node);
  if (!value) return [];
  if (value.type === 'ConditionalExpression') return [...leaves(value.consequent), ...leaves(value.alternate)];
  if (value.type === 'LogicalExpression') return [...leaves(value.left), ...leaves(value.right)];
  if (value.type === 'ArrayExpression') return value.elements.flatMap(leaves);
  if (value.type === 'JSXExpressionContainer') return leaves(value.expression);
  return [value];
}

/** Yazılı metin. Şablonda değişken parçalar bir kelime sayılır. @returns {string | null} */
export function textOf(/** @type {Node} */ node) {
  if (node?.type === 'Literal' && typeof node.value === 'string') return node.value;
  if (node?.type === 'TemplateLiteral') return node.quasis.map((/** @type {Node} */ quasi) => quasi.value.cooked ?? '').join('x');
  return null;
}
/** @returns {number | null} */
export function numberOf(/** @type {Node} */ node) {
  if (node?.type === 'Literal' && typeof node.value === 'number') return node.value;
  if (node?.type === 'UnaryExpression' && node.operator === '-' && node.argument.type === 'Literal' && typeof node.argument.value === 'number') return -node.argument.value;
  return null;
}

const styleMaker = /^(StyleSheet\.create|createStyles|fromTokens|makeStyles|useAnimatedStyle|cssInterop|css|animate|\w+\.animate|withTiming|withSpring|withDelay|withSequence|withRepeat)$/;
const styleType = /(CSSProperties|ViewStyle|TextStyle|ImageStyle)\b/;

/** Nesne bir stilin içinde mi: `style` prop'u, StyleSheet.create, createStyles, stil tipli ya da "styles" adlı değişken. */
export function inStyle(/** @type {Node} */ node) {
  for (let child = node, parent = node.parent; parent; child = parent, parent = parent.parent) {
    if (parent.type === 'JSXAttribute') return /style$/i.test(nameOf(parent.name));
    if (parent.type === 'JSXElement' || parent.type === 'JSXFragment') return false;
    if (parent.type === 'CallExpression' && parent.callee !== child) return styleMaker.test(nameOf(parent.callee));
    if (parent.type === 'VariableDeclarator') return /styles?$/i.test(nameOf(parent.id)) || styleType.test(typeText(parent.id.typeAnnotation));
    if (/^TS(As|Satisfies)Expression$/.test(parent.type) && styleType.test(typeText(parent.typeAnnotation))) return true;
    if (/^(FunctionDeclaration|Program|ClassBody)$/.test(parent.type)) return false;
  }
  return false;
}
/** Tipin içindeki adlar: `Record<string, React.CSSProperties>`. @returns {string} */
function typeText(/** @type {Node} */ node) {
  if (!node) return '';
  if (node.type === 'TSTypeAnnotation') return typeText(node.typeAnnotation);
  if (node.type === 'TSTypeReference') return `${node.typeName.name ?? node.typeName.right?.name} ${(node.typeArguments?.params ?? []).map(typeText).join(' ')}`;
  if (node.type === 'TSArrayType') return typeText(node.elementType);
  return '';
}

/** JSX etiketinin adı: `Button`, `Animated.View`. */
export const tagOf = (/** @type {Node} */ element) => (element?.type === 'JSXElement' ? nameOf(element.openingElement.name) : '');
/** @returns {Node | undefined} */
export const attribute = (/** @type {Node} */ element, /** @type {string} */ name) => element.openingElement.attributes.find((/** @type {Node} */ item) => item.type === 'JSXAttribute' && nameOf(item.name) === name);
/** Prop'un yazılı değeri. Hesaplanıyorsa `null`, prop yoksa `undefined`. */
export function written(/** @type {Node} */ element, /** @type {string} */ name) {
  const found = attribute(element, name);
  return found && textOf(bare(found.value?.type === 'JSXExpressionContainer' ? found.value.expression : found.value));
}

/** Belgede "yanlış" diye çizilen örnek: `X.rules.tsx` içindeki `dont`. Yalnızca bu depoda atlanır. */
export function inCounterExample(/** @type {Node} */ node, /** @type {string[]} */ names) {
  for (let parent = node; names.length && parent; parent = parent.parent) if (parent.type === 'Property' && names.includes(nameOf(parent.key))) return true;
  return false;
}

/** @param {string} description @param {object[]} [schema] */
export const meta = (description, schema = []) => ({ type: /** @type {const} */ ('problem'), docs: { description }, schema, messages: { found: '{{ message }}' } });
