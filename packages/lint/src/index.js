// ESLint eklentisi ve iki hazır ayar: `recommended` uygulamalar, `system` bu depo için.
import tseslint from 'typescript-eslint';
import knownToken from './rules/known-token.js';
import motionProperties from './rules/motion-properties.js';
import noDeepImport from './rules/no-deep-import.js';
import noForbiddenCopy from './rules/no-forbidden-copy.js';
import noForbiddenStyle from './rules/no-forbidden-style.js';
import noRawValue from './rules/no-raw-value.js';
import onePrimaryButton from './rules/one-primary-button.js';
import preferComponent from './rules/prefer-component.js';

export const plugin = {
  meta: { name: '@tofygo/lint', version: '1.0.0' },
  rules: {
    'known-token': knownToken,
    'motion-properties': motionProperties,
    'no-deep-import': noDeepImport,
    'no-forbidden-copy': noForbiddenCopy,
    'no-forbidden-style': noForbiddenStyle,
    'no-raw-value': noRawValue,
    'one-primary-button': onePrimaryButton,
    'prefer-component': preferComponent,
  },
};

/** TypeScript ve JSX okuyan ortak kısım. */
const base = {
  files: ['**/*.{js,jsx,mjs,ts,tsx}'],
  languageOptions: { parser: /** @type {import('eslint').Linter.Parser} */ (tseslint.parser), parserOptions: { ecmaFeatures: { jsx: true } } },
  plugins: { tofygo: plugin },
};

/**
 * Uygulamalar için. Ekranlar çocuk ekranı sayılır; yetişkin klasörü ayrıca söylenir:
 * `{ files: ['src/parent/**'], rules: { 'tofygo/no-forbidden-copy': ['error', { audience: 'parent' }] } }`
 * @type {import('eslint').Linter.Config[]}
 */
export const recommended = [
  {
    ...base,
    name: 'tofygo/recommended',
    rules: {
      'tofygo/known-token': 'error',
      'tofygo/motion-properties': 'error',
      'tofygo/no-deep-import': 'error',
      'tofygo/no-forbidden-copy': 'error',
      'tofygo/no-forbidden-style': 'error',
      'tofygo/no-raw-value': 'error',
      'tofygo/one-primary-button': 'error',
      'tofygo/prefer-component': 'warn',
    },
  },
];

/** `X.rules.tsx` içinde "yanlış" diye çizilen örnekler kuralı bilerek çiğner. */
const counterExamples = ['dont', 'bad'];
/** @type {import('eslint').Linter.Config[]} */
export const system = [
  {
    ...base,
    name: 'tofygo/system',
    rules: {
      'tofygo/known-token': 'error',
      'tofygo/motion-properties': ['error', { counterExamples }],
      'tofygo/no-deep-import': ['error', { repository: true }],
      'tofygo/no-forbidden-copy': ['error', { counterExamples }],
      'tofygo/no-forbidden-style': ['error', { excusable: true, counterExamples }],
      'tofygo/no-raw-value': ['error', { counterExamples }],
      'tofygo/one-primary-button': ['error', { counterExamples }],
    },
  },
];

export default { ...plugin, configs: { recommended, system } };
