import type { ReactNode } from 'react';
import type { CommonProps, NamedProps } from './shared.ts';

export const cardSizes = ['md', 'lg'] as const;
export type CardSize = (typeof cardSizes)[number];

/** İlgili bilgiyi tek kutuda toplar. Gölge yoktur, ayrım zemin rengiyle gelir. */
export interface CardProps extends CommonProps, NamedProps {
  /** En fazla bir ikon ve bir cümle. */
  children: ReactNode;
  /** İç boşluk: `md` 16 px, `lg` 24 px. */
  size?: CardSize | undefined;
  /** Verilirse kartın tamamı dokunulur ve kenarı görünür. İçine ayrıca buton konmaz. */
  onPress?: (() => void) | undefined;
  /** Seçilebilen kartta seçili olan. Kenar kalınlaşır ve onay işareti çıkar. */
  selected?: boolean | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
