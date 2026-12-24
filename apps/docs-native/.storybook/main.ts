import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-native-web-vite';
import directImports from '../../docs/.storybook/direct.ts';

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));

/** Web Storybook'taki hikâyelerin aynısı, React Native bileşenleriyle. Tarayıcıda React Native Web çizer. */
const config: StorybookConfig = {
  framework: { name: '@storybook/react-native-web-vite', options: { pluginReactOptions: { babel: { plugins: ['react-native-worklets/plugin'] } } } },
  stories: ['../../docs/src/**/!(*.web).stories.tsx', '../src/*.stories.tsx'],
  addons: [],
  core: { disableTelemetry: true },
  viteFinal: (config) => {
    config.resolve ??= {};
    config.resolve.alias = {
      ...config.resolve.alias,
      '@tofygo/ui': '@tofygo/react-native',
      // Native oynatıcının web karşılığı WASM'ı dışarıdaki bir sunucudan indirir. Burada kendi oynatıcımız çalışır.
      'lottie-react-native': here('./LottieView.tsx'),
    };
    // Paketler react-native-web'i tanımaz; her içe aktarma bu uygulamanın kopyasına gider.
    config.resolve.dedupe = [...(config.resolve.dedupe ?? []), 'react-native-web', 'react', 'react-dom'];
    config.plugins = [directImports('react-native'), ...(config.plugins ?? [])];
    // Storybook'un kendisi ve hikâyeler iki ayrı klasördedir.
    config.server = { ...config.server, fs: { allow: [here('../../..')] } };
    return config;
  },
};
export default config;
