import type { ChoiceOption, CommonProps, ControlSize } from './shared.ts';

/** İki ile beş seçenek, hepsi görünür. Fazlası için Select. */
export interface SegmentedControlProps extends CommonProps {
  /** Seçimin adı. */
  label: string;
  /** Etiketi görünmez yapar. */
  hideLabel?: boolean | undefined;
  options: readonly Pick<ChoiceOption, 'value' | 'label' | 'icon' | 'lang' | 'disabled'>[];
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((value: string) => void) | undefined;
  size?: ControlSize | undefined;
  /** Kabın bütün genişliğini kaplar, parçalar eşit olur. */
  fullWidth?: boolean | undefined;
  disabled?: boolean | undefined;
}
