import type { CSSProperties } from 'react';
import type { CharacterMotion } from '@ds/core';
import { characterFrame, characterMotions } from '@ds/motion';

/** Duruşun karedeki saydam payı, CSS değişkeni olarak. Kaynağı markanın çizimidir: başka oranda bir maskot da satıra basar, yazıya aynı uzaklıkta durur. */
export function trimOf(motion: CharacterMotion): CSSProperties {
  const { top, end, bottom, start } = characterMotions[motion].trim;
  return { '--_top': top, '--_end': end, '--_bottom': bottom, '--_start': start } as CSSProperties;
}
/** Bütün hareketlerin ortak payı: tam ekranda karakter bu payı kırpılmış kutuyu doldurur. */
export const frame = { '--_top': characterFrame.top, '--_inline': characterFrame.inline, '--_bottom': characterFrame.bottom } as CSSProperties;
