import type { CommonProps } from './shared.ts';

export const numberPadSizes = ['md', 'lg'] as const;
export type NumberPadSize = (typeof numberPadSizes)[number];

/** Büyük rakam tuşları ve yazılan sayı. ParentGate bunu kullanır. */
export interface NumberPadProps extends CommonProps {
  /** Ne yazıldığı: "Your answer". */
  label: string;
  /** Yazılan rakamlar. Verilirse siz yönetirsiniz. */
  value?: string | undefined;
  /** İlk rakamlar. */
  defaultValue?: string | undefined;
  /** Rakam eklenince ya da silinince bütün yazıyla çalışır. */
  onChange?: ((value: string) => void) | undefined;
  /** En çok kaç rakam. */
  maxLength?: number | undefined;
  /** Verilirse son tuş onaylar. */
  onSubmit?: ((value: string) => void) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: NumberPadSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
