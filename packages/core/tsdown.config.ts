import { defineConfig } from 'tsdown';
import { devOnly } from '../../scripts/lib/dev-only.ts';

/** Her parça kendi dosyasında kalır: kullanılmayan kanca ve metin uygulamaya girmez. */
export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  unbundle: true,
  dts: true,
  clean: true,
  plugins: [devOnly],
  // Next.js gibi sunucuda çizen araçlar kancaları böyle tanır.
  banner: { js: "'use client';" },
});
