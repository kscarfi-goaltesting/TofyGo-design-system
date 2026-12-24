import { defineConfig } from 'tsdown'

// `native/` klasörü derlenmez: Metro, görseli ancak düz `require('../assets/…')` satırından tanır.
export default defineConfig({
  entry: ['src/index.ts', 'src/index.native.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  dts: true,
  clean: true,
})
