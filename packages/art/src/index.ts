/**
 * TofyGo'nun marka çizimleri. Hiçbir çizim ilk yüklemeye girmez: `load…` işlevleri istenen
 * çizimi ayrı parça olarak getirir. Ne nerede kullanılır: docs/cizimler.md
 */
export type { ImageUrl, Surface, SvgText } from './types.ts'
export {
  arrowNames,
  cityNames,
  firstCities,
  lakeVanFrames,
  lockupNames,
  logoNames,
  neighbourNames,
  patternNames,
  sceneNames,
  teachingNames,
  windowNames,
  wordNames,
  type ArrowName,
  type CityName,
  type LockupName,
  type LogoName,
  type NeighbourName,
  type PatternName,
  type SceneName,
  type TeachingName,
  type WindowName,
  type WordName,
} from './names.ts'
export { cities, dayTimes, sceneAspectRatio, scenes, type City, type DayTime, type Scene } from './cities.ts'
export { words, type Word } from './words.ts'
export { neighbours, type Neighbour } from './people.ts'
export { teachingPictures, type TeachingPicture } from './teaching.ts'
export { pawShape, type PawShape, type Toe } from './paw.ts'
export { logoForSurface, logos, type LogoSurface } from './logos.ts'
export { arrows } from './arrows.ts'
export {
  cityViewBox,
  loadCityView,
  loadLockup,
  loadNeighbour,
  loadPattern,
  loadPawWindow,
  loadPrintedStamp,
  loadScene,
  loadStamp,
  loadTeachingPicture,
  loadWord,
} from './load.ts'
export { svgToUrl } from './url.ts'
