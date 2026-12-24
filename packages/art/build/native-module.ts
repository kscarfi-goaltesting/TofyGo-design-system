/**
 * `@tofygo/art/native` modülleri. Aynı adlar iki ayrı dosyada durur, çünkü derleyiciler
 * görsele farklı yoldan ulaşır:
 *
 * - `index.js`: Metro ve Jest. Görsel, istendiği anda `require` ile bağlanır. Böylece testte
 *   kullanılmayan bir font ya da resim okunmaz.
 * - `web.js`: Vite gibi web derleyicileri (Storybook'un native görünümü). `import` kullanır.
 *
 * Türler tek dosyadadır ve hiçbir şeyi içe almaz; kullanan projede `*.webp` bildirimi gerekmez.
 */
export interface NativeFile {
  readonly family: string
  readonly name: string
  /** Paket kökünden yol. */
  readonly file: string
  /** Görselin piksel boyu. Fontta yoktur. */
  readonly size?: { readonly width: number; readonly height: number }
}

interface Group {
  readonly family: string
  readonly variable: string
}

/** Arayüzün kullandıkları. Metro, bu listeden tek ad istense bile hepsini uygulamaya koyar. */
export const nativeGroups: readonly Group[] = [
  { family: 'stamp', variable: 'stampSources' },
  { family: 'printed-stamp', variable: 'printedStampSources' },
  { family: 'scene', variable: 'sceneSources' },
  { family: 'city-view', variable: 'cityViewSources' },
  { family: 'word', variable: 'wordSources' },
  { family: 'logo', variable: 'logoSources' },
  { family: 'lockup', variable: 'lockupSources' },
  { family: 'neighbour', variable: 'neighbourSources' },
  { family: 'pose', variable: 'poseSources' },
  { family: 'pattern', variable: 'patternSources' },
  { family: 'font', variable: 'fontSources' },
]

/** Tanıtım görseli ve örnek içerik. Ayrı kapıda durur ki uygulamayı ağırlaştırmasın. */
export const extraGroups: readonly Group[] = [
  { family: 'paw-window', variable: 'pawWindowSources' },
  { family: 'teaching', variable: 'teachingSources' },
]

const key = (name: string): string => (/^[a-z]+$/.test(name) ? name : `'${name}'`)
const membersOf = (files: readonly NativeFile[], family: string): NativeFile[] => files.filter((file) => file.family === family)

/** Metro ve Jest için. */
export function metroModule(files: readonly NativeFile[], groups: readonly Group[]): string {
  return groups
    .map(({ family, variable }) => {
      const lines = membersOf(files, family).map(
        ({ name, file }) => `  get ${key(name)}() {\n    return require('../${file}')\n  },`,
      )
      return `export const ${variable} = {\n${lines.join('\n')}\n}\n`
    })
    .join('\n')
}

/** Web derleyicileri için. Adres, native'deki gibi boyuyla birlikte verilir. */
export function webModule(files: readonly NativeFile[], groups: readonly Group[]): string {
  const used = groups.flatMap(({ family }) => membersOf(files, family))
  const id = (file: NativeFile): string =>
    `${file.family}-${file.name}`.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase())
  const imports = used.map((file) => `import ${id(file)} from '../${file.file}'`).join('\n')
  const records = groups.map(({ family, variable }) => {
    const lines = membersOf(files, family).map((file) => {
      const value = file.size === undefined ? id(file) : `image(${id(file)}, ${file.size.width}, ${file.size.height})`
      return `  ${key(file.name)}: ${value},`
    })
    return `export const ${variable} = /* @__PURE__ */ (() => ({\n${lines.join('\n')}\n}))()\n`
  })
  return `${imports}

// Expo'nun web derlemesi sayı verir, Vite adres verir. İkisi de \`<Image source>\` içine konur.
const image = (source, width, height) => (typeof source === 'string' ? { uri: source, width, height } : source)

${records.join('\n')}`
}

export function nativeTypes(files: readonly NativeFile[], groups: readonly Group[]): string {
  const records = groups.map(({ family, variable }) => {
    const names = membersOf(files, family).map(({ name }) => `  | '${name}'`)
    const value = family === 'font' ? 'FontFile' : 'NativeImage'
    return `export declare const ${variable}: Readonly<\n  Record<\n${names.map((name) => `  ${name}`).join('\n')},\n    ${value}\n  >\n>\n`
  })
  const hasFonts = groups.some(({ family }) => family === 'font')
  return `/** \`<Image source>\` içine olduğu gibi konur. Görsel üç kat çözünürlüktedir; boyu her zaman sen ver. */
export type NativeImage = number | { readonly uri: string; readonly width: number; readonly height: number }
${hasFonts ? '\n/** Expo\'nun `useFonts` işlevine konur: `useFonts(fontSources)`. */\nexport type FontFile = number | string\n' : ''}
${records.join('\n')}`
}
