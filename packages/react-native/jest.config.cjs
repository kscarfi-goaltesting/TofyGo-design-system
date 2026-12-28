const { dirname } = require('node:path');

module.exports = {
  preset: '@react-native/jest-preset',
  resolver: '<rootDir>/test/resolver.cjs',
  setupFilesAfterEnv: ['<rootDir>/test/setup.ts'],
  testMatch: ['<rootDir>/src/**/*.test.tsx', '<rootDir>/test/moments/**/*.test.tsx'],
  // Kendi paketlerimiz kaynaktan gelir; geri kalanını React Native'in kendi kuralı çevirir.
  transformIgnorePatterns: ['node_modules/(?!(.pnpm/)?((jest-)?react-native|@react-native|expo|@expo|@ds|react-native-.*|lottie-react-native))'],
  moduleNameMapper: {
    '\\.lottie$': '<rootDir>/test/asset.cjs',
    // Testte arayüz iş parçacığı yok: Gesture Handler ona bağlanmaya çalışmasın.
    '/installUIRuntimeBindings$': `${dirname(require.resolve('react-native-gesture-handler/package.json'))}/src/handlers/gestures/installUIRuntimeBindings.web.ts`,
    // Kendi paketlerimiz de bu yardımcıları ister; hepsi tek yerden okunur.
    '^@babel/runtime/(.*)$': `${dirname(require.resolve('@babel/runtime/package.json'))}/$1`,
  },
};
