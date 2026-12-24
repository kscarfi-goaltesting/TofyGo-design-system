import type { StorybookConfig } from '@storybook/react-vite';
import tofygoTokens from '@tofygo/tokens/postcss';
import tofygoData from './data.ts';
import argTypes from './arg-types.ts';
import directImports from './direct.ts';
import { storySorts } from './order.ts';

const config: StorybookConfig = {
  framework: { name: '@storybook/react-vite', options: {} },
  stories: ['../src/**/*.mdx', '../src/**/!(*.native).stories.tsx'],
  storySorts,
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  features: { sidebarOnboardingChecklist: false, changeDetection: false },
  // Prop bilgisi tek yerden, tiplerden okunur: `arg-types.ts`.
  typescript: { reactDocgen: false },
  docs: { defaultName: 'Belge' },
  staticDirs: [
    { from: '../../../packages/art/assets/font', to: '/fonts' },
    { from: '../../../packages/art/assets/logo', to: '/marka' },
    { from: '../../../packages/art/assets/app-icon', to: '/simge' },
    { from: '../../../packages/art/assets', to: '/cizim' },
    { from: '../../../packages/motion/assets', to: '/hareket' },
    { from: '../../../packages/icons/svg', to: '/ikon' },
  ],
  managerHead: (head) => `${head}
    <link rel="icon" href="./simge/favicon.svg" type="image/svg+xml" />
    <link rel="stylesheet" href="./fonts/fonts.css" />
    <style>
      body { font-family: "Atkinson Hyperlegible Next", sans-serif; }
      .sidebar-header img { max-inline-size: 132px; }
      .sidebar-item, .sidebar-subheading button { font-size: 15px !important; }
      .sidebar-item { border-radius: 10px !important; margin-inline: 8px; }
      .sidebar-container svg[viewBox="0 0 14 14"] { color: var(--tofygo-tree-icon); }
      [data-selected="true"] > svg[viewBox="0 0 14 14"], [data-selected="true"] svg[viewBox="0 0 14 14"] { color: inherit; }
      .sidebar-subheading { letter-spacing: 0 !important; text-transform: none !important; font-size: 15px !important; }
    </style>`,
  previewHead: (head) => `${head}<link rel="icon" href="./simge/favicon.svg" type="image/svg+xml" />`,
  viteFinal: (config) => {
    config.resolve ??= {};
    config.resolve.alias = { ...config.resolve.alias, '@tofygo/ui': '@tofygo/react' };
    config.plugins = [tofygoData(), argTypes('web'), directImports('react'), ...(config.plugins ?? [])];
    config.css ??= {};
    config.css.postcss = { plugins: [tofygoTokens()] };
    return config;
  },
};
export default config;
