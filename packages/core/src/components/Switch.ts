import type { CommonProps } from './shared.ts';

export const switchSizes = ['sm', 'md', 'lg'] as const;
export type SwitchSize = (typeof switchSizes)[number];

/** Hemen uygulanan açma ve kapama. */
export interface SwitchProps extends CommonProps {
  /** Açılan şeyin adı: "Sound". "Turn on" yazılmaz. */
  label: string;
  /** Ayarın ne yaptığını anlatan cümle. */
  description?: string | undefined;
  /** Açık mı? Verilirse siz yönetirsiniz. */
  checked?: boolean | undefined;
  /** İlk hâli açık olsun mu? */
  defaultChecked?: boolean | undefined;
  /** Açılınca `true`, kapanınca `false` ile çalışır. */
  onChange?: ((checked: boolean) => void) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: SwitchSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
