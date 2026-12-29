import type { MomentName } from '@ds/brand/names';
import type { emblemMotionNames } from '../generated/index.js';

export interface MotionInfo {
  /** Bir turun süresi, ms. */
  duration: number;
  /** Döngü mü, bir kez mi oynar? */
  loop: boolean;
  fps: number;
  frames: number;
  /** En anlamlı kare: azaltılmış harekette bu duruş gösterilir. */
  stillFrame: number;
  /** Hareketin vurduğu yerler, ms: anı burada başlar. Döngüde an yalnızca ilk turda istenir; adımınki her turda. */
  cues: readonly number[];
  /** Duruşu tek cümleyle anlatır. */
  alt: { en: string; tr: string };
}

export interface CharacterMotionInfo extends MotionInfo {
  /** Markanın dosya adı. `assets/` altındaki dosyalar bu paketin adıyla (`hello.json`) durur. */
  file: string;
  /** Hareketle birlikte istenen an. Yoksa hareket sessizdir. */
  moment?: MomentName;
  /** Duruşun karedeki saydam payı, karenin oranı olarak. Markanın çiziminden ölçülür; bileşen kırpar, ayaklar satıra basar. */
  trim: { top: number; end: number; bottom: number; start: number };
  /** Karakter bu harekette öbürlerindekinden küçük ya da kayık duruyorsa farkı: boyun oranı ve kayması, karenin oranı olarak. Koluna ya da zıplamasına yer açan harekette olur. */
  stand?: Stand;
}

/** Hareketi oynatmak için gerekenler. Cümlesi yoktur, onu bileşen dil dosyasından okur. */
export type CharacterClip = Omit<CharacterMotionInfo, 'alt'>;

/** Karakterin karedeki boyu ve yeri: 1 ve 0, öbür hareketlerdeki gibidir. */
export interface Stand {
  scale: number;
  x: number;
  y: number;
}

/** Amblemin hareketleri: dört parçanın dolması, bekleme, damganın basılması. Listeyi marka verir. */
export type EmblemMotion = (typeof emblemMotionNames)[number];
export interface EmblemMotionInfo extends MotionInfo {
  file: string;
}

export interface MotionSize {
  raw: number;
  gzip: number;
}

export interface MotionManifestEntry extends MotionInfo {
  name: string;
  /** Markanın dosya adı */
  brandFile?: string;
  moment?: string;
  /** Yalnızca karakterin hareketinde vardır. */
  trim?: CharacterMotionInfo['trim'];
  stand?: Stand;
  use: string;
  avoid: string;
  files: { lottie: string; dotLottie: string; svg: string; still: string; png: string };
  size: { lottie: MotionSize; dotLottie: number; svg: MotionSize; still: MotionSize; png: number };
}

/** `manifest.json`: araçlar ve belge için. Uygulama kodu `characterMotions` listesini okur. */
export interface MotionManifest {
  motions: readonly MotionManifestEntry[];
}
