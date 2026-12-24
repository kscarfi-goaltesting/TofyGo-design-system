import type { TofyMotion } from '@tofygo/core';
import type { PawMotion } from '@tofygo/motion';

/** `<LottieView source>` içine olduğu gibi konur. Cihazda paketlenmiş dosyanın numarası, web'de adresidir. */
export type NativeSource = number | { readonly uri: string };

/**
 * Tofy'nin hareketleri, `.lottie`. Metro'nun bu uzantıyı tanıması gerekir: `@tofygo/motion/metro`.
 * Azaltılmış harekette aynı dosya en anlamlı karesinde durur:
 * `<LottieView source={tofyMotionSources[m]} autoPlay={false} progress={info.stillFrame / info.frames} />`
 */
export declare const tofyMotionSources: Readonly<Record<TofyMotion, NativeSource>>;

/** Dört parmak, bekleme ve damga basışı, `.lottie`. */
export declare const pawMotionSources: Readonly<Record<PawMotion, NativeSource>>;
