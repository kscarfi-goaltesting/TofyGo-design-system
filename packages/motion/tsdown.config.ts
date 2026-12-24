import { defineConfig } from 'tsdown';

/** Her hareket, duruş ve ses kendi parçasında kalır. `native/` derlenmez: Metro dosyayı düz `require` satırından tanır. */
export default defineConfig({
  entry: ['src/index.ts', 'src/index.native.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  dts: true,
  clean: true,
});
