import type {
  arrowNames,
  cityNames,
  lockupNames,
  logoNames,
  neighbourNames,
  patternNames,
  poseNames,
  sceneNames,
  teachingNames,
  windowNames,
  wordNames,
} from '../generated/index.js';

/** Hiç şehir çizmeyen markada her ad yazılabilir. */
export type CityName = [(typeof cityNames)[number]] extends [never] ? string : (typeof cityNames)[number];
export type SceneName = (typeof sceneNames)[number];
export type WordName = (typeof wordNames)[number];
export type LogoName = (typeof logoNames)[number];
export type LockupName = (typeof lockupNames)[number];
/** Hiç komşu çizmeyen markada her ad yazılabilir: bileşen o zaman yalnızca yeri gösterir. */
export type NeighbourName = [(typeof neighbourNames)[number]] extends [never] ? string : (typeof neighbourNames)[number];
export type PoseName = (typeof poseNames)[number];
export type PatternName = (typeof patternNames)[number];
export type WindowName = (typeof windowNames)[number];
export type ArrowName = (typeof arrowNames)[number];
export type TeachingName = (typeof teachingNames)[number];

/** SVG metni. Sayfaya yazılabilir ya da `svgToUrl` ile resim adresine çevrilir. */
export type SvgText = `<svg${string}`;

/** Resim adresi. `<img src>` içine olduğu gibi konur. */
export type ImageUrl = `data:image/${string}`;

/** Çizimin durduğu zemin. */
export type Surface = 'light' | 'dark';

/** Sahnenin günün hangi saatinde geçtiği. Aynı saatten iki sahne yan yana durmaz. */
export type DayTime = 'morning' | 'noon' | 'afternoon' | 'evening';

export interface Scene {
  /** Ekran okuyucu için: sahnede ne görünüyor. */
  readonly alt: string;
  readonly altTr: string;
}

/** Çizimin üstünde durduğu yüzeyin tonu: `Surface tone`. */
export type GroundTone = 'accent' | 'welcome' | 'record' | 'finale' | 'page' | 'calm' | 'brand' | 'play' | 'success';

export interface City extends Scene {
  readonly name: string;
  readonly nameTr: string;
  readonly country: string;
  readonly countryTr: string;
  readonly time: DayTime;
  /** Damganın zemin tonu. */
  readonly ground: GroundTone;
  /** Dikey kırpımda ortada durması gereken yer, sahne genişliğinin oranı. */
  readonly focusX: number;
  /** `world-map` sahnesindeki yeri, genişlik ve yüksekliğin oranı. */
  readonly map: { readonly x: number; readonly y: number };
}

export interface Word {
  readonly en: string;
  readonly tr: string;
  /** Ekran okuyucu için: resimde ne görünüyor. */
  readonly alt: string;
}

export interface Pose extends Scene {
  /** Genişlik / yükseklik. */
  readonly aspectRatio: number;
}

/** Şehirde yaşayan bir insan. Kenarında saydam pay yoktur. */
export type Neighbour = Pose;

export interface TeachingPicture extends Scene {
  /** Sıralı karede resmin altına yazılan cümle. */
  readonly caption?: string;
  readonly captionTr?: string;
}

export type LogoSurface = 'default' | 'page' | 'record' | 'welcome' | 'accent' | 'success' | 'play' | 'brand' | 'finale';
