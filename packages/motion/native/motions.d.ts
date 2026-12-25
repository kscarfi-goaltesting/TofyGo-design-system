import type { CharacterMotion } from '@ds/brand/names';
import type { EmblemMotion } from '@ds/motion';

/** `<LottieView source>` içine olduğu gibi konur. Cihazda paketlenmiş dosyanın numarası, web'de adresidir. */
export type NativeSource = number | { readonly uri: string };

/**
 * Karakterin hareketleri, `.lottie`. Metro'nun bu uzantıyı tanıması gerekir: `@ds/motion/metro`.
 * Azaltılmış harekette aynı dosya en anlamlı karesinde durur:
 * `<LottieView source={characterMotionSources[m]} autoPlay={false} progress={info.stillFrame / info.frames} />`
 */
export declare const characterMotionSources: Readonly<Record<CharacterMotion, NativeSource>>;

/** Dört parçanın dolması, bekleme ve damga basışı, `.lottie`. */
export declare const emblemMotionSources: Readonly<Record<EmblemMotion, NativeSource>>;
