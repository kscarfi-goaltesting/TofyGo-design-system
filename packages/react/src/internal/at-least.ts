import { useSyncExternalStore } from 'react';
import type { BreakpointName } from '@tofygo/core';
import { breakpoints } from '@tofygo/tokens';

const queries = new Map<string, { watch: (notify: () => void) => () => void; read: () => boolean }>();
function queryFor(name: BreakpointName, side: 'width' | 'height') {
  const text = `(min-${side}: ${breakpoints[name]}px)`;
  const known = queries.get(text);
  if (known) return known;
  const next = {
    watch(notify: () => void) {
      const query = window.matchMedia(text);
      query.addEventListener('change', notify);
      return () => query.removeEventListener('change', notify);
    },
    read: () => window.matchMedia(text).matches,
  };
  queries.set(text, next);
  return next;
}

/**
 * Ekran bu genişliğe ulaştı mı? Ekranın düzeni içindir: altta NavigationBar mı, yanda SideNavigation mı.
 * `height` verilirse ekranın boyuna bakar: yatay telefonda büyük çizim küçülür ya da yana geçer.
 * Bileşenin içi için CSS kap sorgusu kullanılır. Sunucuda çizilen sayfa dar başlar.
 */
export function useAtLeast(name: BreakpointName, side: 'width' | 'height' = 'width'): boolean {
  const { watch, read } = queryFor(name, side);
  return useSyncExternalStore(watch, read, () => false);
}
