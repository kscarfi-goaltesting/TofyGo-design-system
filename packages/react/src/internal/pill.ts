import { useShape, type ControlShape } from '@ds/core';

/** Kontrolün kökündeki sınıf: grubun, kendi prop'unun ya da markanın seçtiği biçim hapsa `ds-pill`. */
export const usePill = (own?: ControlShape | undefined): 'ds-pill' | false => useShape(own) === 'pill' && 'ds-pill';
