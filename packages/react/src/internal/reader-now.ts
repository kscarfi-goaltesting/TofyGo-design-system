import { useSyncExternalStore } from 'react';
import { useNow } from '@ds/core';

const watch = (notify: () => void) => {
  document.addEventListener('visibilitychange', notify);
  return () => document.removeEventListener('visibilitychange', notify);
};

/**
 * Okuyanın saati, dakikada bir tazelenir. Sayfa arkada kalınca durur, dönünce hemen tazelenir.
 * Sunucuda ve oradan gelen sayfanın ilk çiziminde `null`: sunucu okuyanın saatini de saat dilimini de bilmez.
 */
export function useReaderNow(live = true): number | null {
  const page = useSyncExternalStore<string | null>(watch, () => document.visibilityState, () => null);
  const now = useNow(live && page === 'visible');
  return page === null ? null : now;
}
