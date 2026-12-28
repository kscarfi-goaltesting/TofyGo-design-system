import type { Tokens } from '@ds/tokens/native';
import { transition } from '../internal/motion.ts';

/** Butonda aynı yeri paylaşan iki söz: gelen belirir, giden beklemez. İkisi üst üste okunmaz. */
export const swapped = (t: Tokens, visible: boolean) => ({
  opacity: visible ? 1 : t.opacity.hidden,
  ...transition(visible ? t.motion.fade : { ...t.motion.fade, duration: 0 }, 'opacity'),
});
