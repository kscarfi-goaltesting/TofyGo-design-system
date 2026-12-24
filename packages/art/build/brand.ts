/**
 * Marka deposundaki kaynaklar ve her birinin pakete nasıl girdiği.
 * Marka deposu yalnızca okunur; buradaki adlar `src/names.ts` ile aynıdır.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import {
  arrowNames,
  cityNames,
  lockupNames,
  logoNames,
  neighbourNames,
  patternNames,
  poseNames,
  teachingNames,
  windowNames,
  wordNames,
  type ArrowName,
  type CityName,
  type LockupName,
  type LogoName,
  type NeighbourName,
  type PatternName,
  type PoseName,
  type TeachingName,
  type WindowName,
} from '../src/names.ts'
import { cities } from '../src/cities.ts'
import { cityViewSize } from '../src/paw.ts'

export const packageRoot = resolve(import.meta.dirname, '..')
export const brandRoot = resolve(process.env['TOFYGO_BRAND'] ?? join(packageRoot, '../../../tofygo-branding-website'))
export const kitRoot = join(brandRoot, 'site/kit')
export const brandRepository = 'goal-testing-development/tofygo-branding-website'
/** Dosyaların alındığı marka deposu commit'i. Marka güncellenince burası da değişir. */
export const brandCommit = '6942ec9'

export const brandAvailable = (): boolean => existsSync(kitRoot)

/** Marka deposunun beklenen commit'te durduğunu denetler. */
export function assertBrandCommit(): string {
  if (!brandAvailable()) throw new Error(`Marka deposu bulunamadı: ${brandRoot}. Yolu TOFYGO_BRAND ile ver.`)
  const commit = execFileSync('git', ['-C', brandRoot, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
  if (!commit.startsWith(brandCommit)) {
    throw new Error(`Marka deposu ${commit.slice(0, 7)} commit'inde, beklenen ${brandCommit}.`)
  }
  const changed = execFileSync('git', ['-C', brandRoot, 'status', '--porcelain', '--', 'site/kit'], { encoding: 'utf8' })
  if (changed.trim() !== '') throw new Error('Marka deposunda kaydedilmemiş değişiklik var.')
  return commit
}

export const readKit = (path: string): Buffer => readFileSync(join(kitRoot, path))

/** Çizim ailesi. Klasör adı da budur: `assets/<aile>/`, `src/data/<aile>/`. */
export type Family =
  | 'logo'
  | 'lockup'
  | 'stamp'
  | 'printed-stamp'
  | 'scene'
  | 'city-view'
  | 'word'
  | 'neighbour'
  | 'pose'
  | 'pattern'
  | 'arrow'

export interface Simplify {
  /** Yeni eğrinin özgünden uzaklaşabileceği en büyük mesafe, çizimin kendi biriminde. */
  readonly tolerance: number
  /** Tam sayı ızgarasının sıklığı: 2 ise koordinatlar yarım birime yuvarlanır. */
  readonly grid: number
}

export interface Crop {
  readonly x: number
  readonly y: number
  readonly width: number
  readonly height: number
}

export interface Drawing {
  readonly family: Family
  readonly name: string
  /** `site/kit/` içindeki yol. */
  readonly source: string
  readonly simplify?: Simplify
  readonly crop?: Crop
  /** Çizimden tek parça alınıyorsa: ilk çizim öğesi olan simge ve kutusu. */
  readonly part?: 'icon'
  /** Özgünle karşılaştırılırken en uzun kenar (piksel). */
  readonly compareSize: number
  /** Native görselin en uzun kenarı (piksel, üç kat çözünürlük). Yoksa native sürüm üretilmez. */
  readonly nativeSize?: number
}

/** Oranı koruyarak, en uzun kenarı `size` olan kutu. */
export function boxFor(ratio: number, size: number): { width: number; height: number } {
  return ratio >= 1
    ? { width: size, height: Math.round(size / ratio) }
    : { width: Math.round(size * ratio), height: size }
}

/**
 * Native görselin kutusu. İki kenar da üçe bölünür; böylece uygulamada boy tam sayı çıkar.
 * İstenen boya en yakın olan ve oranı binde bir buçuktan az değiştiren kutu seçilir (240 px'te üçte bir piksel).
 */
export function nativeBoxFor(ratio: number, size: number): { width: number; height: number } {
  const wanted = Math.round(boxFor(ratio, size).width / 3)
  for (let step = 0; step < wanted; step += 1) {
    for (const units of [wanted + step, wanted - step]) {
      const width = units * 3
      const height = Math.round(width / ratio / 3) * 3
      if (Math.abs(width / height / ratio - 1) < 0.0015) return { width, height }
    }
  }
  throw new Error(`${size} px için kutu bulunamadı.`)
}

const cityFiles: Record<CityName, string> = {
  istanbul: 'istanbul',
  london: 'londra',
  'new-york': 'new-york',
  tokyo: 'tokyo',
  lisbon: 'lizbon',
  cairo: 'kahire',
  rio: 'rio',
  seoul: 'seul',
}

const logoFiles: Record<LogoName, string> = {
  primary: 'ana',
  'on-dark': 'koyu-zemin',
  'mono-light': 'tek-renk-beyaz',
  'mono-dark': 'tek-renk-koyu',
}

const lockupFiles: Record<LockupName, string> = {
  horizontal: 'ikonlu-yatay',
  'horizontal-on-dark': 'ikonlu-yatay-koyu-zemin',
  stacked: 'ikonlu-dikey',
  'stacked-on-dark': 'ikonlu-dikey-koyu-zemin',
  'app-icon': 'ikonlu-yatay',
}

const neighbourFiles: Record<NeighbourName, string> = {
  'father-and-child': 'baba-ve-cocuk',
  'teen-with-ball': 'basketbolcu-genc',
  'child-on-bicycle': 'bisikletli-cocuk',
  'grandmother-with-flowers': 'cicek-sulayan-nine',
  'woman-with-bread': 'ekmek-alan-kadin',
  'grandfather-reading': 'kitap-okuyan-dede',
  'woman-at-market': 'pazardaki-kadin',
  'girl-with-umbrella': 'semsiyeli-kiz',
}

const poseFiles: Record<PoseName, string> = {
  passport: 'R17-defter-uzatma',
  suitcase: 'R17-valiz',
  map: 'R17-harita-okuma',
  waiting: 'R17-bekleme',
  reading: 'R4B-okuma',
  writing: 'R4B-yazma',
  sign: 'R4C-bos-levha',
  istanbul: 'R5-istanbul',
  london: 'R5-londra',
  'new-york': 'R5-new-york',
  tokyo: 'R5-tokyo',
}

const patternFiles: Record<PatternName, string> = { night: 'gece', day: 'gunduz' }
const arrowFiles: Record<ArrowName, string> = { straight: 'duz', curved: 'kavisli', short: 'kisa' }

/** Şehir sahnesinin boyu. Gece treni ve harita bunun bir buçuk katıdır; oran aynıdır. */
export const sceneSize = { width: 3344, height: 1882 }
/** Elle yazılmış küçük damgalar: sadeleştirme istemez. */
const smallStamps: readonly CityName[] = ['istanbul', 'london', 'new-york', 'tokyo']
const stampSimplify: Simplify = { tolerance: 0.1, grid: 5 }

export const drawings: readonly Drawing[] = [
  ...logoNames.map<Drawing>((name) => ({
    family: 'logo',
    name,
    source: `logo/TofyGo-logo-${logoFiles[name]}.svg`,
    compareSize: 1280,
    nativeSize: 960,
  })),
  ...lockupNames.map<Drawing>((name) => ({
    family: 'lockup',
    name,
    source: `logo/TofyGo-logo-${lockupFiles[name]}.svg`,
    simplify: { tolerance: 1.6, grid: 1 },
    ...(name === 'app-icon' ? { part: 'icon' as const } : {}),
    compareSize: name === 'app-icon' ? 512 : name.startsWith('horizontal') ? 1804 : 1280,
    nativeSize: name === 'app-icon' ? 384 : 960,
  })),
  ...cityNames.map<Drawing>((name) => ({
    family: 'stamp',
    name,
    source: `damga/duz/TofyGo-damga-${cityFiles[name]}-duz.svg`,
    ...(smallStamps.includes(name) ? {} : { simplify: stampSimplify }),
    compareSize: 800,
    nativeSize: 720,
  })),
  ...cityNames.map<Drawing>((name) => ({
    family: 'printed-stamp',
    name,
    source: `damga/TofyGo-damga-${cityFiles[name]}.svg`,
    ...(smallStamps.includes(name) ? {} : { simplify: stampSimplify }),
    compareSize: 800,
    nativeSize: 720,
  })),
  ...cityNames.map<Drawing>((name) => ({
    family: 'scene',
    name,
    source: `sahne/TofyGo-sahne-${cityFiles[name]}.svg`,
    simplify: { tolerance: 0.3, grid: 2 },
    compareSize: 1672,
    nativeSize: 1674,
  })),
  ...(['night-train', 'world-map'] as const).map<Drawing>((name) => ({
    family: 'scene',
    name,
    source: `sahne/TofyGo-${name === 'night-train' ? 'gece-treni' : 'dunya-haritasi'}.svg`,
    simplify: { tolerance: 0.45, grid: 1.5 },
    compareSize: 1672,
    nativeSize: 1674,
  })),
  ...cityNames.map<Drawing>((name) => ({
    family: 'city-view',
    name,
    source: `sahne/TofyGo-sahne-${cityFiles[name]}.svg`,
    simplify: { tolerance: 0.9, grid: 1 },
    crop: {
      x: Math.round(cities[name].focusX * sceneSize.width - cityViewSize.width / 2),
      y: (sceneSize.height - cityViewSize.height) / 2,
      ...cityViewSize,
    },
    compareSize: 600,
    nativeSize: 600,
  })),
  ...wordNames.map<Drawing>((name) => ({
    family: 'word',
    name,
    source: `cizim/kelime/svg/TofyGo-kelime-${name}.svg`,
    simplify: { tolerance: 0.3, grid: 2 },
    compareSize: 900,
    nativeSize: 720,
  })),
  ...neighbourNames.map<Drawing>((name) => ({
    family: 'neighbour',
    name,
    source: `cizim/komsu/svg/TofyGo-komsu-${neighbourFiles[name]}.svg`,
    simplify: { tolerance: 0.3, grid: 2 },
    compareSize: 1200,
    nativeSize: 960,
  })),
  ...poseNames.map<Drawing>((name) => ({
    family: 'pose',
    name,
    source: `tofy/svg/TofyGo-${poseFiles[name]}.svg`,
    simplify: { tolerance: 0.3, grid: 2 },
    compareSize: 1200,
    nativeSize: 1200,
  })),
  ...patternNames.map<Drawing>((name) => ({
    family: 'pattern',
    name,
    source: `iz/TofyGo-desen-${patternFiles[name]}.svg`,
    compareSize: 704,
    nativeSize: 1056,
  })),
  ...arrowNames.map<Drawing>((name) => ({
    family: 'arrow',
    name,
    source: `ogretim/TofyGo-ogretim-ok-${arrowFiles[name]}.svg`,
    compareSize: 800,
  })),
]

/** `src/paw.ts` içindeki sayıların kaynağı. */
export const pawSource = 'pati/TofyGo-pati-koyu.svg'

/** Uygulamanın ve sitelerin simge dosyaları. Olduğu gibi kopyalanır, küçültülmez. */
export const iconFiles: readonly { readonly file: string; readonly source: string }[] = [
  { file: 'ios-1024.png', source: 'uygulama-ikonu/TofyGo-ikon-ios-1024.png' },
  { file: 'ios-dark-1024.png', source: 'uygulama-ikonu/TofyGo-ikon-ios-koyu-1024.png' },
  { file: 'ios-tinted-1024.png', source: 'uygulama-ikonu/TofyGo-ikon-ios-renkli-1024.png' },
  { file: 'android-foreground-432.png', source: 'uygulama-ikonu/TofyGo-ikon-android-on-katman-432.png' },
  { file: 'android-background-432.png', source: 'uygulama-ikonu/TofyGo-ikon-android-arka-katman-432.png' },
  { file: 'android-monochrome-432.png', source: 'uygulama-ikonu/TofyGo-ikon-android-tek-renk-432.png' },
  { file: 'google-play-512.png', source: 'uygulama-ikonu/TofyGo-ikon-google-play-512.png' },
  { file: 'favicon.svg', source: 'favicon/favicon.svg' },
  { file: 'favicon.ico', source: 'favicon/favicon.ico' },
  { file: 'apple-touch-icon.png', source: 'favicon/apple-touch-icon.png' },
  { file: 'icon-192.png', source: 'favicon/icon-192.png' },
  { file: 'icon-512.png', source: 'favicon/icon-512.png' },
  { file: 'icon-maskable-192.png', source: 'favicon/icon-maskable-192.png' },
  { file: 'icon-maskable-512.png', source: 'favicon/icon-maskable-512.png' },
]

export interface Picture {
  readonly family: 'paw-window' | 'teaching'
  readonly name: string
  readonly source: string
  readonly width: number
  readonly height: number
}

const windowFiles: Record<WindowName, string> = {
  empty: 'bos',
  tofy: 'tofy',
  'tofy-light-pad': 'tofy-acik-yastik',
}

const teachingFiles: Record<TeachingName, string> = {
  museum: 'louvre',
  greenhouse: 'botanik-bahcesi',
  telescope: 'gece-teleskop',
  station: 'tren-istasyonu',
  'ant-nest': 'karinca-yuvasi',
  'lake-van-1': 'van-golu-1',
  'lake-van-2': 'van-golu-2',
  'lake-van-3': 'van-golu-3',
  'lake-van-4': 'van-golu-4',
}

/** Kitte yalnızca piksel olarak duran görseller. */
export const pictures: readonly Picture[] = [
  ...windowNames.map<Picture>((name) => ({
    family: 'paw-window',
    name,
    source: `iz/TofyGo-pencere-${windowFiles[name]}.png`,
    width: 1200,
    height: 1010,
  })),
  ...teachingNames.map<Picture>((name) => ({
    family: 'teaching',
    name,
    source: `ogretim/TofyGo-ogretim-${teachingFiles[name]}.jpg`,
    width: 1200,
    height: 900,
  })),
]
