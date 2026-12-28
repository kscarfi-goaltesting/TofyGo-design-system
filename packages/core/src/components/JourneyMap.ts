import type { CityName } from '@ds/art';
import type { CommonProps } from './shared.ts';

export interface JourneyMapStop {
  /** Değişmeyen kimlik. */
  id: string;
  /** Şehrin adı. Ülke adı, sınır ve bayrak yazılmaz. */
  name: string;
  /** Damgası çizilen şehir. Verilmezse durak düz amblem izidir. */
  city?: CityName | undefined;
}

/** Şehirler arası yol. Üç soruyu yanıtlar: neredeydim, neredeyim, sırada ne var. */
export interface JourneyMapProps extends CommonProps {
  /** Haritanın adı: "Your journey". */
  label: string;
  /** Duraklar, gezilme sırasıyla. */
  stops: readonly JourneyMapStop[];
  /** Çocuğun bulunduğu durak. Değişince karakter oraya yürür. */
  current: string;
  /** Gidilen en uzak durak. Çocuk eski bir şehre dönmüşken verilir; sonraki şehirler gezilmiş kalır. */
  reached?: string | undefined;
  /** Gidilmiş ya da bulunulan durağa dokununca. Kilit simgesi yoktur. */
  onPressStop?: ((id: string) => void) | undefined;
  /**
   * Harita ekrana sığmıyorsa açılınca bulunulan durağa kayar: çocuk nerede olduğunu aramaz. Harita ekranın kendisiyse verilir.
   * Native'de kayan `SafeAreaScreen` içinde çalışır.
   */
  scrollToCurrent?: boolean | undefined;
  /** Karakter durağa varınca kimliğiyle çalışır. */
  onArrive?: ((id: string) => void) | undefined;
}
