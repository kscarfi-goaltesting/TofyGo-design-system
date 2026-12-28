import type { DayRange } from '../logic/day-range.ts';
import type { DayString } from '../logic/date-time.ts';
import type { DatePickerSize } from './DatePicker.ts';
import type { FieldProps, ShapedProps } from './shared.ts';

/** İki gün arası: elle yazılır, takvimden ya da hazır aralıklardan seçilir. İki uç da aralığın içindedir. @adult */
export interface DateRangePickerProps extends FieldProps, ShapedProps {
  /** `{ start: '2026-12-01', end: '2026-12-23' }`. Seçim yoksa `null`. Verilirse siz yönetirsiniz. */
  value?: DayRange | null | undefined;
  /** İlk aralık. */
  defaultValue?: DayRange | null | undefined;
  /** İki gün de seçilince aralıkla, silinince `null` ile çalışır. Yarım seçimde çalışmaz. */
  onChange?: ((value: DayRange | null) => void) | undefined;
  /** Seçilebilen ilk gün. */
  min?: DayString | undefined;
  /** Seçilebilen son gün. */
  max?: DayString | undefined;
  /** Seçilemeyen günler için `true` döndürür. */
  isUnavailable?: ((day: DayString) => boolean) | undefined;
  /** Takvimin yanındaki hazır aralıklar: "This week", "Last 30 days". */
  presets?: readonly { label: string; value: DayRange }[] | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: DatePickerSize | undefined;
}
