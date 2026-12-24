import { defineConfig } from 'tsdown';

/** Her ikon kendi dosyasında kalır: web'de kullanılmayan ikon pakete girmez, native'de tek tek yoldan alınır. */
export default defineConfig({
  entry: ['src/index.ts', 'src/meta.ts', 'src/motion.ts', 'src/icons/*.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  unbundle: true,
  dts: true,
  clean: true,
});
