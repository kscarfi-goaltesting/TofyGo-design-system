/** Web ve native girişinin ortak yarısı: adlar, süreler ve tipler. Dosya taşımaz. */
import type { CharacterMotion } from '@ds/brand/names';
import * as own from '../generated/index.js';
import type { CharacterMotionInfo, EmblemMotion, EmblemMotionInfo } from './types.ts';

export type * from './types.ts';

/** Karakterin hareketleri. Karakteri olmayan markada liste boştur; okumadan önce `@ds/brand` içindeki `character` değerine bak. */
export const characterMotions = own.characterMotions as Readonly<Record<CharacterMotion, CharacterMotionInfo>>;
/** Bütün hareketlerin ortak saydam payı: karakter tam ekranda bu payı kırpılmış kutuyu doldurur. */
export const characterFrame: Readonly<{ top: number; inline: number; bottom: number }> = own.characterFrame;
/** Figürün penceresinden geniş çizilen pozlar: tam ekranda karenin bütün enini kullanırlar. */
export const widePoses: readonly string[] = own.widePoses;
export const emblemMotions = own.emblemMotions as Readonly<Record<EmblemMotion, EmblemMotionInfo>>;
