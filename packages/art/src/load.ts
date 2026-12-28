import {
  cityViewFiles,
  emblemWindowFiles,
  lockupFiles,
  neighbourFiles,
  patternFiles,
  poseFiles,
  printedStampFiles,
  sceneFiles,
  stampFiles,
  teachingFiles,
  wordFiles,
} from '../generated/files.js';
import type { CityName, ImageUrl, LockupName, NeighbourName, PatternName, PoseName, SceneName, Surface, SvgText, TeachingName, WindowName, WordName } from './types.ts';

type Loaders = Readonly<Record<string, () => Promise<{ readonly default: string }>>>;

const take = async <T extends string>(loaders: Loaders, name: string): Promise<T> => {
  const load = loaders[name];
  if (!load) throw new Error(`"${name}" bu markada çizilmemiş.`);
  return (await load()).default as T;
};

/** Şehir veriden gelir: markanın çizmediği bir ad ekranı düşürmez, boş çizim döner. Yerin adını bileşen yazar. */
const takeCity = async (loaders: Loaders, city: string): Promise<SvgText> => (loaders[city] ? take(loaders, city) : ('' as SvgText));

/**
 * Şehrin damgası, 240 px'ten küçük kullanım için: baskı dokusu yok. İki zemin aynı dosyayı alır;
 * damganın rengi hiçbir zeminde değişmez.
 */
export const loadStamp: (city: CityName, surface?: Surface) => Promise<SvgText> = (city) => takeCity(stampFiles, city);

/** Şehrin damgası, 240 px ve üstü için: kenarı titrek, mürekkebi yer yer eksik. */
export const loadPrintedStamp: (city: CityName, surface?: Surface) => Promise<SvgText> = (city) => takeCity(printedStampFiles, city);

/** Kelimenin çizimi. */
export const loadWord = (word: WordName): Promise<SvgText> => take(wordFiles, word);

/** Şehir sahnesi, gece treni ya da dünya haritası. SVG metni döner. */
export const loadScene = (scene: SceneName): Promise<SvgText> => take(sceneFiles, scene);

/** Şehir penceresinin bir parçasında görünen kesit: sahnenin tam yüksekliği. Yerini `cityViewBox(segment)` verir. */
export const loadCityView = (city: CityName): Promise<SvgText> => takeCity(cityViewFiles, city);

/** Uygulama simgesiyle birlikte duran logo ya da simgenin kendisi. */
export const loadLockup = (name: LockupName): Promise<SvgText> => take(lockupFiles, name);

/** Komşu: şehirde yaşayan bir insan. */
export const loadNeighbour = (name: NeighbourName): Promise<SvgText> => take(neighbourFiles, name);

/** Karakterin duran pozu. Kenarında saydam pay yoktur; oranı `poses[ad].aspectRatio`. */
export const loadPose = (name: PoseName): Promise<SvgText> => take(poseFiles, name);

/** Döşenen desen. Kenarları birleşir. */
export const loadPattern = (name: PatternName): Promise<SvgText> => take(patternFiles, name);

/** Hazır şehir penceresi. Resim adresi döner (WebP). */
export const loadEmblemWindow = (name: WindowName): Promise<ImageUrl> => take(emblemWindowFiles, name);

/** Örnek öğretim çizimi. Resim adresi döner (WebP). */
export const loadTeachingPicture = (name: TeachingName): Promise<ImageUrl> => take(teachingFiles, name);
