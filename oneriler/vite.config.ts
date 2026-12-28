import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import dsTokens from '@ds/tokens/postcss';
import { defineConfig } from 'vite';

/** Deponun kökü. Dalda bir üst klasördür; ana ağacın dışında denerken `DS_ROOT` söyler. */
const repo = process.env.DS_ROOT ?? fileURLToPath(new URL('..', import.meta.url));
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: { alias: [{ find: '@ds/ui', replacement: '@ds/react' }, { find: '@ekranlar', replacement: `${repo}/apps/docs/src/screens` }, { find: '@belge', replacement: `${repo}/apps/docs/src` }, { find: '@cizim', replacement: `${repo}/brands/tofygo/pictures` }] },
  css: { postcss: { plugins: [dsTokens()] } },
  server: { fs: { strict: false } },
  build: { outDir: 'yayin', emptyOutDir: true, rollupOptions: { input: { sayfa: 'index.html', ekran: 'ekran.html' } } },
});
