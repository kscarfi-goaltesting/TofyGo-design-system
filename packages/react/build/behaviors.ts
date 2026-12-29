// React Aria'dan ne alıyoruz: kullanmadığımız dalları derlemeden önce ayıklayan eklentiler.
// Yayınlanan paket, testler ve Storybook aynı listeyi kullanır; denenen kod ile kurulan kod aynıdır.

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import optimizeLocales from '@react-aria/optimize-locales-plugin';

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

/**
 * Listelerin satırlarını React Aria'nın bileşenleri toplar ve hazır verir. React Stately'nin eski toplayıcısı hiç çalışmaz, pakete girmez.
 * Bir gün çağrılırsa sessizce boş liste çizmez, hata verir.
 */
const oneCollector = {
  name: 'ds-toplayici',
  resolveId: (id: string, from?: string) => /\/CollectionBuilder\.m?js$/.test(id) && from?.includes('/react-stately/') ? '\0stately-collector' : null,
  load: (id: string) => id === '\0stately-collector' ? 'export class CollectionBuilder {}' : null,
};

/**
 * React Aria'nın bizde hiç çalışmayan özellikleri: liste satırında bağlantı, uzun basış, sağ tık menüsü, sürükleyip bırakma.
 * Bileşenlerimiz bunları prop olarak almaz. Biri gerekirse satırı buradan silinir, gerçeği pakete geri girer.
 */
const unused: Record<string, string> = {
  'react-aria/dist/private/utils/openLink': `
    const router = { isNative: true, open() {}, useHref: (href) => href };
    export const openLink = Object.assign(() => {}, { isOpening: false });
    export const useRouter = () => router;
    export const useLinkProps = () => ({});
    export const handleLinkClick = () => {};`,
  'react-aria/dist/private/interactions/useLongPress': 'export const useLongPress = () => ({ longPressProps: {} });',
  'react-aria/dist/private/interactions/useContextMenu': 'export const useContextMenu = () => ({ contextMenuProps: {} });',
  'react-aria-components/dist/private/DragAndDrop': `
    import { createContext } from 'react';
    export const DragAndDropContext = createContext({});
    export const DropIndicatorContext = createContext(null);
    export const useDndPersistedKeys = () => undefined;
    export const useRenderDropIndicator = () => undefined;`,
};
const noUnusedFeatures = {
  name: 'ds-kullanilmayanlar',
  load: (id: string) => unused[id.replace(/^.*node_modules\//, '').replace(/\.m?js$/, '')] ?? null,
  /** Sürüklemenin listenin içindeki kolları. Satırlar değişirse derleme durur. */
  transform(code: string, id: string) {
    if (!/react-aria-components\/dist\/private\/ListBox\.m?js$/.test(id)) return null;
    let found = 0;
    const next = code.replace(/\b(?:isListDraggable|isListDroppable|dragState|dropState) && dragAndDropHooks\b/g, () => (found++, 'false'));
    if (found !== 4) throw new Error(`ListBox içinde sürüklemenin 4 kolu beklenirken ${found} bulundu: build/behaviors.ts`);
    return next;
  },
};

/** React Aria, listenin sonuna gelince devamını yükleyen iki satırı kaldırılabilir diye işaretlemeyi unutmuş: kullanılmadan pakete girerlerdi. Eşleri işaretlidir. */
const pureParts = {
  name: 'ds-saf-parcalar',
  transform: (code: string, id: string) => (id.includes('/react-aria-components/') ? code.replace(/= (?=\(0, \$[\w$]+\$createLeafComponent\)\()/g, '= /*#__PURE__*/ ') : null),
};

/** React Aria gölge DOM desteğini bir anahtarla açar, biz hiç açmayız. Anahtarın yerine `false` yazılır, kullanılmayan kolları pakete girmez. */
const noShadowDom = {
  name: 'ds-golge-dom',
  transform: (code: string, id: string) => id.includes('/node_modules/') && code.includes('$shadowDOM)()') ? code.replace(/\(0, \$[\w$]+\$shadowDOM\)\(\)/g, 'false') : null,
};

/** Rolldown ve Vite eklentisi olarak verilir. */
export const trimBehaviors = [nativeStore, oneCalendar, oneCollector, noUnusedFeatures, pureParts, noShadowDom, optimizeLocales.rolldown({ locales: ['tr-TR', 'en-US'] })];

/**
 * Vite önceden hazırladığı paketleri saklar ve eklentinin yalnızca adına bakar. Ada bu dosyanın özeti eklenir:
 * dosya değişince eski hâl sunulmaz.
 */
const mark = { name: `ds-davranis-${createHash('sha256').update(readFileSync(new URL(import.meta.url))).digest('hex').slice(0, 8)}` };
export const trimmedDeps = { rolldownOptions: { plugins: [mark, ...trimBehaviors] } };
