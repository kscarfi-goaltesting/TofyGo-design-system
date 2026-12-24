/**
 * Marka deposundaki çizimlerden ve fontlardan paketin bütün dosyalarını üretir.
 *
 *   pnpm --filter @tofygo/art generate
 *
 * Marka deposu yalnızca okunur. Yazdıkları: `assets/`, `native/`, `src/data/`, `sources.json`.
 */
import { createHash } from 'node:crypto'
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { gzipSync } from 'node:zlib'
import {
  assertBrandCommit,
  boxFor,
  brandRepository,
  drawings,
  iconFiles,
  nativeBoxFor,
  packageRoot,
  pawSource,
  pictures,
  readKit,
  type Drawing,
  type Family,
  type Picture,
} from './brand.ts'
import { compareDrawings, fileUri, openBrowser, sizeOf, svgUri, toFlatWebp, toWebp } from './browser.ts'
import { buildFont, fontCss, fontFaces } from './fonts.ts'
import { appearanceLimits } from './limits.ts'
import {
  extraGroups,
  metroModule,
  nativeGroups,
  nativeTypes,
  webModule,
  type NativeFile,
} from './native-module.ts'
import { aspectRatio, prepareSvg, referenceSvg } from './svg.ts'

interface Entry {
  file: string
  source: string
  sourceSha256: string
  sha256: string
  bytes: number
  gzip?: number
  work: string
  difference?: { width: number; height: number; changed: number; lost: number; mean: number }
}

const generatedNote = '// build/generate.ts yazar, elle değiştirme.\n'
const entries: Entry[] = []
const natives: NativeFile[] = []
const sha256 = (bytes: Uint8Array | string): string => createHash('sha256').update(bytes).digest('hex')

function save(path: string, content: Uint8Array | string): void {
  const target = join(packageRoot, path)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, content)
}

function record(file: string, content: Uint8Array | string, source: string, work: string, more: Partial<Entry> = {}): void {
  save(file, content)
  const text = file.endsWith('.svg') || file.endsWith('.css')
  entries.push({
    file,
    source: `site/kit/${source}`,
    sourceSha256: sha256(readKit(source)),
    sha256: sha256(content),
    bytes: Buffer.byteLength(content),
    ...(text ? { gzip: gzipSync(content, { level: 9 }).length } : {}),
    work,
    ...more,
  })
}

const dataModule = (type: 'SvgText' | 'ImageUrl', value: string): string => {
  if (value.includes("'") || value.includes('\\')) throw new Error('Veri modülünde kaçış gerektiren karakter var.')
  return `${generatedNote}import type { ${type} } from '../../types.ts'\n\nconst art: ${type} = '${value}'\nexport default art\n`
}

const commit = assertBrandCommit()
for (const folder of ['assets', 'native', 'src/data']) rmSync(join(packageRoot, folder), { recursive: true, force: true })

const { browser, page } = await openBrowser()
const prepared = new Map<Drawing, string>()

// 1. Vektör çizimler: küçült, özgünle karşılaştır, native görselini özgünden çıkar.
for (const drawing of drawings) {
  const original = readKit(drawing.source).toString('utf8')
  const { svg, segmentsBefore, segmentsAfter } = prepareSvg(original, drawing)
  const reference = referenceSvg(original, drawing)
  const ratio = aspectRatio(reference)
  if (Math.abs(ratio - aspectRatio(svg)) > 1e-6) throw new Error(`${drawing.family}/${drawing.name}: oran değişti.`)

  const box = boxFor(ratio, drawing.compareSize)
  const difference = await compareDrawings(page, svgUri(reference), svgUri(svg), box.width, box.height)
  const limit = appearanceLimits[drawing.family]
  if (difference.lost > limit.lost || difference.mean > limit.mean) {
    throw new Error(`${drawing.family}/${drawing.name}: özgünden fazla uzak (${JSON.stringify(difference)}).`)
  }

  prepared.set(drawing, svg)
  const work = drawing.simplify === undefined ? 'minified' : `simplified: ${segmentsBefore} → ${segmentsAfter} segments`
  record(`assets/${drawing.family}/${drawing.name}.svg`, svg, drawing.source, work, {
    difference: {
      ...box,
      changed: Number(difference.changed.toFixed(6)),
      lost: Number(difference.lost.toFixed(6)),
      mean: Number(difference.mean.toFixed(3)),
    },
  })
  // Logolar ve oklar birkaç satırdır; tek dosyada durur (3. adım).
  if (drawing.family !== 'logo' && drawing.family !== 'arrow') {
    save(`src/data/${drawing.family}/${drawing.name}.ts`, dataModule('SvgText', svg))
  }

  if (drawing.nativeSize !== undefined) {
    const { width, height } = nativeBoxFor(ratio, drawing.nativeSize)
    const webp = await toFlatWebp(page, svgUri(reference), width, height)
    const file = `assets/native/${drawing.family}/${drawing.name}.webp`
    record(file, webp, drawing.source, `drawn at ${width} × ${height}, 256 colours, lossless WebP`)
    natives.push({ family: drawing.family, name: drawing.name, file, size: { width, height } })
  }
}

// 2. Kitte yalnızca piksel olarak duran görseller. Web ve native aynı dosyayı kullanır.
for (const picture of pictures) {
  const type = picture.source.endsWith('.png') ? 'image/png' : 'image/jpeg'
  const uri = fileUri(readKit(picture.source), type)
  const size = await sizeOf(page, uri)
  if (Math.abs(size.width / size.height - picture.width / picture.height) > 0.002) {
    throw new Error(`${picture.family}/${picture.name}: oran değişirdi (${size.width} × ${size.height}).`)
  }
  const flat = picture.family === 'paw-window'
  const webp = flat
    ? await toFlatWebp(page, uri, picture.width, picture.height)
    : await toWebp(page, uri, picture.width, picture.height, 0.86)
  const file = `assets/${picture.family}/${picture.name}.webp`
  const work = flat ? '256 colours, lossless WebP' : 'WebP, quality 86'
  record(file, webp, picture.source, `resized to ${picture.width} × ${picture.height}, ${work}`)
  save(`src/data/${picture.family}/${picture.name}.ts`, dataModule('ImageUrl', fileUri(webp, 'image/webp')))
  natives.push({
    family: picture.family,
    name: picture.name,
    file,
    size: { width: picture.width, height: picture.height },
  })
}
await browser.close()

// 3. Küçük çizimler ve parça parça yüklenen dosyaların listesi.
save('src/data/logo.ts', logoModule(byFamily('logo')))
save('src/data/arrow.ts', arrowModule(byFamily('arrow')))
save('src/data/files.ts', filesModule())

// 4. Uygulama ve site simgeleri: olduğu gibi.
for (const { file, source } of iconFiles) record(`assets/app-icon/${file}`, readKit(source), source, 'copied')

// 5. Pati izi. Sayıları `src/paw.ts` içine elle yazıldı; test onu bu dosyayla karşılaştırır.
record('assets/paw/paw.svg', readKit(pawSource), pawSource, 'copied; src/paw.ts holds the same geometry')

// 6. Fontlar.
const fonts = await Promise.all(fontFaces.map(buildFont))
for (const font of fonts) {
  record(`assets/font/${font.face.file}.woff2`, font.base, font.face.source, 'subset: English, Turkish, Western Europe')
  record(`assets/font/${font.face.file}-ext.woff2`, font.extended, font.face.source, 'subset: other Latin letters')
  record(`assets/font/native/${font.face.file}.ttf`, font.native, font.face.source, 'subset: all Latin letters')
  natives.push({ family: 'font', name: font.face.file, file: `assets/font/native/${font.face.file}.ttf` })
}
save('assets/font/fonts.css', fontCss(fonts))

// 7. Native modülleri ve liste.
for (const [name, groups] of [['index', nativeGroups], ['extra', extraGroups]] as const) {
  save(`native/${name}.js`, `/* eslint-disable */\n${generatedNote}${metroModule(natives, groups)}`)
  save(`native/${name === 'index' ? 'web' : `${name}.web`}.js`, generatedNote + webModule(natives, groups))
  save(`native/${name}.d.ts`, generatedNote + nativeTypes(natives, groups))
}
save(
  'sources.json',
  `${JSON.stringify({ repository: brandRepository, branch: 'ogretim-cizimi', commit, files: entries }, null, 2)}\n`,
)

const total = entries.reduce((sum, entry) => sum + entry.bytes, 0)
console.log(`${entries.length} dosya yazıldı, toplam ${(total / 1024 / 1024).toFixed(1)} MB.`)
for (const family of new Set(entries.map((entry) => entry.file.split('/').slice(1, -1).join('/')))) {
  const group = entries.filter((entry) => entry.file.startsWith(`assets/${family}/`) && entry.file.split('/').length === family.split('/').length + 2)
  const sum = group.reduce((all, entry) => all + entry.bytes, 0)
  const zipped = group.reduce((all, entry) => all + (entry.gzip ?? entry.bytes), 0)
  console.log(`  ${family.padEnd(24)} ${String(group.length).padStart(3)} dosya ${(sum / 1024).toFixed(0).padStart(6)} KB, gzip ${(zipped / 1024).toFixed(0)} KB`)
}
if (readdirSync(join(packageRoot, 'assets')).length === 0) throw new Error('Hiç dosya yazılmadı.')

function byFamily(family: Family): { name: string; svg: string }[] {
  return [...prepared].filter(([drawing]) => drawing.family === family).map(([drawing, svg]) => ({ name: drawing.name, svg }))
}

/** Dört logo aynı harflerdir, yalnızca iki rengi değişir. Harfler bir kez yazılır. */
function logoModule(logos: readonly { name: string; svg: string }[]): string {
  const parts = logos.map(({ name, svg }) => {
    const paths = [...svg.matchAll(/<path ([^>]+)\/>/g)].map((match) => {
      const attributes = match[1] as string
      return {
        d: /(?:^| )d="([^"]+)"/.exec(attributes)?.[1] as string,
        fill: /fill="([^"]+)"/.exec(attributes)?.[1] as string,
      }
    })
    if (paths.length !== 2) throw new Error(`logo/${name}: iki parça bekleniyordu, ${paths.length} bulundu.`)
    const [tofy, go] = paths as [{ d: string; fill: string }, { d: string; fill: string }]
    return { name, tofy, go, viewBox: /viewBox="([^"]+)"/.exec(svg)?.[1] as string }
  })
  const first = parts[0] as (typeof parts)[number]
  for (const part of parts) {
    if (part.tofy.d !== first.tofy.d || part.go.d !== first.go.d || part.viewBox !== first.viewBox) {
      throw new Error(`logo/${part.name}: harfler ötekilerle aynı değil.`)
    }
  }
  const colors = parts.map((part) => `  '${part.name}': ['${part.tofy.fill}', '${part.go.fill}'],`).join('\n')
  return `${generatedNote}
export const logoViewBox = '${first.viewBox}'
export const logoLetters = {
  tofy: '${first.tofy.d}',
  go: '${first.go.d}',
} as const

/** Sırayla "Tofy" ve "Go" renkleri. */
export const logoColors = {
${colors}
} as const
`
}

function arrowModule(arrows: readonly { name: string; svg: string }[]): string {
  const lines = arrows.map(({ name, svg }) => `  ${name}: '${svg}',`).join('\n')
  return `${generatedNote}
export const arrowSvg = {
${lines}
} as const
`
}

function filesModule(): string {
  const groups: [string, Drawing['family'] | Picture['family']][] = [
    ['stampFiles', 'stamp'],
    ['printedStampFiles', 'printed-stamp'],
    ['sceneFiles', 'scene'],
    ['cityViewFiles', 'city-view'],
    ['wordFiles', 'word'],
    ['lockupFiles', 'lockup'],
    ['neighbourFiles', 'neighbour'],
    ['poseFiles', 'pose'],
    ['patternFiles', 'pattern'],
    ['pawWindowFiles', 'paw-window'],
    ['teachingFiles', 'teaching'],
  ]
  const key = (name: string): string => (/^[a-z]+$/.test(name) ? name : `'${name}'`)
  const blocks = groups.map(([variable, family]) => {
    const names = [...drawings, ...pictures].filter((item) => item.family === family).map((item) => item.name)
    const lines = names.map((name) => `  ${key(name)}: () => import('./${family}/${name}.ts'),`).join('\n')
    return `export const ${variable} = {\n${lines}\n} as const`
  })
  return `${generatedNote}// Her satır ayrı bir parçadır: çizim ancak istendiğinde iner.\n\n${blocks.join('\n\n')}\n`
}
