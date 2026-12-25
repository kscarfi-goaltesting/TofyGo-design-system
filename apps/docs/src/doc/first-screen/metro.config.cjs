const { getDefaultConfig } = require('expo/metro-config');
const { withCharacterMotion } = require('@ds/motion/metro');

module.exports = withCharacterMotion(getDefaultConfig(__dirname));
