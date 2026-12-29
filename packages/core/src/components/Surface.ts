import type { CityName } from '@ds/art';
import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const surfaceTones = ['page', 'calm', 'welcome', 'record', 'notice', 'success', 'play', 'brand', 'finale', 'accent'] as const;
export type SurfaceTone = (typeof surfaceTones)[number];
/** Koyu temada da ışıklı kalan tonlar: kart açık temanın renklerini taşır. Tam ekran zemin (`fill`) olunca geceye döner. */
export const litTones: readonly SurfaceTone[] = ['record', 'notice', 'success', 'play'];
/** Zemini her temada aynı kalan tonlar: içindeki her bileşen o zemine uyan temaya geçer. */
export const surfaceThemes: Partial<Record<SurfaceTone, 'light' | 'dark'>> = { brand: 'dark', finale: 'dark', accent: 'light' };
/** Yoğun tonlar: ikinci yazı tonu ve ince kenar bu zeminlerde okunmaz, ana metnin rengine geçer. */
export const solidTones: readonly SurfaceTone[] = ['calm', 'welcome', 'success', 'play', 'brand', 'accent'];
/** Zeminin kendisi koyu ya da canlı olan yoğun tonlar: durum renkleri de okunmaz. Orada hata, doğru ve seçim ana metnin rengindedir; anlamı ikon ve kelime taşır. */
export const denseTones: readonly SurfaceTone[] = ['welcome', 'brand', 'accent'];
/** Koyu temada kartla aynı renge gelen tonlar: üstlerindeki kart, tablo ve harf taşı bir basamak açılır. */
export const cardTones: readonly SurfaceTone[] = ['calm', 'record', 'notice', 'success', 'play'];
export const surfaceEmblems = ['none', 'top-left', 'top-right', 'bottom-left', 'bottom-right'] as const;
export type SurfaceEmblem = (typeof surfaceEmblems)[number];

/** Markanın tek renkli büyük yüzeyi ve üstündeki dev amblem. */
export interface SurfaceProps extends CommonProps {
  /** Zeminin üstünde duran her şey. Yazı ve ikon rengi zemine göre kendiliğinden değişir. */
  children: ReactNode;
  /** Yüzeyin işi: `page` sayfa zemini, `calm` bekleme, `welcome` karşılama, `record` kalıcı kayıt, `notice` haber, `success` başarı, `play` oyun, `brand` markanın kendisi, `finale` kapanış, `accent` tek vurgu. `brand` ve `finale` içindeki her bileşen kendiliğinden koyu moda geçer. */
  tone?: SurfaceTone | undefined;
  /** Dev izin taştığı köşe. Yüzeyde tek iz olur, metnin altına gelmez. Amblemi olmayan markada iz çizilmez. */
  emblem?: SurfaceEmblem | undefined;
  /** Dev izin parçaları pencere olur: bir günün dört şehri. Verilen şehir kendi saatinin parçasındadır. Tam ekranda, `emblem` ile birlikte verilir. */
  city?: CityName | undefined;
  /** Kenar ile içerik arası. Kendi payını veren bir parça sarılıyorsa `none`. */
  padding?: 'none' | 'md' | 'lg' | undefined;
  /** Kart gibi yuvarlak köşe. Tam ekran yüzeyde kapalıdır. */
  rounded?: boolean | undefined;
  /** Bulunduğu alanın bütün yüksekliğini kaplar, içeriği telefonun çentiğinden ve alt çizgisinden uzak tutar. Tam ekran zemin koyu temada gecedir. */
  fill?: boolean | undefined;
}
