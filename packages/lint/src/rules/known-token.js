import { unknownTokens } from '../tokens.js';
import { meta } from './shared.js';

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: meta('Metinde geçen `--ds-…` adı token listesinde bulunur.'),
  create(context) {
    const check = (/** @type {any} */ node, /** @type {string} */ text) => {
      for (const { message } of unknownTokens(text)) context.report({ node, messageId: 'found', data: { message } });
    };
    return {
      Literal: (/** @type {any} */ node) => typeof node.value === 'string' && node.value.includes('--ds-') && check(node, node.value),
      TemplateElement: (/** @type {any} */ node) => node.value.raw.includes('--ds-') && check(node, node.value.raw),
    };
  },
};
