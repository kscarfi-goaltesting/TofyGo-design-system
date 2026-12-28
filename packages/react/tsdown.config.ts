import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import optimizeLocales from '@react-aria/optimize-locales-plugin';
import { defineConfig } from 'tsdown';
import { devOnly } from '../../scripts/lib/dev-only.ts';

const require = createRequire(import.meta.url);
/** Pakete derlenen kütüphaneler. Listede olmayan biri sızarsa derleme durur: her birinin lisansı da pakete yazılır. */
const bundled = ['react-aria-components', 'react-aria', 'react-stately', '@internationalized/date', '@internationalized/string', 'clsx', 'lottie-web'];

/** `node_modules/.pnpm/…/node_modules/react-aria/dist/x` → `vendor/react-aria/dist/x`. npm, paketin içindeki `node_modules` klasörünü atar. */
const place = (name: string) => name.replace(/^.*node_modules\//, 'vendor/').replaceAll('@', '');

/** React 19 bunu kendisi verir. Paketin eski sürümler için yazılmış hâli tarayıcıda `require` ister. */
const nativeStore = {
  name: 'ds-store',
  resolveId: (id: string) => /^use-sync-external-store\/shim(\/index\.js)?$/.test(id) ? '\0react-store' : null,
  load: (id: string) => id === '\0react-store' ? "export { useSyncExternalStore } from 'react';" : null,
};

/** İki dilimiz de miladi takvim kullanır. Tarih kütüphanesinin öbür takvimleri pakete girmez. */
const oneCalendar = {
  name: 'ds-takvim',
  resolveId: (id: string, from?: string) => from?.includes('@internationalized/date') && /\/(Buddhist|Ethiopic|Hebrew|Indian|Islamic|Japanese|Persian|Taiwan)Calendar\.m?js$/.test(id) ? '\0other-calendars' : null,
  load: (id: string) => id === '\0other-calendars' ? ['Buddhist', 'Ethiopic', 'EthiopicAmeteAlem', 'Coptic', 'Hebrew', 'Indian', 'IslamicCivil', 'IslamicTabular', 'IslamicUmalqura', 'Japanese', 'Persian', 'Taiwan'].map((name) => `export { GregorianCalendar as ${name}Calendar } from '@internationalized/date';`).join('\n') : null,
};

/** Etiket listesi yalnızca `TagInput` içindedir ve orada seçim yoktur. "3 öğe seçildi" duyurusu pakete girmez. */
const noSelectionSpeech = {
  name: 'ds-secim-duyurusu',
  resolveId: (id: string) => /\/useGridSelectionAnnouncement\.m?js$/.test(id) ? '\0selection-speech' : null,
  load: (id: string) => id === '\0selection-speech' ? 'export const useGridSelectionAnnouncement = () => {};' : null,
};

/**
 * Listelerin satırlarını React Aria'nın bileşenleri toplar ve hazır verir. React Stately'nin eski toplayıcısı hiç çalışmaz, pakete girmez.
 * Bir gün çağrılırsa sessizce boş liste çizmez, hata verir.
 */
const oneCollector = {
  name: 'ds-toplayici',
  resolveId: (id: string, from?: string) => /\/CollectionBuilder\.m?js$/.test(id) && from?.includes('/react-stately/') ? '\0stately-collector' : null,
  load: (id: string) => id === '\0stately-collector' ? 'export class CollectionBuilder {}' : null,
};

/** React Aria gölge DOM desteğini bir anahtarla açar, biz hiç açmayız. Anahtarın yerine `false` yazılır, kullanılmayan kolları pakete girmez. */
const noShadowDom = {
  name: 'ds-golge-dom',
  transform: (code: string, id: string) => id.includes('/node_modules/') && code.includes('$shadowDOM)()') ? code.replace(/\(0, \$[\w$]+\$shadowDOM\)\(\)/g, 'false') : null,
};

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
  plugins: [devOnly, nativeStore, oneCalendar, noSelectionSpeech, oneCollector, noShadowDom, optimizeLocales.rolldown({ locales: ['tr-TR', 'en-US'] }), noEmptyLocales, licences],
  banner: { js: "'use client';" },
  outputOptions: { entryFileNames: ({ name }) => `${place(name.replace('\0', ''))}.js`, chunkFileNames: ({ name }) => `${place(name.replace('\0', ''))}.js` },
});
