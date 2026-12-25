import { createContext, type CSSProperties } from 'react';
import type { CharacterMotion } from '@ds/core';
import { standIn } from '@ds/motion';

/**
 * Sahnenin asıl hareketi. Önce nefes alan, sonra damgalayan, sonunda duran karakter üç ayrı çizimdir; damga küçük çizildiği için
 * bu ad verilmezse karakter ortada boy değiştirir.
 */
export const SceneContext = createContext<CharacterMotion | null>(null);

const percent = (part: number) => `${Math.round(part * 1e4) / 100}%`;
/** Çizimi sahnedeki karakterin boyuna ve yerine getirir. `drawn` yoksa pozdur. */
export function inScene(scene: CharacterMotion, drawn?: CharacterMotion): Pick<CSSProperties, 'translate' | 'scale'> | undefined {
  const stand = standIn(scene, drawn);
  return stand && { translate: `${percent(stand.x)} ${percent(stand.y)}`, scale: `${stand.scale}` };
}
