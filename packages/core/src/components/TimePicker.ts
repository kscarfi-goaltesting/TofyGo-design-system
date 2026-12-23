import type { TimeString } from '../logic/date-time.ts';
import type { FieldProps } from './shared.ts';

export const timePickerSizes = ['xs', 'sm', 'md', 'lg'] as const;
export type TimePickerSize = (typeof timePickerSizes)[number];

/** Günün saati, 24 saat biçiminde. Süre için NumberInput kullanılır. @adult */
export interface TimePickerProps extends FieldProps {
  /** `18:30` biçiminde saat. */
  value?: TimeString | null | undefined;
  defaultValue?: TimeString | null | undefined;
  onChange?: ((value: TimeString | null) => void) | undefined;
  min?: TimeString | undefined;
  max?: TimeString | undefined;
  /** Listedeki aralık, dakika. */
  step?: 5 | 10 | 15 | 30 | 60 | undefined;
  size?: TimePickerSize | undefined;
}
