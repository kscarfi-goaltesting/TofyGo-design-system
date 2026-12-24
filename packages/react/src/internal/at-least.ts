import { useSyncExternalStore } from 'react';
import type { BreakpointName } from '@tofygo/core';
import { breakpoints } from '@tofygo/tokens';

const queries = new Map<BreakpointName, { watch: (notify: () => void) => () => void; read: () => boolean }>();
function queryFor(name: BreakpointName) {
  const known = queries.get(name);
  if (known) return known;
  const text = `(min-width: ${breakpoints[name]}px)`;
  const next = {
    watch(notify: () => void) {
      const query = window.matchMedia(text);
      query.addEventListener('change', notify);
      return () => query.removeEventListener('change', notify);
    },
    read: () => window.matchMedia(text).matches,
  };
  queries.set(name, next);
  return next;
}

/**
 * Ekran bu genişliğe ulaştı mı? Ekranın düzeni içindir: altta NavigationBar mı, yanda SideNavigation mı.
 * Bileşenin içi için CSS kap sorgusu kullanılır. Sunucuda çizilen sayfa dar başlar.
 */
export function useAtLeast(name: BreakpointName): boolean {
  const { watch, read } = queryFor(name);
  return useSyncExternalStore(watch, read, () => false);
}
