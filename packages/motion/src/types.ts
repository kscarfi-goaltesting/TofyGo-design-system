import type { SoundName } from '@tofygo/core';

export interface TofyMotionInfo {
  /** Markanın dosya adı. `assets/` altındaki dosyalar bu paketin adıyla (`hello.json`) durur. */
  file: string;
  /** Bir turun süresi, ms. */
  duration: number;
  /** Döngü mü, bir kez mi oynar? */
  loop: boolean;
  fps: number;
  frames: number;
  /** En anlamlı kare: azaltılmış harekette bu duruş gösterilir. */
  stillFrame: number;
  /** Hareketle birlikte istenen ses. Yoksa hareket sessizdir. */
  sound?: SoundName;
  /** Hareketin vurduğu anlar, ms: ses ve titreşim burada başlar. Döngüde ses yalnızca ilk turda çalar; adım sesi her turda. */
  cues: readonly number[];
  /** Duruşu tek cümleyle anlatır. */
  alt: { en: string; tr: string };
}

export type PawMotion = 'paw-fill' | 'paw-loading' | 'stamp-press';

export interface PawMotionInfo {
  duration: number;
  loop: boolean;
  fps: number;
  frames: number;
  stillFrame: number;
  /** Her basışın anı, ms: ses ve titreşim burada başlar. */
  cues: readonly number[];
}

/** Ses neyden çıkar: tahta (sonuç), kâğıt (hareket), mürekkep (kazanım), ıslık (Tofy). */
export type SoundKind = 'wood' | 'paper' | 'ink' | 'voice';

export interface SoundInfo {
  /** Çeşitler. Birden fazlaysa sırayla çalınır. */
  files: readonly string[];
  kind: SoundKind;
  /** Dosyanın hazırlandığı düzey, LUFS. Kelime sesi −16'dır; her efekt ona göre kısıktır. */
  level: number;
  /** Çalarken verilecek kazanç, 0-1. Dosyalar düzeyine göre hazır olduğu için 1'dir: ayrıca kısma. */
  gain: number;
  /** Dosyanın süresi, ms. */
  duration: number;
  /** Kulağın duyduğu süre, ms. */
  audible: number;
  /** Ne zaman çalar (Türkçe). */
  when: string;
}

export interface MotionSize {
  raw: number;
  gzip: number;
}

/** `manifest.json` içindeki bir hareket. Yalnızca belge ve araçlar okur; uygulama `tofyMotions` listesini kullanır. */
export interface MotionManifestEntry {
  /** Prop değeri. */
  name: string;
  /** Markanın dosya adı. Pati hareketlerinde yoktur: onlar bu paketin kendi dosyalarıdır. */
  brandFile?: string;
  duration: number;
  loop: boolean;
  fps: number;
  frames: number;
  stillFrame: number;
  sound?: SoundName;
  cues: readonly number[];
  alt: { en: string; tr: string };
  /** Ne zaman kullanılır (Türkçe). */
  use: string;
  /** Ne zaman kullanılmaz (Türkçe). */
  avoid: string;
  /** `@tofygo/motion/` altındaki yollar. */
  files: { lottie: string; dotLottie: string; svg: string; still: string; png: string };
  size: { lottie: MotionSize; dotLottie: number; svg: MotionSize; still: MotionSize; png: number };
}

export interface MotionManifest {
  motions: MotionManifestEntry[];
  sounds: (Omit<SoundInfo, 'files'> & { name: SoundName; files: string[]; size: number })[];
}
