import { defineConfig } from 'tsdown'

// `native/` klasörü derlenmez: Metro, görseli ancak düz `require('../assets/…')` satırından tanır.
export default defineConfig({
  entry: ['src/index.ts', 'src/index.native.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  // Bir bileşen yalnızca kullandığı biçimi alır; şehir listesi pati izinin yanında gelmez.
  unbundle: true,
  dts: true,
  clean: true,
})
