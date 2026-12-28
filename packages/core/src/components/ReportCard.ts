import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const reportCardSizes = ['md', 'lg'] as const;
export type ReportCardSize = (typeof reportCardSizes)[number];

/** Raporun bir kartı. Yapılacak tek işle biter. Kayıp dili, düşen ok ve karakter yoktur. @adult */
export interface ReportCardProps extends CommonProps {
  /** Kimin neyi: "Deniz’s week". Kartın başlığı olur, ekran okuyucu kartı bununla söyler. */
  title: string;
  /** Ne öğrenildiği, bir cümle. */
  summary?: string | undefined;
  /** ReportBars, SkillProgress ya da liste. */
  children?: ReactNode | undefined;
  /** Yapılacak tek iş: "Next lesson: listening, 10 minutes." */
  nextStep: string;
  /** O işi başlatan buton. */
  action?: ReactNode | undefined;
  /** Veri beklenirken `true`. Başlık yazar; özetin, içeriğin ve yapılacak işin yerini çizgiler tutar. */
  loading?: boolean | undefined;
  /** Bilgi yokken görünen cümle. Verilirse `children` yerine yazılır. */
  emptyText?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ReportCardSize | undefined;
}
