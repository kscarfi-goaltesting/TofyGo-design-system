// Bütün deponun Stylelint ayarı. TofyGo kuralları packages/lint içindedir, biri kapatılırsa nedeni burada yazar.
import { system } from '@tofygo/lint/stylelint';

/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  plugins: system.plugins,
  ignoreFiles: ['**/dist/**', '**/storybook-static/**', '**/node_modules/**'],
  rules: {
    ...system.rules,
    // Adlar: `tg-blok__parça--hal` ve bileşenin kendi değişkeni `--_ad`.
    'selector-class-pattern': '^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$',
    'custom-property-pattern': '^_?[a-z][a-z0-9]*(-[a-z0-9]+)*$',
    // Tek sınıf ve `:where` ile yazılır; sıra, özgüllüğe göre değil duruma göredir.
    'no-descending-specificity': null,
    // `var(--_line, 0px)` bir `calc` içinde okunur, birimsiz sıfır orada geçersizdir.
    'length-zero-no-unit': [true, { ignore: ['custom-properties'], ignoreFunctions: ['var'] }],
    // iOS Safari ön eksiz adı tanımaz.
    'property-no-vendor-prefix': [true, { ignoreProperties: ['-webkit-text-size-adjust'] }],
    'import-notation': 'string',
    // Boş satırın yeri yalnızca biçimdir.
    'comment-empty-line-before': null,
    'custom-property-empty-line-before': null,
    'declaration-empty-line-before': null,
  },
  overrides: [
    // `tg(...)` derlemede token değerine döner; kural değeri çözülmeden okur.
    { files: ['packages/react/src/{InkCounter,PawProgress,Spinner}/*.css'], rules: { 'value-no-invalid': null } },
    // GEÇİCİ: belge sayfaları yeniden yazılıyor. Bitince bu blok kalkar, bulgular düzelir.
    {
      files: ['apps/docs/src/doc/*.css'],
      rules: { 'tofygo/no-raw-value': null, 'tofygo/known-token': null, 'tofygo/no-forbidden-style': null, 'tofygo/motion-properties': null, 'selector-no-unmatchable': null },
    },
  ],
};
