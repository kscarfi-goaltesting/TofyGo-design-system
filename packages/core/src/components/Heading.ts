import type { ReactNode } from 'react';
import type { CommonProps, ContentLanguage } from './shared.ts';

export const headingSizes = ['display', 'title', 'card'] as const;
export type HeadingSize = (typeof headingSizes)[number];
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** Ekran, bölüm ve kart başlığı. */
export interface HeadingProps extends CommonProps {
  /** Başlığın yazısı. En fazla iki satır, 60 karakter. */
  children: ReactNode;
  /** Sayfadaki sırası. Ekranda bir tane `1` olur, düzey atlanmaz. Ekran okuyucu bununla gezer. */
  level: HeadingLevel;
  /** Görünen boy. Verilmezse düzeyden gelir: 1 `display`, 2 `title`, 3 ve sonrası `card`. Boy kabın genişliğiyle büyür. */
  size?: HeadingSize | undefined;
  /** Verilmezse satır, dilin yazıldığı yönden başlar. `center` tek başına duran kısa başlık içindir. */
  align?: 'start' | 'center' | undefined;
  /** Yazının dili sayfanın dilinden farklıysa verilir. */
  lang?: ContentLanguage | undefined;
}
