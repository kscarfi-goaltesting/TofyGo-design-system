import type { ChoiceOption, CommonProps, ControlSize, ShapedProps } from './shared.ts';

/** İki ile beş seçenek, hepsi görünür. Fazlası için Select. */
export interface SegmentedControlProps extends CommonProps, ShapedProps {
  /** Neyin seçildiği: "Level". Gizlense de ekran okuyucu okur. */
  label: string;
  /** Etiketi görünmez yapar. */
  hideLabel?: boolean | undefined;
  /** Seçenekler. `value` değişmez kimliktir, `label` ekranda görünür. */
  options: readonly Pick<ChoiceOption, 'value' | 'label' | 'icon' | 'lang' | 'disabled'>[];
  /** Şimdiki değer. Verilirse siz yönetirsiniz. */
  value?: string | undefined;
  /** İlk değer. Sonrasını bileşen kendisi yönetir. */
  defaultValue?: string | undefined;
  /** Değer değişince yeni değerle çalışır. */
  onChange?: ((value: string) => void) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: ControlSize | undefined;
  /** Kabın bütün genişliğini kaplar, parçalar eşit olur. */
  fullWidth?: boolean | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
