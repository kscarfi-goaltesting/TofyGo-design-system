import type { SoundName, TofyMotion } from '@tofygo/core';
import { pawLoaders, soundLoaders, stillLoaders, tofyLoaders } from './loaders.ts';
import type { PawMotion } from './types.ts';

export { pawMotions, tofyMotions } from './motions.ts';
export { sounds } from './sounds.ts';
export type {
  MotionManifest,
  MotionManifestEntry,
  MotionSize,
  PawMotion,
  PawMotionInfo,
  SoundInfo,
  SoundKind,
  TofyMotionInfo,
} from './types.ts';

/** Hareketin Lottie verisi. Her hareket ayrı parçadır; istenmeden hiçbiri inmez. */
export const loadTofyMotion = (name: TofyMotion): Promise<object> => tofyLoaders[name]().then((m) => m.default);

/** En anlamlı karenin SVG metni. Hareket gelene kadar ve azaltılmış harekette bu çizilir. */
export const loadTofyStill = (name: TofyMotion): Promise<string> => stillLoaders[name]().then((m) => m.default);

/** Dört parmak, yükleme ve damga basışı. */
export const loadPawMotion = (name: PawMotion): Promise<object> => pawLoaders[name]().then((m) => m.default);

const turn: Partial<Record<SoundName, number>> = {};

/** Sesin adresi. Birden fazla çeşidi olan ses her istekte sıradakini verir: yirmi soruda kulak yorulmaz. */
export const loadSound = (name: SoundName): Promise<string> => {
  const variants = soundLoaders[name];
  const at = turn[name] ?? 0;
  turn[name] = (at + 1) % variants.length;
  return variants[at]!().then((m) => m.default);
};
