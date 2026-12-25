import type { TimeString } from '../logic/date-time.ts';
import type { FieldProps, ShapedProps } from './shared.ts';

export const timePickerSizes = ['xs', 'sm', 'md', 'lg'] as const;
export type TimePickerSize = (typeof timePickerSizes)[number];

/** Günün saati, 24 saat biçiminde. Süre için NumberInput kullanılır. @adult */
export interface TimePickerProps extends FieldProps, ShapedProps {
  /** `18:30` biçiminde saat. */
  value?: TimeString | null | undefined;
  /** İlk saat: `16:30`. */
  defaultValue?: TimeString | null | undefined;
  /** Saat değişince `16:30` biçimiyle, silinince `null` ile çalışır. */
  onChange?: ((value: TimeString | null) => void) | undefined;
  /** Seçilebilen ilk saat. */
  min?: TimeString | undefined;
  /** Seçilebilen son saat. */
  max?: TimeString | undefined;
  /** Listedeki aralık, dakika. */
  step?: 5 | 10 | 15 | 30 | 60 | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: TimePickerSize | undefined;
}
