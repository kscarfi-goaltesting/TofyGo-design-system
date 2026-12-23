import { defineConfig } from 'tsdown'

/** Görsel ve font dosyaları paketin içinde `assets/` altında durur; koda gömülmez. */
const asset = /(?:^|\/)assets\/(.+\.(?:webp|ttf))$/

export default defineConfig({
  entry: ['src/index.ts', 'src/native.ts', 'src/native-extra.ts'],
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  dts: true,
  clean: true,
  plugins: [
    {
      name: 'tofygo-assets',
      resolveId(id: string) {
        const file = asset.exec(id)?.[1]
        return file === undefined ? null : { id: `../assets/${file}`, external: true }
      },
    },
  ],
})
