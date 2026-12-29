import type { CityName } from '@ds/art';
import type { ReactNode } from 'react';
import type { PassportStamp, StampMark } from './PassportPage.ts';
import type { CommonProps } from './shared.ts';

/** Kazanılan damgayı çocuk basar: yer seçer, tutar, bırakır. Her basış bir iz verir. */
export interface StampPressProps extends CommonProps {
  /** Damgası basılacak şehir. Şehir değişince basış baştan başlar. */
  city: CityName;
  /** Sayfadaki bütün damgalar ve boş yerler, basılacak şehir de içinde: `PassportPage` ile aynı liste. Yer sayısı değişmez, iz yerini ona göre bilir. */
  stamps: readonly PassportStamp[];
  /** Basılmış iz. Verilirse sayfa basılmış durur ve yeniden basılmaz. */
  value?: StampMark | undefined;
  /** Damga kâğıttan kalkınca izi verir. Dört sayı saklanır, sonra `PassportPage` içinde `mark` olarak verilir. */
  onStamp?: ((mark: StampMark) => void) | undefined;
  /** Damga basılınca "Stamp it" butonunun yerine gelen iş: sıradaki şehre giden buton. */
  children?: ReactNode | undefined;
}
