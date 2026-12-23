import type { DayString } from '../logic/date-time.ts';
import type { FieldProps } from './shared.ts';

export const datePickerSizes = ['xs', 'sm', 'md', 'lg'] as const;
export type DatePickerSize = (typeof datePickerSizes)[number];

/** Gün seçimi: elle yazılır ya da takvimden seçilir. Çocuğun doğum tarihi çocuktan istenmez. @adult */
export interface DatePickerProps extends FieldProps {
  /** `2026-12-23` biçiminde gün. */
  value?: DayString | null | undefined;
  defaultValue?: DayString | null | undefined;
  onChange?: ((value: DayString | null) => void) | undefined;
  min?: DayString | undefined;
  max?: DayString | undefined;
  isUnavailable?: ((day: DayString) => boolean) | undefined;
  size?: DatePickerSize | undefined;
}
