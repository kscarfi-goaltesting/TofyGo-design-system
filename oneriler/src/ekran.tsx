/// <reference types="vite/client" />
import { lazy, StrictMode, Suspense, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { createPlayer } from '@ds/player';
import { AppProvider } from '@ds/react';
import '@ds/art/fonts.css';
import '@ds/react/styles.css';
import './ortak/kok.css';

const pages: Record<string, () => Promise<{ default: ComponentType }>> = {
  damga: () => import('./damga/Damga.tsx'),
  sokak: () => import('./sokak/Sokak.tsx'),
  ezgi: () => import('./ezgi/Ezgi.tsx'),
};
/** Küçük öneriler `src/oneri/<id>.tsx` dosyasındadır: bugünkü hâl `Once`, önerilen `Sonra`. */
const small = import.meta.glob<{ Once: ComponentType; Sonra: ComponentType }>('./oneri/*.tsx');
const query = new URLSearchParams(location.search);
const Page = lazy(async () => {
  const id = query.get('o') ?? 'damga';
  if (pages[id]) return pages[id]();
  const both = await small[`./oneri/${id}.tsx`]!();
  return { default: query.get('hal') === 'once' ? both.Once : both.Sonra };
});
const player = createPlayer();
player.settings.set({ effects: query.get('ses') !== '0', haptics: query.get('ses') !== '0' });
const pick = <T extends string>(name: string, all: readonly T[]) => all.find((value) => value === query.get(name));

createRoot(document.getElementById('kok')!).render(
  <StrictMode>
    <AppProvider theme={pick('tema', ['light', 'dark'])} audience={pick('kitle', ['child', 'adult'])} motion={pick('hareket', ['reduce', 'auto'])} player={player}>
      <Suspense
        fallback={
          <p className="bekle" lang="tr">
            Ekran yükleniyor
          </p>
        }
      >
        <Page />
      </Suspense>
    </AppProvider>
  </StrictMode>,
);
