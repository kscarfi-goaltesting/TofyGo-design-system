/**
 * Fontların web ve native sürümleri.
 *
 * Web: önce yalnızca İngilizce, Türkçe ve Batı Avrupa harfleri iner; Lehçe, Çekçe, Rumence gibi
 * dillerin harfleri ayrı dosyadadır ve sayfada geçerse iner. Native: Latin harflerinin tamamı.
 */
import { existsSync, readFileSync } from 'node:fs'
import subsetFont from 'subset-font'
import { readKit } from './brand.ts'
import { readFont, type SfntFont } from './sfnt.ts'

export interface FontFace {
  /** Dosya adı ve native'de `useFonts` ile yüklenen ad. */
  readonly file: string
  readonly source: string
  readonly family: string
  readonly weight: 400 | 700
}

export const fontFaces: readonly FontFace[] = [
  { file: 'Baloo2-Bold', source: 'font/ttf/Baloo2-Bold.ttf', family: 'Baloo 2', weight: 700 },
  {
    file: 'AtkinsonNext-Regular',
    source: 'font/ttf/AtkinsonHyperlegibleNext-Regular.ttf',
    family: 'Atkinson Hyperlegible Next',
    weight: 400,
  },
  {
    file: 'AtkinsonNext-Bold',
    source: 'font/ttf/AtkinsonHyperlegibleNext-Bold.ttf',
    family: 'Atkinson Hyperlegible Next',
    weight: 700,
  },
]

const between = (first: number, last: number): string =>
  Array.from({ length: last - first + 1 }, (_, i) => String.fromCodePoint(first + i)).join('')

/** Her sayfada inen harfler. */
export const baseCharacters = [
  between(0x20, 0x7e),
  between(0xa0, 0xff),
  'ĞğİıŞşŒœŸẞ',
  '‐–—‘’‚“”„†‡•…‰′″‹›€₺™←↑→↓↔−×÷≈≠≤≥',
  '\u2009\u200a\u202f',
].join('')

/** Yalnızca sayfada geçerse inen harfler. */
export const extendedCharacters = [...between(0x100, 0x17f), ...'ȘșȚț'].filter((c) => !baseCharacters.includes(c)).join('')

/** Hizalı rakam, kesir, Türkçe i ve harf aralığı kalır; kullanılmayan süs biçimleri atılır. */
const features = ['kern', 'liga', 'ccmp', 'locl', 'mark', 'mkmk', 'tnum', 'pnum', 'frac', 'numr', 'dnom', 'case']
/** Telif ve lisans satırları dosyanın içinde kalır. */
const licenceNames = [0, 13, 14]

export interface BuiltFont {
  readonly face: FontFace
  readonly base: Buffer
  readonly extended: Buffer
  readonly native: Buffer
  readonly source: SfntFont
  readonly baseRange: string
  readonly extendedRange: string
}

const present = (font: SfntFont, text: string): string => [...text].filter((c) => font.codepoints.has(c.codePointAt(0) as number)).join('')

export async function buildFont(face: FontFace): Promise<BuiltFont> {
  const bytes = readKit(face.source)
  const source = readFont(bytes)
  const web = { targetFormat: 'woff2', keepFeatures: features, preserveNameIds: licenceNames } as const
  const latin = [...source.codepoints]
    .filter((c) => c < 0x900 || (c >= 0x1e00 && c < 0xa000))
    .map((c) => String.fromCodePoint(c))
    .join('')
  const base = present(source, baseCharacters)
  const extended = present(source, extendedCharacters)
  return {
    face,
    source,
    base: await subsetFont(bytes, base, web),
    extended: await subsetFont(bytes, extended, web),
    native: await subsetFont(bytes, latin, { targetFormat: 'sfnt', keepFeatures: features, preserveNameIds: licenceNames }),
    baseRange: unicodeRange(base),
    extendedRange: unicodeRange(extended),
  }
}

export function unicodeRange(text: string): string {
  const codes = [...new Set([...text].map((c) => c.codePointAt(0) as number))].sort((a, b) => a - b)
  const ranges: string[] = []
  let start = codes[0] as number
  let previous = start
  const hex = (value: number): string => value.toString(16).toUpperCase()
  const close = (): void => {
    ranges.push(start === previous ? `U+${hex(start)}` : `U+${hex(start)}-${hex(previous)}`)
  }
  for (const code of codes.slice(1)) {
    if (code !== previous + 1) {
      close()
      start = code
    }
    previous = code
  }
  close()
  return ranges.join(', ')
}

/** Harf genişliğinin ortalaması bu cümlelerden alınır: arayüzdeki gibi kısa İngilizce ve Türkçe. */
const sampleText = [
  'Listen once more. Which one is the bus? Take your time. Not yet. New word! Good morning, Istanbul.',
  'Tap the word you hear. The girl is under the umbrella. Where is the dog? It is on the bridge.',
  'Çocuğun bugün okuduğu ve dinlediği kelimeler burada durur. Hesabını dilediğin zaman silebilirsin.',
  'Ders yaklaşık on dakika sürer. Yeni bir şehir açıldığında sana haber veririz. Ayarlar ve bildirimler.',
].join(' ')

const averageAdvance = (font: SfntFont): number => {
  let sum = 0
  let count = 0
  for (const character of sampleText) {
    const width = font.advance(character.codePointAt(0) as number)
    if (width === null) continue
    sum += width
    count += 1
  }
  return sum / count
}

/** Liberation Sans, Arial ile aynı harf genişliklerine sahiptir ve Linux'ta hazır gelir. */
const arialLike = {
  400: '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',
  700: '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
} as const

const localNames = {
  400: ['Arial', 'ArialMT', 'Liberation Sans', 'Roboto', 'Helvetica Neue'],
  700: ['Arial Bold', 'Arial-BoldMT', 'Liberation Sans Bold', 'Roboto Bold', 'Roboto-Bold', 'Helvetica Neue Bold'],
} as const

export const fallbackFamily = (family: string): string => `${family} Fallback`

function fallbackFace({ face, source }: BuiltFont): string {
  const path = arialLike[face.weight]
  if (!existsSync(path)) throw new Error(`Yedek font ölçüsü için ${path} gerekiyor (fonts-liberation paketi).`)
  const adjust = averageAdvance(source) / averageAdvance(readFont(readFileSync(path)))
  const { ascent, descent, lineGap, unitsPerEm } = source.metrics
  const percent = (value: number): string => `${(value * 100).toFixed(2)}%`
  const override = (value: number): string => percent(value / unitsPerEm / adjust)
  return `@font-face {
  font-family: "${fallbackFamily(face.family)}";
  font-style: normal;
  font-weight: ${face.weight};
  src: ${localNames[face.weight].map((name) => `local("${name}")`).join(', ')};
  size-adjust: ${percent(adjust)};
  ascent-override: ${override(ascent)};
  descent-override: ${override(-descent)};
  line-gap-override: ${override(lineGap)};
}`
}

const webFace = (face: FontFace, file: string, range: string): string => `@font-face {
  font-family: "${face.family}";
  font-style: normal;
  font-weight: ${face.weight};
  font-display: swap;
  src: url("./${file}.woff2") format("woff2");
  unicode-range: ${range};
}`

export function fontCss(fonts: readonly BuiltFont[]): string {
  const blocks = fonts.flatMap((font) => [
    webFace(font.face, font.face.file, font.baseRange),
    webFace(font.face, `${font.face.file}-ext`, font.extendedRange),
  ])
  return `/* build/generate.ts yazar, elle değiştirme.
   Yazı ailesi sırası: "Baloo 2", "Baloo 2 Fallback" ve
   "Atkinson Hyperlegible Next", "Atkinson Hyperlegible Next Fallback".
   Yedek yüzler asıl fontla aynı yeri kaplar; font inince satırlar kaymaz. */
${[...blocks, ...fonts.map(fallbackFace)].join('\n\n')}
`
}
