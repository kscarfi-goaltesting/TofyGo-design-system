import type { CSSProperties } from 'react';
import type { CharacterMotion } from '@ds/core';
import { sceneFrame, trimIn } from '@ds/motion';

/** Duruşun karedeki saydam payı, CSS değişkeni olarak. Kaynağı markanın çizimidir: başka oranda bir maskot da satıra basar, yazıya aynı uzaklıkta durur. `scene`: başka bir hareketi bekleyen çizim. */
export function trimOf(motion: CharacterMotion, scene = motion): CSSProperties {
  const { top, end, bottom, start } = trimIn(scene, motion);
  return { '--_top': top, '--_end': end, '--_bottom': bottom, '--_start': start } as CSSProperties;
}
/** Sahnenin penceresi, CSS değişkeni olarak: tam ekranda karakter bu payı kırpılmış kutuyu doldurur. `pose`: kalacağı pozun oranı. */
export function frameOf(scene: CharacterMotion, pose?: number): CSSProperties {
  const { peak, top, inline, bottom } = sceneFrame(scene, pose);
  return { '--_peak': peak, '--_top': top, '--_inline': inline, '--_bottom': bottom } as CSSProperties;
}
