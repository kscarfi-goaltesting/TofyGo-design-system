import type { CSSProperties } from 'react';
import type { CharacterMotion } from '@ds/core';
import { characterFrame, trimIn } from '@ds/motion';

/** Duruşun karedeki saydam payı, CSS değişkeni olarak. Kaynağı markanın çizimidir: başka oranda bir maskot da satıra basar, yazıya aynı uzaklıkta durur. `scene`: başka bir hareketi bekleyen çizim. */
export function trimOf(motion: CharacterMotion, scene = motion): CSSProperties {
  const { top, end, bottom, start } = trimIn(scene, motion);
  return { '--_top': top, '--_end': end, '--_bottom': bottom, '--_start': start } as CSSProperties;
}
/** Bütün hareketlerin ortak payı: tam ekranda karakter bu payı kırpılmış kutuyu doldurur. */
export const frame = { '--_top': characterFrame.top, '--_inline': characterFrame.inline, '--_bottom': characterFrame.bottom } as CSSProperties;
