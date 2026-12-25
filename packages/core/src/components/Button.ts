import type { IconData } from '@ds/icons';
import type { CommonProps, ControlSize, NamedProps, ShapedProps, TextContent } from './shared.ts';

export const buttonVariants = ['primary', 'secondary', 'quiet', 'accent', 'danger'] as const;
export type ButtonVariant = (typeof buttonVariants)[number];

/** Bir iş yapan buton. Ekranda tek ana buton olur, o da altta durur. */
export interface ButtonProps extends CommonProps, NamedProps, ShapedProps {
  /** Fiille başlar, en fazla üç kelime: "Continue", "Pick a city". */
  children: TextContent;
  /** Basılınca çalışır. */
  onPress?: (() => void) | undefined;
  /** `primary` ekranda bir tane. `accent` yalnızca `brand` ve `finale` yüzeyinde. `danger` silme içindir ve yalnızca `adult`. */
  variant?: ButtonVariant | undefined;
  /**
   * Yükseklik: 32, 40, 48, 56, 64 px. `xs` yalnızca yetişkin ekranında.
   * @default child 'lg', adult 'md'
   */
  size?: ControlSize | undefined;
  /** `@ds/icons` içinden bir ikon: `icon={ListenIcon}`. */
  icon?: IconData | undefined;
  /** İkon yazının başında mı, sonunda mı? Sonda yalnızca yön gösteren ok durur. */
  iconPosition?: 'start' | 'end' | undefined;
  /** İş sürerken `true`. Genişlik değişmez, ikinci dokunuş sayılmaz, odak kaybolmaz. */
  loading?: boolean | undefined;
  /** Sürerken okunan yazı. Verilmezse butonun kendi yazısı kalır. */
  loadingLabel?: string | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
  /** Kabın bütün genişliğini kaplar. */
  fullWidth?: boolean | undefined;
}
