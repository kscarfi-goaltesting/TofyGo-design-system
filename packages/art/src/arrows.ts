import { arrowSvg } from './data/arrow.ts'
import type { ArrowName } from './names.ts'
import type { SvgText } from './types.ts'

/** Öğretim çiziminin oku. Bir karede tek ok olur ve o adımın tek hareketini gösterir. */
export const arrows: Readonly<Record<ArrowName, SvgText>> = arrowSvg
