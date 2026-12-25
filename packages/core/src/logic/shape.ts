import { createContext, useContext } from 'react';
import { brand } from '@ds/brand';
import type { ControlShape, ControlSize } from '../components/shared.ts';

/** Butonların grubundan içindekilere gelen. */
export interface ControlGroup {
  shape: ControlShape;
  /** Verilmezse her buton kendi boyunu kullanır. */
  size?: ControlSize | undefined;
}

/** Grubun biçimi ve boyu. İçindeki butonun kendi `shape` ve `size` değeri sayılmaz: bir grupta iki biçim ve iki boy karışmaz. */
export const ControlGroupContext = createContext<ControlGroup | null>(null);

/** Kontrolün köşesi: önce grubunki, sonra kendi prop'u, sonra markanın seçtiği. */
export const useShape = (own?: ControlShape | undefined): ControlShape => useContext(ControlGroupContext)?.shape ?? own ?? brand.shape;

/** Butonun boyu: önce grubunki, sonra kendi prop'u. */
export const useGroupSize = (own?: ControlSize | undefined): ControlSize | undefined => useContext(ControlGroupContext)?.size ?? own;

/**
 * Hapın ölçüsü. Köşe tek satırlık boyun yarısıdır: yazı ikinci satıra inince de o kadar kalır, kutu yumurtaya dönmez.
 * `room` iki yana eklenen paydır; yuvarlak uç yazıya yaklaşmasın diye.
 */
export const pillOf = (height: number, ratio: number): { radius: number; room: number } => ({ radius: height / 2, room: Math.round(height * ratio) });
