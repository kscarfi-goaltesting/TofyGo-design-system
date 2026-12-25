import type { IconData } from '@ds/icons';
import type { CommonProps, ControlSize, NamedProps, ShapedProps, TextContent } from './shared.ts';

/** Açık kalan buton: "Captions", "Slow". Ayar ekranında Switch, seçeneklerden biri için SegmentedControl kullanılır. */
export interface ToggleButtonProps extends CommonProps, NamedProps, ShapedProps {
  /** Açılan şeyin adı. Açılınca değişmez: "Captions" kalır, "Hide captions" olmaz. */
  children: TextContent;
  /** `@ds/icons` içinden bir ikon. */
  icon: IconData;
  /** Açıkken görünen ikon. Verilmezse onay işaretidir: açık olduğu yalnızca renkle anlatılmaz. */
  selectedIcon?: IconData | undefined;
  /** Açık mı? Verilirse siz yönetirsiniz. */
  selected?: boolean | undefined;
  /** İlk hâli açık olsun mu? Sonrasını bileşen kendisi yönetir. */
  defaultSelected?: boolean | undefined;
  /** Açılınca `true`, kapanınca `false` ile çalışır. */
  onChange?: ((selected: boolean) => void) | undefined;
  /**
   * Yükseklik: 32, 40, 48, 56, 64 px. `xs` yalnızca yetişkin ekranında.
   * @default child 'lg', adult 'md'
   */
  size?: ControlSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
  /** Kabın bütün genişliğini kaplar. */
  fullWidth?: boolean | undefined;
}
