import type { ChoiceOption, ControlSize, FieldProps, ShapedProps } from './shared.ts';

/** Listeden birden çok seçim. Beş ve daha az seçenek hep görünsün: CheckboxGroup. Dar kapta liste alttan açılan panel olur. */
export interface MultiSelectProps extends FieldProps, ShapedProps {
  /** Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. */
  options: readonly ChoiceOption[];
  /** Seçili değerler. Verilirse siz yönetirsiniz. */
  value?: readonly string[] | undefined;
  /** İlk seçili değerler. */
  defaultValue?: readonly string[] | undefined;
  /** Seçilenler, listedeki sırayla. Listede olmayan seçim silinmez, başta gelir. */
  onChange?: ((value: string[]) => void) | undefined;
  /** Seçim yokken: "Pick classes". */
  placeholder?: string | undefined;
  /** En çok kaç seçim. Dolunca ötekiler kapanır ve nedeni yazar. */
  max?: number | undefined;
  /**
   * Listenin üstünde arama kutusu olsun mu?
   * @default 12 seçenekten çoksa `true`
   */
  searchable?: boolean | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ControlSize | undefined;
}
