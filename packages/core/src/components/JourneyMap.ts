import type { CityName } from '@tofygo/art';
import type { CommonProps } from './shared.ts';

export interface JourneyMapStop {
  /** Değişmeyen kimlik. */
  id: string;
  /** Şehrin adı. Ülke adı, sınır ve bayrak yazılmaz. */
  name: string;
  /** Damgası çizilen şehir. Verilmezse durak düz pati izidir. */
  city?: CityName | undefined;
}

/** Şehirler arası yol. Üç soruyu yanıtlar: neredeydim, neredeyim, sırada ne var. */
export interface JourneyMapProps extends CommonProps {
  /** Haritanın adı: "Your journey". */
  label: string;
  /** Duraklar, gezilme sırasıyla. */
  stops: readonly JourneyMapStop[];
  /** Çocuğun bulunduğu durak. Değişince Tofy oraya yürür. */
  current: string;
  /** Gidilen en uzak durak. Çocuk eski bir şehre dönmüşken verilir; sonraki şehirler gezilmiş kalır. */
  reached?: string | undefined;
  /** Gidilmiş ya da bulunulan durağa dokununca. Kilit simgesi yoktur. */
  onPressStop?: ((id: string) => void) | undefined;
  /** Tofy durağa varınca kimliğiyle çalışır. */
  onArrive?: ((id: string) => void) | undefined;
}
