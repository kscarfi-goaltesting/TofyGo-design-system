import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { defineConfig } from 'tsdown';
import { devOnly } from '../../scripts/lib/dev-only.ts';
import { trimBehaviors } from './build/behaviors.ts';

const require = createRequire(import.meta.url);
/** Pakete derlenen kütüphaneler. Listede olmayan biri sızarsa derleme durur: her birinin lisansı da pakete yazılır. */
const bundled = ['react-aria-components', 'react-aria', 'react-stately', '@internationalized/date', '@internationalized/string', 'clsx', 'lottie-web'];

/** `node_modules/.pnpm/…/node_modules/react-aria/dist/x` → `vendor/react-aria/dist/x`. npm, paketin içindeki `node_modules` klasörünü atar. */
const place = (name: string) => name.replace(/^.*node_modules\//, 'vendor/').replaceAll('@', '');

/** Dil süzgeci, attığı dillerin anahtarını boş bırakır: `"ar-AE": void 0`. Boş anahtarlar da pakete girmez. */
const noEmptyLocales = {
  name: 'ds-bos-diller',
  renderChunk: (code: string) => (code.includes('": void 0') ? code.replace(/\s*"[a-z]{2}-[A-Z]{2}": void 0,?/g, '') : null),
};

/** Derlenen kütüphanelerin lisans metinleri tek dosyada toplanır. */
const licences = {
  name: 'ds-lisanslar',
  writeBundle(_: unknown, bundle: Record<string, { moduleIds?: string[] }>) {
    const roots = new Map<string, string>();
    for (const chunk of Object.values(bundle)) {
      for (const id of chunk.moduleIds ?? []) {
        const match = id.match(/^(.*node_modules\/((?:@[^/]+\/)?[^/]+))\//);
        if (match?.[1] && match[2]) roots.set(match[2], match[1]);
      }
    }
    const texts = [...roots].sort(([a], [b]) => a.localeCompare(b)).map(([name, root]) => {
      const { version, license } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as { version: string; license: string };
      let text = '';
      for (const file of ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'license']) {
        try { text = readFileSync(join(root, file), 'utf8').trim(); break; } catch { /* sıradaki ad denenir */ }
      }
      return `${name} ${version} (${license})\n\n${text}`;
    });
    if (texts.length === 0) return;
    const out = join(dirname(require.resolve('./package.json')), 'dist');
    mkdirSync(out, { recursive: true });
    writeFileSync(join(out, 'LICENSE-THIRD-PARTY.txt'), `Bu pakete derlenen kütüphaneler ve lisansları.\n\n${texts.join(`\n\n${'-'.repeat(72)}\n\n`)}\n`);
  },
};

export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  platform: 'browser',
  target: 'es2022',
  unbundle: true,
  dts: true,
  clean: true,
  deps: { onlyBundle: bundled },
  // Geliştirme uyarılarını uygulamanın derleyicisi ayıklar.
  define: { 'process.env.NODE_ENV': 'process.env.NODE_ENV' },
  plugins: [devOnly, trimBehaviors, noEmptyLocales, licences],
  banner: { js: "'use client';" },
  outputOptions: { entryFileNames: ({ name }) => `${place(name.replace('\0', ''))}.js`, chunkFileNames: ({ name }) => `${place(name.replace('\0', ''))}.js` },
});
