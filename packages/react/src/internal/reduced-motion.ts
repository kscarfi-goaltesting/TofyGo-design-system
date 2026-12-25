import { useSyncExternalStore } from 'react';
import { useApp } from '../AppProvider/context.ts';

const query = '(prefers-reduced-motion: reduce)';
const subscribe = (listener: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
};

/** Cihazın ya da uygulamanın hareket azaltma isteği. */
export function useReducedMotion(): boolean {
  const device = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  return useApp().motion === 'reduce' || device;
}
