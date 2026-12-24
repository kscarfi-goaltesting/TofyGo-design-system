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
  /** İlk hâli seçili olsun mu? */
  defaultSelected?: boolean | undefined;
  /** Seçim değişince yeni hâliyle çalışır. */
  onChange?: ((selected: boolean) => void) | undefined;
  /** Seçim değil, tek seferlik iş. */
  onPress?: (() => void) | undefined;
  /** Verilirse sonunda kaldırma butonu çıkar. */
  onRemove?: (() => void) | undefined;
  /** `@tofygo/icons` içinden bir ikon: `icon={ListenIcon}`. */
  icon?: IconData | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ChipSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
