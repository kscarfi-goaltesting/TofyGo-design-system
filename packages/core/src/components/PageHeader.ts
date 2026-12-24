import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const pageHeaderSizes = ['md', 'lg'] as const;
export type PageHeaderSize = (typeof pageHeaderSizes)[number];

/** Ekranın başlığı, geri butonu ve en fazla bir ikincil iş. */
export interface PageHeaderProps extends CommonProps {
  /** Sayfanın adı. Sayfadaki tek birinci düzey başlıktır. */
  title: string;
  /** Başlığın altındaki tek cümle. */
  description?: string | undefined;
  /** Verilirse geri butonu çıkar. */
  onBack?: (() => void) | undefined;
  /** Geri butonunun adı. Verilmezse "Back". */
  backLabel?: string | undefined;
  /** Sağdaki tek iş. */
  action?: ReactNode | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: PageHeaderSize | undefined;
}
