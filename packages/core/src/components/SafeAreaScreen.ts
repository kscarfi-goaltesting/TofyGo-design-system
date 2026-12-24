import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';
import type { SurfacePaw, SurfaceTone } from './Surface.ts';

export const screenEdges = ['top', 'right', 'bottom', 'left'] as const;
export type ScreenEdge = (typeof screenEdges)[number];

/** Ekranın dış kabı: çentik, alt çubuk ve yatay telefon payını bırakır. */
export interface SafeAreaScreenProps extends CommonProps {
  children: ReactNode;
  tone?: SurfaceTone | undefined;
  paw?: SurfacePaw | undefined;
  /** İçerik uzunsa kayar. Web'de sayfa zaten kayar, orada etkisi yoktur. */
  scroll?: boolean | undefined;
  /** Altta sabit duran parça, çoğunlukla ActionBar. */
  footer?: ReactNode | undefined;
  /** Pay bırakılan kenarlar. */
  edges?: readonly ScreenEdge[] | undefined;
}
