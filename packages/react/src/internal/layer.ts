import { useRef } from 'react';
import { useLocale } from '@tofygo/core';
import { useScope } from '../TofyProvider/context.ts';

/** Gövdeye çizilen kökün taşıdıkları: tetikleyicinin temasını, kitlesini, kontrastını ve dilini yitirmesin. */
export function useLayer() {
  const ref = useRef<HTMLElement>(null);
  const { tag } = useLocale();
  return { ref, locale: tag, root: { ...useScope(), lang: tag } };
}
