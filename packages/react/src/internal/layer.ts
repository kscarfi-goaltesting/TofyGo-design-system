import { useEffectEvent, useLayoutEffect, useRef, useState, type RefObject } from 'react';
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

/**
 * Katmana verilecek anahtar. React Aria kapanışın bittiğini geçişlerin bitmesinden anlar. Geçiş yarıda iptal olursa bunu hiç
 * öğrenemez, görünmeyen katman içindeki odakla birlikte sayfada kalır: dokunmatik cihazda açılır açılmaz kapanan pencere,
 * kapanırken dönen ekran. Anahtar o zaman değişir, katman baştan kurulur ve kapalı olduğu için hiçbir şey çizmez.
 */
export function useExitKey(open: boolean, root: RefObject<HTMLElement | null>): number {
  const [key, setKey] = useState(0);
  const lost = useEffectEvent(() => {
    if (!open && root.current) setKey(key + 1);
  });
  useLayoutEffect(() => {
    if (open || !root.current) return;
    // React Aria yalnızca kendi çizdiği iki öğeyi bekler: kökü ve pencerenin panelini.
    for (const part of [root.current, ...root.current.querySelectorAll(':scope > [data-rac]')]) for (const { finished } of part.getAnimations()) finished.catch(() => lost());
  }, [open, root]);
  return key;
}
