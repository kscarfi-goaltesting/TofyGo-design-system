import { createContext } from 'react';
import type { ViewStyle } from 'react-native';
import type { CharacterMotion } from '@ds/core';
import { standIn } from '@ds/motion';

/**
 * Sahnenin asıl hareketi. Önce nefes alan, sonra damgalayan, sonunda duran karakter üç ayrı çizimdir; damga küçük çizildiği için
 * bu ad verilmezse karakter ortada boy değiştirir.
 */
export const SceneContext = createContext<CharacterMotion | null>(null);

/** Tam ekran karakterin sığacağı boy: cümle ile butondan kalan yer. Verilmezse karakter yalnızca ekrandaki payına bakar. */
export const RoomContext = createContext<number | undefined>(undefined);

const percent = (part: number) => `${Math.round(part * 1e4) / 100}%` as const;
/** Çizimi sahnedeki karakterin boyuna ve yerine getirir. `drawn` yoksa pozdur. */
export function inScene(scene: CharacterMotion, drawn?: CharacterMotion): Pick<ViewStyle, 'transform'> | undefined {
  const stand = standIn(scene, drawn);
  return stand && { transform: [{ translateX: percent(stand.x) }, { translateY: percent(stand.y) }, { scale: stand.scale }] };
}
