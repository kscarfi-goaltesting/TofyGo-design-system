'use strict';

/**
 * Metro'ya `.lottie` uzantısını tanıtır. Bu olmadan Metro hareket dosyasını kod sanıp hata verir.
 *
 *   const { getDefaultConfig } = require('expo/metro-config');
 *   const { withTofyMotion } = require('@tofygo/motion/metro');
 *   module.exports = withTofyMotion(getDefaultConfig(__dirname));
 */
exports.withTofyMotion = (config) => ({
  ...config,
  resolver: { ...config.resolver, assetExts: [...new Set([...config.resolver.assetExts, 'lottie'])] },
});
