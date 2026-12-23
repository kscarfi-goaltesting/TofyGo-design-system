/**
 * `@tofygo/art/native` için kaynak listesi. Dosyalar `import` ile bağlanır: Metro bunu görsel
 * numarasına, Vite ve webpack adrese çevirir. Türler ayrı dosyada durur; böylece kullanan
 * projede `*.webp` için tür bildirimi gerekmez.
 */
export interface NativeSource {
  readonly family: string
  readonly name: string
  /** Paket kökünden yol. */
  readonly file: string
}

interface Group {
  readonly family: string
  readonly variable: string
  readonly type: string
}

/** Arayüzün kullandıkları. Metro, bu listeden tek ad istense bile hepsini uygulamaya koyar. */
export const nativeGroups: readonly Group[] = [
  { family: 'stamp', variable: 'stampSources', type: 'CityName' },
  { family: 'printed-stamp', variable: 'printedStampSources', type: 'CityName' },
  { family: 'scene', variable: 'sceneSources', type: 'SceneName' },
  { family: 'city-view', variable: 'cityViewSources', type: 'CityName' },
  { family: 'word', variable: 'wordSources', type: 'WordName' },
  { family: 'logo', variable: 'logoSources', type: 'LogoName' },
  { family: 'lockup', variable: 'lockupSources', type: 'LockupName' },
  { family: 'neighbour', variable: 'neighbourSources', type: 'NeighbourName' },
  { family: 'pattern', variable: 'patternSources', type: 'PatternName' },
  { family: 'font', variable: 'fontSources', type: 'FontName' },
]

/** Tanıtım görseli ve örnek içerik. Ayrı kapıda durur ki uygulamayı ağırlaştırmasın. */
export const extraGroups: readonly Group[] = [
  { family: 'paw-window', variable: 'pawWindowSources', type: 'WindowName' },
  { family: 'teaching', variable: 'teachingSources', type: 'TeachingName' },
]

const camel = (text: string): string => text.replace(/[-\s]+(\w)/g, (_, letter: string) => letter.toUpperCase())
const identifier = (source: NativeSource): string =>
  camel(`${source.family}-${source.name}`).replace(/^\w/, (letter) => letter.toLowerCase())

export function nativeModule(all: readonly NativeSource[], groups: readonly Group[]): string {
  const sources = groups.flatMap(({ family }) => all.filter((source) => source.family === family))
  const imports = sources.map((source) => `import ${identifier(source)} from '../../${source.file}'`)
  const records = groups.map(({ family, variable }) => {
    const lines = sources
      .filter((source) => source.family === family)
      .map((source) => `  '${source.name}': ${identifier(source)},`)
    return `export const ${variable} = {\n${lines.join('\n')}\n}`
  })
  return `${imports.join('\n')}\n\n${records.join('\n\n')}\n`
}

export function nativeTypes(all: readonly NativeSource[], groups: readonly Group[]): string {
  const fonts = all.filter((source) => source.family === 'font').map((source) => `'${source.name}'`)
  const hasFonts = groups.some((group) => group.type === 'FontName')
  const used = groups.map((group) => group.type).filter((type) => type !== 'FontName')
  const records = groups.map(
    ({ variable, type }) => `export declare const ${variable}: Readonly<Record<${type}, NativeSource>>`,
  )
  return `import type {
${[...new Set(used)].sort().map((type) => `  ${type},`).join('\n')}
} from '../names.ts'

/** \`<Image source>\` ve \`useFonts\` için kaynak. Metro'da görsel numarasıdır. */
export type NativeSource = number

${hasFonts ? `/** Yazı yüzünün \`useFonts\` ile yüklenen adı. */\nexport type FontName = ${fonts.join(' | ')}\n\n` : ''}${records.join('\n')}
`
}
