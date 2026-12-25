'use strict';

/**
 * Metro'ya `.lottie` uzantısını tanıtır. Bu olmadan Metro hareket dosyasını kod sanıp hata verir.
 *
 *   const { getDefaultConfig } = require('expo/metro-config');
 *   const { withCharacterMotion } = require('@ds/motion/metro');
 *   module.exports = withCharacterMotion(getDefaultConfig(__dirname));
 */
exports.withCharacterMotion = (config) => ({
  ...config,
  resolver: { ...config.resolver, assetExts: [...new Set([...config.resolver.assetExts, 'lottie'])] },
});
