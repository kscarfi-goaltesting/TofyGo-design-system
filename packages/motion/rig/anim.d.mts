import type { RigClip, RigItem, RigPose } from './types.d.mts';
export const frame: (clip: RigClip, ms: number) => RigItem[];
export const sampler: (clip: RigClip) => (ms: number) => RigPose;
export const C: Record<'kahve' | 'koyu' | 'mercan' | 'krem' | 'mor' | 'sari' | 'dusk' | 'yesil' | 'morning', string>;
export const GROUND: number;
export const CX: number;
/** Pati: dört parmak ve yastık, yarıçapı 1 olan birim. */
export const PAW: number[][];
