import type { IconData } from '@tofygo/icons';
import type { CommonProps, TextContent } from './shared.ts';

export const chipSizes = ['sm', 'md'] as const;
export type ChipSize = (typeof chipSizes)[number];

/** Süzgeç, seçim ya da kaldırılabilen küçük etiket. */
export interface ChipProps extends CommonProps {
  /** Bir ya da iki kelime. */
  children: TextContent;
  /** Seçilebilen çipte durum. Verilmezse ve `onChange` yoksa çip seçilmez. */
  selected?: boolean | undefined;
  defaultSelected?: boolean | undefined;
  onChange?: ((selected: boolean) => void) | undefined;
  /** Seçim değil, tek seferlik iş. */
  onPress?: (() => void) | undefined;
  /** Verilirse sonunda kaldırma butonu çıkar. */
  onRemove?: (() => void) | undefined;
  icon?: IconData | undefined;
  size?: ChipSize | undefined;
  disabled?: boolean | undefined;
}
