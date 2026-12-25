// Stylelint eklentisi ve iki hazır ayar: `recommended` uygulamalar, `system` bu depo için.
import stylelint from 'stylelint';
import { forbiddenMotion, unknownKeyframe } from './motion.js';
import { named, space } from './space.js';
import { unknownTokens, tokenFor } from './tokens.js';
import { forbiddenStyle, hasReason, howToExcuse, isLayer, rawParts } from './values.js';

const inside = (/** @type {any} */ node, /** @type {RegExp} */ name) => {
  for (let parent = node.parent; parent; parent = parent.parent) if (parent.type === 'atrule' && name.test(parent.name)) return true;
  return false;
};

/**
 * @param {string} name
 * @param {string} description
 * @param {(root: any, say: (node: any, message: string, word?: string) => void, options: { excusable?: boolean }) => void} check
 */
function rule(name, description, check) {
  const ruleName = `${space}/${name}`;
  const messages = stylelint.utils.ruleMessages(ruleName, { found: (/** @type {string} */ message) => message });
  /** @type {any} */
  const run = (/** @type {boolean} */ primary, /** @type {{ excusable?: boolean }} */ options = {}) => (/** @type {any} */ root, /** @type {any} */ result) => {
    if (primary) check(root, (node, message, word) => stylelint.utils.report({ ruleName, result, node, message: messages.found(message), ...(word ? { word } : {}) }), options);
  };
  run.ruleName = ruleName;
  run.messages = messages;
  run.meta = { description };
  return stylelint.createPlugin(ruleName, run);
}
const linesOf = (/** @type {any} */ root) => (root.source?.input.css ?? '').split('\n');

export default [
  rule('no-raw-value', 'Renk, ölçü, süre, eğri ve yazı tipi token’dan gelir.', (root, say) => {
    const lines = linesOf(root);
    const names = { color: 'Raw color', measure: 'Raw size or duration', easing: 'Raw easing', font: 'Raw font' };
    // Dosyanın kendisi bir font tanımlıyorsa adı orada yazılır.
    root.walkDecls((/** @type {any} */ node) => {
      if (inside(node, /^font-face$/)) return;
      if (isLayer(node.prop, Number(node.value)) && !hasReason(lines, node.source.start.line)) say(node, `Raw stacking order "${node.value}". Use a layer.* token such as var(--ds-layer-overlay). ${howToExcuse}`, node.value);
      for (const { index, match, kind } of rawParts(node.prop, node.value)) {
        const line = node.source.start.line + (node.value.slice(0, index).match(/\n/g)?.length ?? 0);
        if (!hasReason(lines, line) && !hasReason(lines, node.source.start.line)) say(node, `${names[kind]} "${match}". ${tokenFor(node.prop, match, kind, true)} ${howToExcuse}`, match);
      }
    });
    root.walkAtRules(/^(?:container|media|custom-media)$/, (/** @type {any} */ node) => {
      for (const { match } of rawParts('', node.params)) if (!hasReason(lines, node.source.start.line)) say(node, `Raw breakpoint "${match}". Ask the container, not the screen: @container (min-width: token(breakpoint.md)), with the @ds/tokens/postcss plugin. ${howToExcuse}`, match);
    });
  }),
  rule('known-token', '`var(--ds-…)` ve `token(…)` adları token listesinde bulunur.', (root, say) => {
    root.walkDecls((/** @type {any} */ node) => {
      for (const { match, message } of unknownTokens(`${node.prop}: ${node.value}`)) say(node, message, match);
    });
    root.walkAtRules((/** @type {any} */ node) => {
      for (const { match, message } of unknownTokens(node.params)) say(node, message, match);
    });
  }),
  rule('no-forbidden-style', 'Gölge, gradyan, cam, bulanıklık ve metin konturu yok.', (root, say, { excusable = false }) => {
    const lines = linesOf(root);
    root.walkDecls((/** @type {any} */ node) => {
      const message = forbiddenStyle(node.prop, node.value);
      if (message && !(excusable && hasReason(lines, node.source.start.line))) say(node, message, node.prop);
    });
  }),
  rule('motion-properties', 'Yalnızca `transform` ve `opacity` canlanır.', (root, say) => {
    root.walkDecls(/^(?:-webkit-)?transition(?:-property)?$/, (/** @type {any} */ node) => {
      const message = forbiddenMotion(node.prop.replace('-webkit-', ''), node.value);
      if (message) say(node, message);
    });
    root.walkAtRules(/keyframes$/, (/** @type {any} */ frames) =>
      frames.walkDecls((/** @type {any} */ node) => {
        const message = unknownKeyframe(node.prop);
        if (message) say(node, message, node.prop);
      }),
    );
  }),
];

const plugins = [import.meta.filename];
/** Uygulamalar için. @type {import('stylelint').Config} */
export const recommended = { plugins, rules: named({ 'no-raw-value': true, 'known-token': true, 'no-forbidden-style': true, 'motion-properties': true }) };
/** Bu depo için: nedeni yazılmış istisna gölge ve süzgeçte de geçer (belgedeki yanlış örnekler). @type {import('stylelint').Config} */
export const system = { plugins, rules: { ...recommended.rules, ...named({ 'no-forbidden-style': [true, { excusable: true }] }) } };
