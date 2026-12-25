import type { DayString } from '../logic/date-time.ts';
import type { FieldProps, ShapedProps } from './shared.ts';

export const datePickerSizes = ['xs', 'sm', 'md', 'lg'] as const;
export type DatePickerSize = (typeof datePickerSizes)[number];

/** Gün seçimi: elle yazılır ya da takvimden seçilir. Çocuğun doğum tarihi çocuktan istenmez. @adult */
export interface DatePickerProps extends FieldProps, ShapedProps {
  /** `2026-12-23` biçiminde gün. */
  value?: DayString | null | undefined;
  /** İlk tarih: `2026-12-23`. */
  defaultValue?: DayString | null | undefined;
  /** Tarih değişince `2026-12-23` biçimiyle, silinince `null` ile çalışır. */
  onChange?: ((value: DayString | null) => void) | undefined;
  /** Seçilebilen ilk gün. */
  min?: DayString | undefined;
  /** Seçilebilen son gün. */
  max?: DayString | undefined;
  /** Seçilemeyen günler için `true` döndürür. */
  isUnavailable?: ((day: DayString) => boolean) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: DatePickerSize | undefined;
}
