import type { ChoiceOption, FieldProps } from './shared.ts';

export const radioSizes = ['sm', 'md', 'lg'] as const;
export type RadioSize = (typeof radioSizes)[number];

/** Seçeneklerden biri. Soru şıkkı için AnswerGroup kullanılır. */
export interface RadioGroupProps extends FieldProps {
  /** Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. */
  options: readonly ChoiceOption[];
  /** Seçili değer. Seçim yoksa `null`. */
  value?: string | null | undefined;
  /** İlk seçili değer. */
  defaultValue?: string | null | undefined;
  /**
   * Değer değişince yeni değerle çalışır. Boş başlayan seçim web'de form sıfırlanınca boşalır ama burada haber verilmez.
   * Değeri uygulama tutuyorsa onu formun `onReset` olayında boşalt.
   */
  onChange?: ((value: string) => void) | undefined;
  /** Yatay dizi dar kapta alt alta iner. */
  orientation?: 'vertical' | 'horizontal' | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: RadioSize | undefined;
}
