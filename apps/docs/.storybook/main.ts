import type { StorybookConfig } from '@storybook/react-vite';
import tofygoTokens from '@tofygo/tokens/postcss';
import directImports from './direct.ts';

const config: StorybookConfig = {
  framework: { name: '@storybook/react-vite', options: {} },
  stories: ['../src/**/*.mdx', '../src/**/!(*.native).stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  core: { disableTelemetry: true },
  docs: { defaultName: 'Belge' },
  viteFinal: (config) => {
    config.resolve ??= {};
    config.resolve.alias = { ...config.resolve.alias, '@tofygo/ui': '@tofygo/react' };
    config.plugins = [directImports('react'), ...(config.plugins ?? [])];
    config.css ??= {};
    config.css.postcss = { plugins: [tofygoTokens()] };
    return config;
  },
};
export default config;
