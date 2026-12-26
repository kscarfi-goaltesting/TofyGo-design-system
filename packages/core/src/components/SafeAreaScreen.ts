import type { CityName } from '@ds/art';
import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';
import type { SurfaceEmblem, SurfaceTone } from './Surface.ts';

export const screenEdges = ['top', 'right', 'bottom', 'left'] as const;
export type ScreenEdge = (typeof screenEdges)[number];

export const screenWidths = ['default', 'wide'] as const;
export type ScreenWidth = (typeof screenWidths)[number];

/** Ekranın dış kabı: çentik, alt çubuk ve yatay telefon payını bırakır. */
export interface SafeAreaScreenProps extends CommonProps {
  /** Ekranın içeriği. */
  children: ReactNode;
  /** Ekranın işi: `page` okunan ekran, `welcome` karşılama, `finale` kapanış. Bütün adları Surface sayfasında. */
  tone?: SurfaceTone | undefined;
  /** Köşeden taşan dev amblem. Ekranda bir tane bulunur. */
  emblem?: SurfaceEmblem | undefined;
  /** Dev izin parçaları pencere olur: bir günün dört şehri. Verilen şehir kendi saatinin parçasındadır. `emblem` ile birlikte verilir. */
  city?: CityName | undefined;
  /** Yalnızca native'de etkilidir: içerik uzunsa kayar. Web'de sayfa zaten kayar. */
  scroll?: boolean | undefined;
  /** Ekranın tepesinde kenardan kenara duran haber: Banner. Güvenli payın altından başlar, sayfayla birlikte kayar. */
  banner?: ReactNode | undefined;
  /** Altta sabit duran parça, çoğunlukla ActionBar. */
  footer?: ReactNode | undefined;
  /** İçeriğin en çok genişliği: okunan ekran 680, tablolu yetişkin ekranı 1280 piksel. */
  width?: ScreenWidth | undefined;
  /** Pay bırakılan kenarlar. */
  edges?: readonly ScreenEdge[] | undefined;
}
