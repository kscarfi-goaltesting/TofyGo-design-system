// Parça kitabın temasını izler. Çerçevedeki parça, çerçeveyi açan sayfaya bakar; ikisi aynı siteden gelir.
import { useSyncExternalStore } from 'react';

export const page = window.parent.document.documentElement;
const themes = ['light', 'dark', 'auto'] as const;
type Theme = (typeof themes)[number];
const watch = (tell: () => void) => {
  const eye = new MutationObserver(tell);
  eye.observe(page, { attributeFilter: ['data-theme'] });
  return () => eye.disconnect();
};
export const useBookTheme = (): Theme => useSyncExternalStore(watch, () => themes.find((theme) => theme === page.dataset.theme) ?? 'auto');
