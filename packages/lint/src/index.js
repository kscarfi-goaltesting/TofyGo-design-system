// ESLint eklentisi ve iki hazır ayar: `recommended` uygulamalar, `system` bu depo için.
import tseslint from 'typescript-eslint';
import dangerButton from './rules/danger-button.js';
import knownToken from './rules/known-token.js';
import motionProperties from './rules/motion-properties.js';
import noDeepImport from './rules/no-deep-import.js';
import noForbiddenCopy from './rules/no-forbidden-copy.js';
import noForbiddenStyle from './rules/no-forbidden-style.js';
import noRawValue from './rules/no-raw-value.js';
import oneEmblem from './rules/one-emblem.js';
import onePrimaryButton from './rules/one-primary-button.js';
import preferComponent from './rules/prefer-component.js';
import { named, space } from './space.js';

export const plugin = {
  meta: { name: '@ds/lint', version: '1.0.0' },
  rules: {
    'danger-button': dangerButton,
    'known-token': knownToken,
    'motion-properties': motionProperties,
    'no-deep-import': noDeepImport,
    'no-forbidden-copy': noForbiddenCopy,
    'no-forbidden-style': noForbiddenStyle,
    'no-raw-value': noRawValue,
    'one-emblem': oneEmblem,
    'one-primary-button': onePrimaryButton,
    'prefer-component': preferComponent,
  },
};

/** TypeScript ve JSX okuyan ortak kısım. */
const base = {
  files: ['**/*.{js,jsx,mjs,ts,tsx}'],
  languageOptions: { parser: /** @type {import('eslint').Linter.Parser} */ (tseslint.parser), parserOptions: { ecmaFeatures: { jsx: true } } },
  plugins: { [space]: plugin },
};

/**
 * Uygulamalar için. Ekranlar çocuk ekranı sayılır; yetişkin klasörü ayrıca söylenir:
 * `{ files: ['src/parent/**'], rules: { 'ds/no-forbidden-copy': ['error', { audience: 'parent' }] } }`
 * @type {import('eslint').Linter.Config[]}
 */
export const recommended = [
  {
    ...base,
    name: `${space}/recommended`,
    rules: named({
      'danger-button': 'error',
      'known-token': 'error',
      'motion-properties': 'error',
      'no-deep-import': 'error',
      'no-forbidden-copy': 'error',
      'no-forbidden-style': 'error',
      'no-raw-value': 'error',
      'one-emblem': 'warn',
      'one-primary-button': 'error',
      'prefer-component': 'warn',
    }),
  },
];

/** `X.rules.tsx` içinde "yanlış" diye çizilen örnekler kuralı bilerek çiğner. */
const counterExamples = ['dont', 'bad'];
/** @type {import('eslint').Linter.Config[]} */
export const system = [
  {
    ...base,
    name: `${space}/system`,
    rules: named({
      'danger-button': ['error', { counterExamples }],
      'known-token': 'error',
      'motion-properties': ['error', { counterExamples }],
      'no-deep-import': ['error', { repository: true }],
      'no-forbidden-copy': ['error', { counterExamples }],
      'no-forbidden-style': ['error', { excusable: true, counterExamples }],
      'no-raw-value': ['error', { counterExamples }],
      'one-emblem': ['error', { counterExamples }],
      'one-primary-button': ['error', { counterExamples }],
    }),
  },
];

export default { ...plugin, configs: { recommended, system } };
