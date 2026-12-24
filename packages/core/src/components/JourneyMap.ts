import type { CityName } from '@tofygo/art';
import type { CommonProps } from './shared.ts';

export interface JourneyMapStop {
  id: string;
  /** Şehrin adı. Ülke adı, sınır ve bayrak yazılmaz. */
  name: string;
  city?: CityName | undefined;
}

/** Şehirler arası yol. Üç soruyu yanıtlar: neredeydim, neredeyim, sırada ne var. */
export interface JourneyMapProps extends CommonProps {
  /** Haritanın adı: "Your journey". */
  label: string;
  stops: readonly JourneyMapStop[];
  /** Çocuğun bulunduğu durak. Değişince Tofy oraya yürür. */
  current: string;
  /** Gidilen en uzak durak. Çocuk eski bir şehre dönmüşken verilir; sonraki şehirler gezilmiş kalır. */
  reached?: string | undefined;
  /** Gidilmiş ya da bulunulan durağa dokununca. Kilit simgesi yoktur. */
  onPressStop?: ((id: string) => void) | undefined;
  onArrive?: ((id: string) => void) | undefined;
}
