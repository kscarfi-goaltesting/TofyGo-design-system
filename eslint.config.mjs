// Bütün deponun ESLint ayarı. Sistemin kuralları packages/lint içindedir, biri kapatılırsa nedeni burada yazar.
import { globSync, readFileSync } from 'node:fs';
import { system } from '@ds/lint';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

const { components } = JSON.parse(readFileSync(new URL('docs/bilesen-matrisi.json', import.meta.url), 'utf8'));
const adultOnly = components.filter(({ audience }) => !audience.includes('child')).map(({ name }) => name);
/** Yetişkinin örnek ekranları: hikâyesi öyle söyler. */
const adultScreens = globSync('apps/docs/src/screens/*/*.stories.tsx', { cwd: import.meta.dirname }).filter((file) => readFileSync(new URL(file, import.meta.url), 'utf8').includes("audience: 'adult'")).map((file) => file.replace(/[^/]+$/, '**'));
const tests = ['**/*.test.{ts,tsx}', '**/test/**', '**/__mocks__/**'];

/** Yazı kuralı, belgedeki yanlış örnekleri atlayarak. */
const copy = (options) => ['error', { counterExamples: ['dont', 'bad'], ...options }];

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      'dist-*/**',
      '**/storybook-static/**',
      '.claude/**',
      '.gorsel/**',
      // Üretilen dosyalar: kaynağı ve üreticisi denetlenir.
      '**/generated/**',
      // Karakterin iskeleti marka deposundan birebir kopyadır.
      'brands/*/tools/motion/rig/**',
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
  // Sistemin kuralları: iki kütüphane, belge ve uygulamalar.
  ...system.map((config) => ({ ...config, files: ['packages/{core,react,react-native}/src/**/*.{ts,tsx}', 'apps/**/*.{ts,tsx}'], ignores: tests })),
  // Bileşen kodunda stil olmayan nesne ve zamanlayıcı süresi de token'dan gelir.
  { files: ['packages/{react,react-native}/src/**'], ignores: tests, rules: { 'ds/no-raw-value': ['error', { everywhere: true }] } },
  // Belge ve kitap yetişkine yazılır; yalnızca yetişkinde bulunan bileşenler ve ekranlar da.
  {
    files: ['apps/docs/src/{doc,pages}/**/*.{ts,tsx}', 'apps/docs/.storybook*/**/*.{ts,tsx}', 'apps/kitap/**/*.{ts,tsx}', ...adultScreens, ...adultOnly.flatMap((name) => [`packages/{react,react-native}/src/${name}/**`, `apps/docs/src/components/${name}/**`])],
    ignores: tests,
    rules: { 'ds/no-forbidden-copy': copy({ audience: 'adult' }) },
  },
  {
    files: ['**/*.stories.tsx'],
    rules: {
      // Uzun metin hikâyesi taşmayı dener; ekran cümlesi değildir.
      'ds/no-forbidden-copy': copy({ ignore: ['length'] }),
      // `Overview` bütün görünümleri yan yana çizer.
      'ds/one-primary-button': 'off',
      'ds/one-emblem': 'off',
    },
  },
  // Hikâye, örnek ve ekran telefonda da çizilir; orada HTML etiketi yoktur.
  {
    files: ['apps/docs/src/components/**/*.{stories,example}.tsx', 'apps/docs/src/screens/**/*.tsx'],
    ignores: ['**/*.web.*'],
    rules: { 'no-restricted-syntax': ['error', { selector: 'JSXOpeningElement > JSXIdentifier.name[name=/^[a-z]/]', message: 'HTML etiketi telefonda çöker. `@ds/ui` içinden Stack, Grid ya da Card kullan.' }] },
  },
);
