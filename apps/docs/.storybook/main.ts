import type { StorybookConfig } from '@storybook/react-vite';
import tofygoTokens from '@tofygo/tokens/postcss';

const config: StorybookConfig = {
  framework: { name: '@storybook/react-vite', options: {} },
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  core: { disableTelemetry: true },
  docs: { defaultName: 'Belge' },
  viteFinal: (config) => {
    config.resolve ??= {};
    config.resolve.alias = { ...config.resolve.alias, '@tofygo/ui': '@tofygo/react' };
    config.css ??= {};
    config.css.postcss = { plugins: [tofygoTokens()] };
    return config;
  },
};
export default config;
