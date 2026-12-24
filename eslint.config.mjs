// Bütün deponun ESLint ayarı. TofyGo kuralları packages/lint içindedir, biri kapatılırsa nedeni burada yazar.
import { readFileSync } from 'node:fs';
import { system } from '@tofygo/lint';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

const { components } = JSON.parse(readFileSync(new URL('docs/bilesen-matrisi.json', import.meta.url), 'utf8'));
const adultOnly = components.filter(({ audience }) => !audience.includes('child')).map(({ name }) => name);
const tests = ['**/*.test.{ts,tsx}', '**/test/**', '**/__mocks__/**'];

/** Yazı kuralı, belgedeki yanlış örnekleri atlayarak. */
const copy = (options) => ['error', { counterExamples: ['dont', 'bad'], ...options }];

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/storybook-static/**',
      '.claude/**',
      '.gorsel/**',
      // Üretilen dosyalar: kaynağı ve üreticisi denetlenir.
      'packages/art/native/**',
      'packages/motion/native/**',
      'packages/*/src/data/**',
      'packages/icons/src/icons/**',
      // Tofy'nin iskeleti marka deposundan birebir kopyadır.
      'packages/motion/rig/**',
      // Karar anındaki ölçüm düzenekleri: sonucu yazıldı, bakımı yapılmıyor.
      'docs/olcumler/**',
    ],
  },
  ...tseslint.configs.recommended,
  {
    rules: {
      // Alt çizgiyle başlayan ad "bilerek okunmuyor" demektir.
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true }],
    },
  },
  { files: ['**/*.cjs'], rules: { '@typescript-eslint/no-require-imports': 'off' } },
  {
    files: ['**/*.{ts,tsx}'],
    ...reactHooks.configs.flat.recommended,
    rules: {
      ...reactHooks.configs.flat.recommended.rules,
      // İkisi React Compiler içindir, burada kullanılmaz. `ref` taşıyan her nesneyi (`layer.ref`, `props.ref`) ve
      // Reanimated'ın `shared.value = …` yazımını hata sayarlar.
      'react-hooks/refs': 'off',
      'react-hooks/immutability': 'off',
    },
  },
  // TofyGo kuralları: iki kütüphane, belge ve uygulamalar.
  ...system.map((config) => ({ ...config, files: ['packages/{core,react,react-native}/src/**/*.{ts,tsx}', 'apps/**/*.{ts,tsx}'], ignores: tests })),
  // Bileşen kodunda stil olmayan nesne ve zamanlayıcı süresi de token'dan gelir.
  { files: ['packages/{react,react-native}/src/**'], ignores: tests, rules: { 'tofygo/no-raw-value': ['error', { everywhere: true }] } },
  // Belge ve kitap yetişkine yazılır; yalnızca yetişkinde bulunan bileşenler de.
  {
    files: ['apps/docs/src/{doc,pages}/**/*.{ts,tsx}', 'apps/docs/.storybook*/**/*.{ts,tsx}', 'apps/kitap/**/*.{ts,tsx}', ...adultOnly.flatMap((name) => [`packages/{react,react-native}/src/${name}/**`, `apps/docs/src/components/${name}/**`])],
    ignores: tests,
    rules: { 'tofygo/no-forbidden-copy': copy({ audience: 'adult' }) },
  },
  {
    files: ['**/*.stories.tsx'],
    rules: {
      // Uzun metin hikâyesi taşmayı dener; ekran cümlesi değildir.
      'tofygo/no-forbidden-copy': copy({ ignore: ['length'] }),
      // `Overview` bütün görünümleri yan yana çizer.
      'tofygo/one-primary-button': 'off',
    },
  },
  // Hikâye, örnek ve ekran telefonda da çizilir; orada HTML etiketi yoktur.
  {
    files: ['apps/docs/src/components/**/*.{stories,example}.tsx', 'apps/docs/src/screens/**/*.tsx'],
    ignores: ['**/*.web.*'],
    rules: { 'no-restricted-syntax': ['error', { selector: 'JSXOpeningElement > JSXIdentifier.name[name=/^[a-z]/]', message: 'HTML etiketi telefonda çöker. `@tofygo/ui` içinden Stack, Grid ya da Card kullan.' }] },
  },
);
