'use strict';

const { join, resolve } = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');
const { withTofyMotion } = require('@tofygo/motion/metro');

const repo = resolve(__dirname, '../..');
const config = withTofyMotion(getDefaultConfig(__dirname));
/** Uygulamanın kendi paketleri: hikâye hangi klasörde olursa olsun buradan çözülür, böylece iki kopya olmaz. */
const fromApp = (context) => ({ ...context, originModulePath: join(__dirname, 'index.ts') });

module.exports = {
  ...config,
  // Bileşen matrisi depo kökündeki `docs` klasöründe, orası bir paket değil.
  watchFolders: [...config.watchFolders, join(repo, 'docs')],
  resolver: {
    ...config.resolver,
    resolveRequest: (context, name, platform) => {
      // Hikâyeler `@tofygo/ui` yazar; telefonda native kütüphaneye gider.
      if (name === '@tofygo/ui') return context.resolveRequest(fromApp(context), '@tofygo/react-native', platform);
      // Storybook'un kendi sarmalayıcısı da bu iki kuralı yazar. O kullanılmaz: açılışta dosya üretir, derlemeyle yarışır.
      if (name === 'tty' || name === 'os') return { type: 'empty' };
      if (/^@?storybook\b/.test(name)) return context.resolveRequest({ ...context, unstable_conditionNames: ['import'] }, name, platform);
      return context.resolveRequest(context, name, platform);
    },
  },
};
