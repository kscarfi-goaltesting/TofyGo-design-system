// Çerçevedeki ekranın kökü: kitabın teması, tek isteği dışarıdaki kutunun `data-…` özniteliğidir.
import { useEffect, useLayoutEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppProvider } from '@ds/react';
import { page, useBookTheme } from './tema.ts';

/** Çerçeveyi saran kutu. Sayfa tek başına açılırsa yoktur. */
export const host = window.frameElement?.parentElement ?? undefined;

/** Kutunun özniteliği değiştikçe çağrılır. */
export function useAsked(name: string, answer: (value: string) => void): void {
  useEffect(() => {
    if (!host) return;
    const eye = new MutationObserver(() => answer(host.dataset[name]!));
    eye.observe(host, { attributeFilter: [`data-${name}`] });
    return () => eye.disconnect();
  }, [name, answer]);
}

function Frame({ audience, children }: { audience: 'child' | 'adult'; children: ReactNode }) {
  const theme = useBookTheme();
  // Kaydırma çubuğu ve boş zemin de sayfanın temasındadır.
  useLayoutEffect(() => void (document.documentElement.style.colorScheme = getComputedStyle(page).colorScheme), [theme]);
  return (
    <AppProvider theme={theme} audience={audience}>
      {children}
    </AppProvider>
  );
}
export const show = (audience: 'child' | 'adult', screen: ReactNode) => createRoot(document.body).render(<Frame audience={audience}>{screen}</Frame>);
