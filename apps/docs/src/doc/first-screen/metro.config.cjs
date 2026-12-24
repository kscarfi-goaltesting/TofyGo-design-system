const { getDefaultConfig } = require('expo/metro-config');
const { withTofyMotion } = require('@tofygo/motion/metro');

module.exports = withTofyMotion(getDefaultConfig(__dirname));
