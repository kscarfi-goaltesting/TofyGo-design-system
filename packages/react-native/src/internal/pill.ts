import { pillOf, useShape, type ControlShape } from '@ds/core';
import { useTokens } from '../AppProvider/context.ts';

/**
 * Kontrolün köşesi ve yan payı. `rounded` biçimde köşe verilen token'dır ve pay yoktur; hapta ikisi de boydan çıkar.
 * Köşe tek satırın yarısıdır: yazı ikinci satıra inince kutu yumurtaya dönmez.
 */
export function usePill(own: ControlShape | undefined, height: number, radius: number): { pill: boolean; radius: number; room: number } {
  const { room } = useTokens().pill;
  const pill = useShape(own) === 'pill';
  return { pill, ...(pill ? pillOf(height, room) : { radius, room: 0 }) };
}
