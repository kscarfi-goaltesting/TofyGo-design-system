import type { CommonProps } from './shared.ts';

export const hintButtonSizes = ['md', 'lg'] as const;
export type HintButtonSize = (typeof hintButtonSizes)[number];

/** İpucunu açar. Hak saymaz, bedeli yoktur. */
export interface HintButtonProps extends CommonProps {
  /** İpucu cümlesi. Cevabı söylemez. */
  hint: string;
  /** Açık mı? Verilirse siz yönetirsiniz. */
  open?: boolean | undefined;
  /** İlk hâli açık olsun mu? Sonrasını bileşen kendisi yönetir. */
  defaultOpen?: boolean | undefined;
  /** Açılınca `true`, kapanınca `false` ile çalışır. */
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: HintButtonSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
