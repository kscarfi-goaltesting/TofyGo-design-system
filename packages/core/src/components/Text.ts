import type { ReactNode } from 'react';
import type { CommonProps, ContentLanguage } from './shared.ts';

export const textSizes = ['word', 'question', 'body', 'label', 'helper'] as const;
export type TextSize = (typeof textSizes)[number];
export const textTones = ['default', 'soft'] as const;
export type TextTone = (typeof textTones)[number];

/** Başlık dışındaki her yazı. */
export interface TextProps extends CommonProps {
  /** Metnin kendisi. Başlık için Heading, form alanının adı için alanın `label` değeri kullanılır. */
  children: ReactNode;
  /** `word` öğretilen kelime, `question` soru cümlesi, `body` metin, `label` alan adı, `helper` yardımcı metin. Cümlenin içinde verilmezse cümlenin boyunu alır. */
  size?: TextSize | undefined;
  /** Kalın yazar. `word`, `question` ve `label` zaten kalındır. */
  strong?: boolean | undefined;
  /** `soft` yardımcı bilgidir. Önemli bilgi `soft` yazılmaz. */
  tone?: TextTone | undefined;
  /** `start` okunan metin, `center` tek başına duran kısa söz, `end` alt alta duran sayılar içindir. */
  align?: 'start' | 'center' | 'end' | undefined;
  /** Yazının dili sayfanın dilinden farklıysa verilir. Türkçe ekrandaki İngilizce kelimede her zaman verilir. */
  lang?: ContentLanguage | undefined;
  /** Bu kadar satırdan sonrası kesilir. Kesilen yazının tamamı başka bir yerde okunabilmelidir. */
  maxLines?: number | undefined;
}
