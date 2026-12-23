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
