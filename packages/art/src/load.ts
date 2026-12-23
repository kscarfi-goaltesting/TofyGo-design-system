import {
  cityViewFiles,
  lockupFiles,
  neighbourFiles,
  patternFiles,
  pawWindowFiles,
  printedStampFiles,
  sceneFiles,
  stampFiles,
  teachingFiles,
  wordFiles,
} from './data/files.ts'
import type {
  CityName,
  LockupName,
  NeighbourName,
  PatternName,
  SceneName,
  TeachingName,
  WindowName,
  WordName,
} from './names.ts'
import type { ImageUrl, Surface, SvgText } from './types.ts'

type Loader<T> = () => Promise<{ readonly default: T }>

const take = async <T>(load: Loader<T>): Promise<T> => (await load()).default

/**
 * Şehrin damgası, 240 px'ten küçük kullanım için: baskı dokusu yok.
 *
 * Kitte koyu zemin için ayrı çizim bulunmuyor. Night Train üstünde dış halka zemine karışır, krem
 * halka çerçeve olur; bu yüzden iki zemin aynı dosyayı alır ve damganın rengi hiçbir zeminde değişmez.
 */
export const loadStamp = (city: CityName, _surface: Surface = 'light'): Promise<SvgText> => take(stampFiles[city])

/** Şehrin damgası, 240 px ve üstü için: kenarı titrek, mürekkebi yer yer eksik. */
export const loadPrintedStamp = (city: CityName, _surface: Surface = 'light'): Promise<SvgText> =>
  take(printedStampFiles[city])

/** Kelimenin çizimi. */
export const loadWord = (word: WordName): Promise<SvgText> => take(wordFiles[word])

/** Şehir sahnesi, gece treni ya da dünya haritası. SVG metni döner. */
export const loadScene = (scene: SceneName): Promise<SvgText> => take(sceneFiles[scene])

/**
 * Pati penceresinin parmağında görünen parça: sahnenin ortası, sahnenin yarısından hafif.
 * Parmağa yerleşimi `cityViewBox` verir.
 */
export const loadCityView = (city: CityName): Promise<SvgText> => take(cityViewFiles[city])

/** `loadCityView` çiziminin, `pawShape` ölçüsünde bir parmağın ortasına göre kutusu. */
export const cityViewBox = { x: -56, y: -64, width: 112, height: 128 } as const

/** Uygulama simgesiyle birlikte duran logo ya da simgenin kendisi. */
export const loadLockup = (name: LockupName): Promise<SvgText> => take(lockupFiles[name])

/** Komşu: şehirde yaşayan bir insan. */
export const loadNeighbour = (name: NeighbourName): Promise<SvgText> => take(neighbourFiles[name])

/** Döşenen pati deseni (704 × 552). Kenarları birleşir. */
export const loadPattern = (name: PatternName): Promise<SvgText> => take(patternFiles[name])

/** Hazır pati penceresi. Resim adresi döner (WebP, 1200 × 1010). */
export const loadPawWindow = (name: WindowName): Promise<ImageUrl> => take(pawWindowFiles[name])

/** Örnek öğretim çizimi. Resim adresi döner (WebP, 1200 × 900). */
export const loadTeachingPicture = (name: TeachingName): Promise<ImageUrl> => take(teachingFiles[name])
