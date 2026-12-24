/** Şehirler İngilizce ada göre alfabetiktir. Marka kuralı: şehirler ülkeye göre ayrılmaz, sayısı yazılmaz. */
export const cityNames = ['cairo', 'istanbul', 'lisbon', 'london', 'new-york', 'rio', 'seoul', 'tokyo'] as const
export type CityName = (typeof cityNames)[number]

/** Açılışta sunulan ilk şehirler. */
export const firstCities = ['istanbul', 'london', 'new-york', 'tokyo'] as const satisfies readonly CityName[]

/** Şehir sahneleri, gece treni ve dünya haritası. */
export const sceneNames = [...cityNames, 'night-train', 'world-map'] as const
export type SceneName = (typeof sceneNames)[number]

export const wordNames = [
  'apple',
  'backpack',
  'ball',
  'bench',
  'bicycle',
  'boots',
  'bottle',
  'bread',
  'bus',
  'camera',
  'cheese',
  'clock',
  'flower',
  'hat',
  'ice-cream',
  'key',
  'lamp',
  'letter',
  'map',
  'orange',
  'suitcase',
  'tea',
  'ticket',
  'umbrella',
] as const
export type WordName = (typeof wordNames)[number]

/** Yalnızca harfler. Hangi zeminde hangisinin duracağını `logoForSurface` söyler. */
export const logoNames = ['primary', 'on-dark', 'mono-light', 'mono-dark'] as const
export type LogoName = (typeof logoNames)[number]

/** Uygulama simgesiyle birlikte duran logolar ve simgenin kendisi. */
export const lockupNames = ['horizontal', 'horizontal-on-dark', 'stacked', 'stacked-on-dark', 'app-icon'] as const
export type LockupName = (typeof lockupNames)[number]

/** Komşular: şehirlerde yaşayan insanlar. */
export const neighbourNames = [
  'child-on-bicycle',
  'father-and-child',
  'girl-with-umbrella',
  'grandfather-reading',
  'grandmother-with-flowers',
  'teen-with-ball',
  'woman-at-market',
  'woman-with-bread',
] as const
export type NeighbourName = (typeof neighbourNames)[number]

/** Tofy'nin duran pozları: yolculuk işleri, okuma ve yazma, boş levha, dört şehirde elindeki eşya. */
export const poseNames = [
  'passport',
  'suitcase',
  'map',
  'waiting',
  'reading',
  'writing',
  'sign',
  'istanbul',
  'london',
  'new-york',
  'tokyo',
] as const
export type PoseName = (typeof poseNames)[number]

/** Döşenen pati deseni. */
export const patternNames = ['day', 'night'] as const
export type PatternName = (typeof patternNames)[number]

/** Hazır pati penceresi: parmaklarda dört şehir. */
export const windowNames = ['empty', 'tofy', 'tofy-light-pad'] as const
export type WindowName = (typeof windowNames)[number]

/** Öğretim çiziminin oku. */
export const arrowNames = ['straight', 'curved', 'short'] as const
export type ArrowName = (typeof arrowNames)[number]

/** Kitteki örnek öğretim çizimleri. Uygulamada soru görselleri içerikle birlikte gelir. */
export const teachingNames = [
  'ant-nest',
  'greenhouse',
  'museum',
  'station',
  'telescope',
  'lake-van-1',
  'lake-van-2',
  'lake-van-3',
  'lake-van-4',
] as const
export type TeachingName = (typeof teachingNames)[number]

/** Sırası olan kareler: "Van Gölü nasıl oluştu?" */
export const lakeVanFrames = ['lake-van-1', 'lake-van-2', 'lake-van-3', 'lake-van-4'] as const satisfies readonly TeachingName[]
