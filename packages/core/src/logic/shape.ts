import { createContext, useContext } from 'react';
import { brand } from '@ds/brand';
import type { ControlShape } from '../components/shared.ts';

/** Grubun biçimi. İçindeki butonun kendi `shape` değeri sayılmaz: bir grupta iki biçim karışmaz. */
export const GroupShapeContext = createContext<ControlShape | null>(null);

/** Kontrolün köşesi: önce grubunki, sonra kendi prop'u, sonra markanın seçtiği. */
export const useShape = (own?: ControlShape | undefined): ControlShape => useContext(GroupShapeContext) ?? own ?? brand.shape;

/**
 * Hapın ölçüsü. Köşe tek satırlık boyun yarısıdır: yazı ikinci satıra inince de o kadar kalır, kutu yumurtaya dönmez.
 * `room` iki yana eklenen paydır; yuvarlak uç yazıya yaklaşmasın diye.
 */
export const pillOf = (height: number, ratio: number): { radius: number; room: number } => ({ radius: height / 2, room: Math.round(height * ratio) });
