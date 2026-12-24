import { checkCopy } from '../words.js';
import { inCounterExample, leaves, meta, nameOf, tagOf, textOf, written } from './shared.js';

/** Ekranda görünen ya da ekran okuyucunun söylediği prop'lar. */
const copyProp = /^(?:label|title|subtitle|description|message|hint|helper|placeholder|caption|alt|question|sentence|children|aria-(?:label|description|valuetext|roledescription)|\w+(?:Label|Title|Text|Message|Hint))$/;
const notCopy = /^(?:code|pre|kbd|samp|style|script)$/;
const exam = /toefl/i;

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: meta('Ekrandaki yazı marka ve çocuk kurallarına uyar: yasak söz, ad yazımı, uzun çizgi, ünlem, emoji, cümle uzunluğu.', [
    {
      type: 'object',
      properties: {
        /** Ekranı okuyan. Dosyada `<TofyProvider audience="adult">` varsa içi yetişkindir. */
        audience: { enum: ['child', 'parent', 'teacher', 'adult'] },
        counterExamples: { type: 'array', items: { type: 'string' } },
        /** Aranmayan denetimler: `length` taşma denenen uzun metinde kapatılır. */
        ignore: { type: 'array', items: { enum: ['word', 'name', 'sure', 'dash', 'exclamation', 'emoji', 'length'] } },
      },
      additionalProperties: false,
    },
  ]),
  create(context) {
    const { audience = 'child', counterExamples = [], ignore = [] } = context.options[0] ?? {};
    const say = (/** @type {any} */ node, /** @type {string} */ message) => context.report({ node, messageId: 'found', data: { message } });
    const audienceAt = (/** @type {any} */ node) => {
      for (let parent = node; parent; parent = parent.parent) {
        const value = tagOf(parent) === 'TofyProvider' && written(parent, 'audience');
        if (value === 'child') return value;
        if (value === 'adult') return audience === 'child' ? 'adult' : audience;
      }
      return audience;
    };
    const check = (/** @type {any} */ node, /** @type {string | null} */ text) => {
      if (!text?.trim() || inCounterExample(node, counterExamples)) return;
      for (const { rule, message } of checkCopy(text.trim(), { audience: audienceAt(node) })) if (!ignore.includes(rule)) say(node, message);
    };
    const checkChildren = (/** @type {any} */ node) => {
      if (notCopy.test(tagOf(node))) return;
      const pieces = node.children.filter((/** @type {any} */ child) => child.type === 'JSXText' && child.value.trim());
      // `{count} words` tek cümledir: değişken bir kelime sayılır.
      if (pieces.length) check(pieces[0], node.children.map((/** @type {any} */ child) => (child.type === 'JSXText' ? child.value : child.type === 'JSXExpressionContainer' && child.expression.type !== 'JSXEmptyExpression' ? 'x' : ' ')).join('').replace(/\s+/g, ' '));
      for (const child of node.children) if (child.type === 'JSXExpressionContainer') for (const leaf of leaves(child)) check(leaf, textOf(leaf));
    };
    return {
      JSXElement: checkChildren,
      JSXFragment: checkChildren,
      JSXAttribute(/** @type {any} */ node) {
        if (copyProp.test(nameOf(node.name))) for (const leaf of leaves(node.value)) check(leaf, textOf(leaf));
      },
      Property(/** @type {any} */ node) {
        // Seçenek ve satır verisi: `{ value: 'cat', label: 'A cat' }`.
        if (copyProp.test(nameOf(node.key))) for (const leaf of leaves(node.value)) check(leaf, textOf(leaf));
      },
      Identifier(/** @type {any} */ node) {
        if (exam.test(node.name)) say(node, `Do not use "TOEFL" in code names. Name what the child does: "ListeningTask".`);
      },
      Literal(/** @type {any} */ node) {
        if (typeof node.value === 'string' && /^\.{0,2}\//.test(node.value) && exam.test(node.value)) say(node, `Do not use "TOEFL" in routes and file names. Name what the child does: "/listening".`);
      },
      Program(/** @type {any} */ node) {
        if (exam.test(context.filename.split(/[\\/]/).at(-1) ?? '')) say(node, 'Do not use "TOEFL" in file names. Name what the child does: "ListeningTask.tsx".');
      },
    };
  },
};
