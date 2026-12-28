import { useRef } from 'react';
import { useLocale } from '@ds/core';
import { useScope } from '../AppProvider/context.ts';
import { useReducedMotion } from './reduced-motion.ts';

/**
 * Gövdeye çizilen kökün taşıdıkları: tetikleyicinin temasını, kitlesini, kontrastını ve dilini yitirmesin.
 * Hareketi azaltan cihazda da `data-motion` yazılır: CSS kapanırken gidilecek yolu ancak böyle kaldırır.
 */
export function useLayer() {
  const ref = useRef<HTMLElement>(null);
  const { tag } = useLocale();
  return { ref, locale: tag, root: { ...useScope(), 'data-motion': useReducedMotion() ? 'reduce' : undefined, lang: tag } };
}
