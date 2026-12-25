import type { CharacterMotion } from '@ds/brand/names';
import type { NativeSource } from './motions.js';

/** Duran karakter, 512 px saydam PNG: `<Image source>`. 170 px'ten büyük çizilecekse CharacterStage kullan, o her boyda nettir. */
export declare const characterStillSources: Readonly<Record<CharacterMotion, NativeSource>>;
