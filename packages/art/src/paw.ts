export interface Toe {
  readonly cx: number
  readonly cy: number
  readonly rx: number
  readonly ry: number
  /** Derece. Parmak kendi merkezi çevresinde döner. */
  readonly rotate: number
}

export interface PawShape {
  readonly viewBox: string
  readonly pad: string
  /** Parmakların sırası değişmez: reading, listening, speaking, writing. */
  readonly toes: readonly [reading: Toe, listening: Toe, speaking: Toe, writing: Toe]
}

/** Pati izi: `site/kit/pati/TofyGo-pati-koyu.svg` ile aynı geometri. İlerleme, dev iz ve maskeler bunu okur. */
export const pawShape: PawShape = {
  viewBox: '0 0 480 384',
  pad: 'M240 167c96 0 160 58 160 122 0 48-36 73-84 73-28 0-48-12-76-12s-48 12-76 12c-48 0-84-25-84-73 0-64 64-122 160-122z',
  toes: [
    { cx: 76, cy: 152, rx: 46, ry: 54, rotate: -24 },
    { cx: 182, cy: 78, rx: 44, ry: 58, rotate: -6 },
    { cx: 298, cy: 78, rx: 44, ry: 58, rotate: 6 },
    { cx: 404, cy: 152, rx: 46, ry: 54, rotate: 24 },
  ],
}

/** Pati penceresinin ölçüleri, `pawShape` biriminde. Kitteki `iz/TofyGo-pencere-bos.png` üstünde ölçüldü. */
export const pawWindow = {
  /** Penceredeki parmak işarettekinin 1,08 katıdır; ortası yerinde kalır. */
  toeScale: 1.08,
  /** Night Train çerçeve: pati genişliğinin %1,2'si. Büyümüş parmağın dışına çizilir. */
  frame: 5.76,
  /** Pencerenin en küçük genişliği (px). Altında düz pati kullanılır. */
  minWidth: 480,
} as const

/** Şehir kesitinin genişliği ve yüksekliği, sahnenin biriminde. Yükseklik sahnenin tamamıdır. */
export const cityViewSize = { width: 1600, height: 1880 } as const

/**
 * Şehir kesitinin (`loadCityView`, native'de `cityViewSources`) o parmaktaki yeri, `pawShape`
 * biriminde. Kesit dönmez; yalnızca parmağın biçimi eğiktir.
 */
export function cityViewBox(toe: Toe): { x: number; y: number; width: number; height: number } {
  const height = toe.ry * 2.28
  const width = (height * cityViewSize.width) / cityViewSize.height
  return { x: toe.cx - width / 2, y: toe.cy - height / 2, width, height }
}
