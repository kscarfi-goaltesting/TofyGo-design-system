import { defineConfig } from 'tsdown';

/** Her bileşen kendi dosyasında kalır. Reanimated'in Babel eklentisi bu dosyaları uygulamada işler, adlar bu yüzden değişmez. */
export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  unbundle: true,
  dts: true,
  clean: true,
});
