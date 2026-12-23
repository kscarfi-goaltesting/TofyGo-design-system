import type { CommonProps } from './shared.ts';

export const numberPadSizes = ['md', 'lg'] as const;
export type NumberPadSize = (typeof numberPadSizes)[number];

/** Büyük rakam tuşları ve yazılan sayı. ParentGate bunu kullanır. */
export interface NumberPadProps extends CommonProps {
  /** Ne yazıldığı: "Your answer". */
  label: string;
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((value: string) => void) | undefined;
  /** En çok kaç rakam. */
  maxLength?: number | undefined;
  /** Verilirse son tuş onaylar. */
  onSubmit?: ((value: string) => void) | undefined;
  size?: NumberPadSize | undefined;
  disabled?: boolean | undefined;
}
