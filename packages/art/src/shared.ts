/** İki girişin ortak kısmı: adlar, metinler ve birkaç satırlık çizimler. Hepsi marka klasöründen gelir. */
import { logoShape } from '@ds/brand';
import * as own from '../generated/index.js';
import type { ArrowName, City, CityName, DayTime, LogoName, LogoSurface, Neighbour, NeighbourName, Pose, PoseName, Scene, SceneName, SvgText, TeachingName, TeachingPicture, Word, WordName } from './types.ts';

export type * from './types.ts';
export { svgToUrl } from './url.ts';
export { arrowNames, cityNames, firstCities, lockupNames, logoNames, neighbourNames, patternNames, poseNames, sceneNames, teachingNames, windowNames, wordNames } from '../generated/index.js';

export const cities = own.cities as Readonly<Record<CityName, City>>;
/** Günün sırası: şehir penceresinde dört parça bu sırayla dolar. */
export const dayTimes = own.dayTimes as readonly DayTime[];
export const scenes = own.scenes as Readonly<Record<SceneName, Scene>>;
/** Sahnelerin en-boy oranı. */
export const sceneAspectRatio = own.sceneAspectRatio as number;
/** Damganın dış çizgisi, `0 0 400 400` içinde. Boş yer ve mürekkep halkası aynı kenarı izler. */
export const stampOutline = own.stampOutline as string;
export const words = own.words as Readonly<Record<WordName, Word>>;
/** Komşular: şehirlerde yaşayan insanlar. */
export const neighbours = own.neighbours as Readonly<Record<NeighbourName, Neighbour>>;
/** Karakterin duran pozları. */
export const poses = own.poses as Readonly<Record<PoseName, Pose>>;
/** Pozların eni bölü boyu. Yalnızca oranı isteyen, pozların metinlerini indirmez. */
export const poseRatios = own.poseRatios as Readonly<Record<PoseName, number>>;
/** Örnek öğretim çizimleri. Uygulamada soru görselleri içerikle birlikte gelir. */
export const teachingPictures = own.teachingPictures as Readonly<Record<TeachingName, TeachingPicture>>;
/** Sırası olan kareler: dizinin adı → karelerin adı. */
export const teachingSeries = own.teachingSeries as Readonly<Record<string, readonly TeachingName[]>>;
/** Öğretim çiziminin oku. Bir karede tek ok olur ve o adımın tek hareketini gösterir. */
export const arrows = own.arrows as Readonly<Record<ArrowName, SvgText>>;

/** Hangi zeminde hangi logo durur. Fotoğraf ve desen üstüne logo konmaz. */
export const logoForSurface = own.logoForSurface as Readonly<Record<LogoSurface, LogoName>>;

const colors = own.logoColors as Readonly<Record<LogoName, readonly [first: string, second: string]>>;
const wordmark = (name: LogoName): SvgText => {
  const rule = logoShape.fillRule ? ` fill-rule="${logoShape.fillRule}"` : '';
  const part = (fill: string, d: string | undefined): string => (d ? `<path fill="${fill}"${rule} d="${d}"/>` : '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logoShape.viewBox}">${part(colors[name][0], logoShape.letters.first)}${part(colors[name][1], logoShape.letters.second)}</svg>`;
};
/** Yalnızca harflerden oluşan logo. En küçük genişlik 64 px; altında uygulama simgesi (`loadLockup('app-icon')`) durur. */
export const logos = /* @__PURE__ */ Object.fromEntries((Object.keys(colors) as LogoName[]).map((name) => [name, wordmark(name)])) as Readonly<Record<LogoName, SvgText>>;
