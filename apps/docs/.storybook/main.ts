import type { StorybookConfig } from '@storybook/react-vite';
import dsTokens from '@ds/tokens/postcss';
import dsData from './data.ts';
import argTypes from './arg-types.ts';
import directImports from './direct.ts';
import { storySorts } from './order.ts';
import { brandAliases, brandList, brandPlugin, chosenBrand, defaultBrand } from '../../../packages/brand/build/choose.ts';
import { outputOf } from '../../../packages/brand/build/write.ts';
import { aliasList, brandWords } from './brand.ts';

/** Belge varsayılan markanındır. Öbür markaların derlemesi yalnızca canlı örnekleri taşır; araç çubuğu onları çerçevede açar. */
const brand = chosenBrand();
const main = brand === defaultBrand;
const art = outputOf(brand, 'art');

const config: StorybookConfig = {
  framework: { name: '@storybook/react-vite', options: {} },
  stories: [...(main ? ['../src/**/*.mdx'] : []), '../src/**/!(*.native).stories.tsx'],
  storySorts,
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  features: { sidebarOnboardingChecklist: false, changeDetection: false },
  // Prop bilgisi tek yerden, tiplerden okunur: `arg-types.ts`.
  typescript: { reactDocgen: false },
  docs: { defaultName: 'Belge' },
  // Belge sayfaları yalnızca varsayılan markanın derlemesindedir.
  experimental_indexers: (known = []) => (main ? known : known.map((indexer) => ({ ...indexer, createIndex: async (file, options) => (await indexer.createIndex(file, options)).map((entry) => ({ ...entry, tags: [...(entry.tags ?? []), '!autodocs'] })) }))),
  staticDirs: [
    { from: `${art}/assets/font`, to: '/fonts' },
    { from: `${art}/assets/logo`, to: '/marka' },
    { from: `${art}/assets/app-icon`, to: '/simge' },
    ...(main
      ? [
          { from: `${art}/assets`, to: '/cizim' },
          { from: `${outputOf(brand, 'motion')}/assets`, to: '/hareket' },
          { from: `${outputOf(brand, 'icons')}/svg`, to: '/ikon' },
        ]
      : []),
  ],
  managerHead: (head) => `${head}
    <link rel="icon" href="./simge/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="./fonts/fonts.css" />
    <style>
      body { font-family: "Atkinson Hyperlegible Next", sans-serif; }
      .sidebar-header img { max-inline-size: 132px; }
      .sidebar-item, .sidebar-subheading button { font-size: 15px !important; }
      .sidebar-item { border-radius: 10px !important; margin-inline: 8px; }
      .sidebar-container svg[viewBox="0 0 14 14"] { color: var(--doc-tree-icon); }
      [data-selected="true"] > svg[viewBox="0 0 14 14"], [data-selected="true"] svg[viewBox="0 0 14 14"] { color: inherit; }
      .sidebar-subheading { letter-spacing: 0 !important; text-transform: none !important; font-size: 15px !important; }
    </style>`,
  previewHead: (head) => `${head}<link rel="icon" href="./simge/favicon.svg" type="image/svg+xml" />`,
  viteFinal: (config) => {
    config.resolve ??= {};
    config.resolve.alias = [...aliasList(config.resolve.alias), { find: '@ds/ui', replacement: '@ds/react' }, ...brandAliases(brand)];
    config.plugins = [brandPlugin(brand), brandWords(brand), dsData(brand), argTypes('web'), directImports('react'), ...(config.plugins ?? [])];
    config.define = { ...config.define, __BRAND__: JSON.stringify(brand), __BRANDS__: JSON.stringify(brandList()) };
    config.css ??= {};
    config.css.postcss = { plugins: [dsTokens()] };
    return config;
  },
};
export default config;
