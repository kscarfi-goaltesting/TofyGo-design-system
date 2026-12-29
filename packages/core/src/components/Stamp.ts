import type { CityName } from '@ds/art';
import type { CommonProps } from './shared.ts';

export const stampSizes = ['md', 'lg', 'xl'] as const;
export type StampSize = (typeof stampSizes)[number];

/** Şehir damgası. Çizim marka dosyasından gelir. */
export interface StampProps extends CommonProps {
  /** Damganın şehri. Markanın çizmediği yerde damganın içinde adı yazar: `new-york` → "New York". */
  city: CityName;
  /** `empty`: damganın yeri kesik çizgiyle bekler. Basılan damga silinmez. */
  state?: 'empty' | 'stamped' | undefined;
  /** Eğim, −9 ile 9 derece arası. Verilmezse şehre göre sabit bir eğim gelir. */
  tilt?: number | undefined;
  /** Mürekkebi, 0 ile 1 arası: azında kâğıdın dokusu görünür, çoğunda iz dolar. Verilmezse boyu belirler: `xl` damga dokuludur. */
  ink?: number | undefined;
  /** 96, 160 ya da 240 px. */
  size?: StampSize | undefined;
  /** Damga gözün önünde basılır. Yalnızca kazanıldığı anda. */
  animated?: boolean | undefined;
  /** Yanında şehrin adı yazıyorsa `true`. */
  decorative?: boolean | undefined;
}
