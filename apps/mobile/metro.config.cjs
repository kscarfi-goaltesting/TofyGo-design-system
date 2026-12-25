'use strict';

const { join, resolve } = require('node:path');
const { getDefaultConfig } = require('expo/metro-config');
const { withCharacterMotion } = require('@ds/motion/metro');
const { brandFile, chosenBrand, defaultBrand } = require('../../packages/brand/build/choose.ts');
const { brandsDir } = require('../../packages/brand/build/read.ts');

const repo = resolve(__dirname, '../..');
/** Başka marka: `BRAND=acme pnpm --filter mobile start`. Kod aynı kalır, üretilen dosyalar o markadan okunur. */
const brand = chosenBrand();
const own = (found) => {
  if (brand === defaultBrand) return found;
  if (found.type === 'sourceFile') return { ...found, filePath: brandFile(found.filePath, brand) ?? found.filePath };
  return found.type === 'assetFiles' ? { ...found, filePaths: found.filePaths.map((path) => brandFile(path, brand) ?? path) } : found;
};
const config = withCharacterMotion(getDefaultConfig(__dirname));
/** Uygulamanın kendi paketleri: hikâye hangi klasörde olursa olsun buradan çözülür, böylece iki kopya olmaz. */
const fromApp = (context) => ({ ...context, originModulePath: join(__dirname, 'index.ts') });

module.exports = {
  ...config,
  // Bileşen matrisi depo kökündeki `docs` klasöründe, orası bir paket değil.
  watchFolders: [...config.watchFolders, join(repo, 'docs'), ...(brand === defaultBrand ? [] : [brandsDir])],
  resolver: {
    ...config.resolver,
    resolveRequest: (context, name, platform) => {
      // Hikâyeler `@ds/ui` yazar; telefonda native kütüphaneye gider.
      if (name === '@ds/ui') return context.resolveRequest(fromApp(context), '@ds/react-native', platform);
      // Storybook'un kendi sarmalayıcısı da bu iki kuralı yazar. O kullanılmaz: açılışta dosya üretir, derlemeyle yarışır.
      if (name === 'tty' || name === 'os') return { type: 'empty' };
      if (/^@?storybook\b/.test(name)) return context.resolveRequest({ ...context, unstable_conditionNames: ['import'] }, name, platform);
      return own(context.resolveRequest(context, name, platform));
    },
  },
};
