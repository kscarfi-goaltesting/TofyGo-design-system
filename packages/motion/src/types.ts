import type { SoundName } from '@ds/brand/names';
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
  /** Hareketin vurduğu anlar, ms: ses ve titreşim burada başlar. Döngüde ses yalnızca ilk turda çalar; adım sesi her turda. */
  cues: readonly number[];
  /** Duruşu tek cümleyle anlatır. */
  alt: { en: string; tr: string };
}

export interface CharacterMotionInfo extends MotionInfo {
  /** Markanın dosya adı. `assets/` altındaki dosyalar bu paketin adıyla (`hello.json`) durur. */
  file: string;
  /** Hareketle birlikte istenen ses. Yoksa hareket sessizdir. */
  sound?: SoundName;
}

/** Amblemin hareketleri: dört parçanın dolması, bekleme, damganın basılması. Listeyi marka verir. */
export type EmblemMotion = (typeof emblemMotionNames)[number];
export interface EmblemMotionInfo extends MotionInfo {
  file: string;
}

export interface SoundInfo {
  /** Çeşitler. Birden fazlaysa sırayla çalınır. Boşsa marka bu anı sessiz bırakmıştır. */
  files: readonly string[];
  /** Ses neyden çıkar: tahta, kâğıt, mürekkep, ses gibi. Öbekleri marka adlandırır. */
  kind: string;
  /** Dosyanın hazırlandığı düzey, LUFS. Kelime sesi −16'dır; her efekt ona göre kısıktır. */
  level: number;
  /** Çalarken verilecek kazanç, 0-1. Dosyalar düzeyine göre hazır olduğu için 1'dir: ayrıca kısma. */
  gain: number;
  /** Dosyanın süresi, ms */
  duration: number;
  /** Duyulan kısmın süresi, ms */
  audible: number;
  /** Ne zaman çalar */
  when: string;
}

export interface MotionSize {
  raw: number;
  gzip: number;
}

export interface MotionManifestEntry extends MotionInfo {
  name: string;
  /** Markanın dosya adı */
  brandFile?: string;
  sound?: string;
  use: string;
  avoid: string;
  files: { lottie: string; dotLottie: string; svg: string; still: string; png: string };
  size: { lottie: MotionSize; dotLottie: number; svg: MotionSize; still: MotionSize; png: number };
}

/** `manifest.json`: araçlar ve belge için. Uygulama kodu `characterMotions` listesini okur. */
export interface MotionManifest {
  motions: readonly MotionManifestEntry[];
  sounds: readonly (SoundInfo & { name: string; size: number })[];
}
