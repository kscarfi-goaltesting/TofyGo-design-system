/** Web ve native girişinin ortak yarısı: adlar, süreler ve tipler. Dosya taşımaz. */
import type { CharacterMotion, SoundName } from '@ds/brand/names';
import * as own from '../generated/index.js';
import type { CharacterMotionInfo, EmblemMotion, EmblemMotionInfo, SoundInfo } from './types.ts';

export type * from './types.ts';

/** Karakterin hareketleri. Karakteri olmayan markada liste boştur; okumadan önce `@ds/brand` içindeki `character` değerine bak. */
export const characterMotions = own.characterMotions as Readonly<Record<CharacterMotion, CharacterMotionInfo>>;
export const emblemMotions = own.emblemMotions as Readonly<Record<EmblemMotion, EmblemMotionInfo>>;
/** 38 ses adının karşılığı. Süre ve düzey markanın ses tablosundandır. */
export const sounds = own.sounds as Readonly<Record<SoundName, SoundInfo>>;
