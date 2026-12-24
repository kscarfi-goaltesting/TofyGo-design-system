import type { ReactNode } from 'react';
import type { CommonProps, ContentLanguage } from './shared.ts';

export const textSizes = ['word', 'question', 'body', 'label', 'helper'] as const;
export type TextSize = (typeof textSizes)[number];

/** Başlık dışındaki her yazı. */
export interface TextProps extends CommonProps {
  /** Yazı. */
  children: ReactNode;
  /** `word` öğretilen kelime, `question` soru cümlesi, `body` metin, `label` alan adı, `helper` yardımcı metin. */
  size?: TextSize | undefined;
  /** Kalın yazar. `word`, `question` ve `label` zaten kalındır. */
  strong?: boolean | undefined;
  /** `soft` yardımcı bilgidir. Önemli bilgi `soft` yazılmaz. */
  tone?: 'default' | 'soft' | undefined;
  /** Yazının hizası. */
  align?: 'start' | 'center' | 'end' | undefined;
  /** Yazının dili sayfanın dilinden farklıysa verilir. Türkçe ekrandaki İngilizce kelimede her zaman verilir. */
  lang?: ContentLanguage | undefined;
  /** Bu kadar satırdan sonrası kesilir. Kesilen yazının tamamı başka bir yerde okunabilmelidir. */
  maxLines?: number | undefined;
}
