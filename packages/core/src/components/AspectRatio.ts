import type { ReactNode } from 'react';
import type { ImageRatio } from './Image.ts';
import type { CommonProps } from './shared.ts';

/** İçeriğin oranını korur. Yüklenirken sayfa kaymaz. */
export interface AspectRatioProps extends CommonProps {
  /** Kutuyu dolduran görsel ya da video. */
  children: ReactNode;
  /** Soru görselinde 4:3. */
  ratio?: ImageRatio | undefined;
}
