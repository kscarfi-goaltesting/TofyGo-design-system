import { useSyncExternalStore } from 'react';
import { useApp } from '../AppProvider/context.ts';

const query = '(prefers-reduced-motion: reduce)';
const subscribe = (listener: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
};

/** Cihaz hareketi azaltıyor mu? Dinlemez, sorulduğu andaki yanıttır. */
export const devicePrefersLess = (): boolean => window.matchMedia(query).matches;

/** Cihazın ya da uygulamanın hareket azaltma isteği. */
export function useReducedMotion(): boolean {
  const device = useSyncExternalStore(subscribe, devicePrefersLess, () => false);
  return useApp().motion === 'reduce' || device;
}
