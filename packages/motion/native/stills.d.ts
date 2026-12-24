import type { TofyMotion } from '@tofygo/core';
import type { NativeSource } from './motions.js';

/** Duran Tofy, 512 px saydam PNG: `<Image source>`. 170 px'ten büyük çizilecekse TofyStage kullan, o her boyda nettir. */
export declare const tofyStillSources: Readonly<Record<TofyMotion, NativeSource>>;
