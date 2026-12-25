// İkonlar ve eğriler markadan üretilir; hareketlerin kendisi bütün markalarda aynıdır.
import * as own from '../generated/easings.js';
import type { IconMotionEasing } from './types.ts';

export * from '../generated/index.js';
export type { IconData, IconMotion, IconMotionEasing, IconMotionKeyframe, IconMotionName, IconMotionProperty, IconMotionTrack, IconPath } from './types.ts';
export { iconMotions, motionFor, type ResolvedIconMotion } from './motion.ts';

/** Markanın dört hareket eğrisi. `settle` hedefi az aşar; opaklıkta kullanılmaz. */
export const iconEasings = own.iconEasings as Readonly<Record<IconMotionEasing, readonly [number, number, number, number]>>;
