import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-native-web-vite';
import argTypes from '../../docs/.storybook/arg-types.ts';
import directImports from '../../docs/.storybook/direct.ts';
import { storySorts } from '../../docs/.storybook/order.ts';
import { aliasList, brandWords } from '../../docs/.storybook/brand.ts';
import { previewHead, shellFiles, shellHead } from '../../docs/.storybook/dress.ts';
import { brandAliases, brandList, brandPlugin, chosenBrand, defaultBrand } from '../../../packages/brand/build/choose.ts';

const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const brand = chosenBrand();
/** Çerçeve `react-native`'i React Native Web'e bağlar. Bu ayar ondan sonra gelir ve araya telefonun yazı boyunu koyar: bkz. react-native.tsx. */
const phoneText = { name: 'ds:phone-text', config: () => ({ resolve: { alias: [{ find: /^react-native$/, replacement: here('./react-native.tsx') }] } }) };

/** Web Storybook'taki hikâyelerin aynısı, React Native bileşenleriyle. Tarayıcıda React Native Web çizer. */
const config: StorybookConfig = {
  framework: { name: '@storybook/react-native-web-vite', options: { pluginReactOptions: { babel: { plugins: ['react-native-worklets/plugin'] } } } },
  stories: ['../../docs/src/**/!(*.web).stories.tsx', '../src/*.stories.tsx'],
  storySorts,
  addons: [],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
  features: { sidebarOnboardingChecklist: false, changeDetection: false },
  typescript: { reactDocgen: false },
  staticDirs: shellFiles(brand),
  managerHead: async (head) => `${head}${await shellHead(brand)}`,
  previewHead: (head) => `${head}${previewHead(brand)}`,
  viteFinal: (config) => {
    config.resolve ??= {};
    config.resolve.alias = [
      ...aliasList(config.resolve.alias),
      { find: '@ds/ui', replacement: '@ds/react-native' },
      // Native oynatıcının web karşılığı WASM'ı dışarıdaki bir sunucudan indirir. Burada kendi oynatıcımız çalışır.
      { find: 'lottie-react-native', replacement: here('./LottieView.tsx') },
      ...brandAliases(brand),
    ];
    config.define = { ...config.define, __BRAND__: JSON.stringify(brand), __HOME__: JSON.stringify(defaultBrand), __BRANDS__: JSON.stringify(brandList()) };
    // Paketler react-native-web'i tanımaz; her içe aktarma bu uygulamanın kopyasına gider.
    config.resolve.dedupe = [...(config.resolve.dedupe ?? []), 'react-native-web', 'react', 'react-dom'];
    config.plugins = [brandPlugin(brand), brandWords(brand), argTypes('native'), directImports('react-native'), ...(config.plugins ?? []), phoneText];
    // Storybook'un kendisi ve hikâyeler iki ayrı klasördedir.
    config.server = { ...config.server, fs: { allow: [here('../../..')] } };
    return config;
  },
};
export default config;
