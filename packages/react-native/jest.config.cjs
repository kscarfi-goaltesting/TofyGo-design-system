const { dirname } = require('node:path');

module.exports = {
  preset: '@react-native/jest-preset',
  resolver: 'react-native-reanimated/jest/resolver.js',
  setupFilesAfterEnv: ['<rootDir>/test/setup.ts'],
  testMatch: ['<rootDir>/src/**/*.test.tsx'],
  // Kendi paketlerimiz kaynaktan gelir; geri kalanını React Native'in kendi kuralı çevirir.
  transformIgnorePatterns: ['node_modules/(?!(.pnpm/)?((jest-)?react-native|@react-native|expo|@expo|@tofygo|react-native-.*|lottie-react-native))'],
  moduleNameMapper: {
    '\\.lottie$': '<rootDir>/test/asset.cjs',
    // Kendi paketlerimiz de bu yardımcıları ister; hepsi tek yerden okunur.
    '^@babel/runtime/(.*)$': `${dirname(require.resolve('@babel/runtime/package.json'))}/$1`,
  },
};
