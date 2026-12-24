import type { CityName } from '@tofygo/art';
import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const surfaceTones = ['morning', 'lilac', 'dusk', 'paper', 'sun', 'mint', 'coral', 'passport', 'night', 'street-light'] as const;
export type SurfaceTone = (typeof surfaceTones)[number];
/** Koyu temada da ışıklı kalan tonlar: kart açık temanın renklerini taşır. Tam ekran zemin (`fill`) olunca geceye döner. */
export const litTones: readonly SurfaceTone[] = ['paper', 'sun', 'mint', 'coral'];
/** Zemini her temada aynı kalan tonlar: içindeki her bileşen o zemine uyan temaya geçer. */
export const surfaceThemes: Partial<Record<SurfaceTone, 'light' | 'dark'>> = { passport: 'dark', night: 'dark', 'street-light': 'light' };
/** Yoğun tonlar: ikinci yazı tonu ve ince kenar bu zeminlerde okunmaz, ana metnin rengine geçer. */
export const solidTones: readonly SurfaceTone[] = ['lilac', 'dusk', 'mint', 'coral', 'passport', 'street-light'];
export const surfacePaws = ['none', 'top-left', 'top-right', 'bottom-left', 'bottom-right'] as const;
export type SurfacePaw = (typeof surfacePaws)[number];

/** Markanın tek renkli büyük yüzeyi ve üstündeki dev pati izi. */
export interface SurfaceProps extends CommonProps {
  /** İçerik. */
  children: ReactNode;
  /** `passport` ve `night` içindeki her bileşen kendiliğinden koyu moda geçer. `paper`, `sun`, `mint` ve `coral` kart koyu temada da ışıklı kalır. */
  tone?: SurfaceTone | undefined;
  /** Dev izin taştığı köşe. Yüzeyde tek iz olur, metnin altına gelmez. */
  paw?: SurfacePaw | undefined;
  /** Dev izin parmakları pencere olur: bir günün dört şehri. Verilen şehir kendi saatinin parmağındadır. Tam ekranda, `paw` ile birlikte verilir. */
  city?: CityName | undefined;
  /** İç boşluk. */
  padding?: 'none' | 'md' | 'lg' | undefined;
  /** Kart gibi yuvarlak köşe. Tam ekran yüzeyde kapalıdır. */
  rounded?: boolean | undefined;
  /** Bulunduğu alanın bütün yüksekliğini kaplar. Tam ekran zemin koyu temada gecedir. */
  fill?: boolean | undefined;
}
