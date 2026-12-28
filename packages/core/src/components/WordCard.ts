import type { WordName } from '@ds/art';
import type { AudioSource, CommonProps, ImageSource } from './shared.ts';

export const wordCardSizes = ['md', 'lg'] as const;
export type WordCardSize = (typeof wordCardSizes)[number];
export const wordCardStatuses = ['idle', 'selected', 'correct', 'not-yet'] as const;
export type WordCardStatus = (typeof wordCardStatuses)[number];

/** Çizim üstte, kelime altında. Aynı kelime her oyunda aynı çizimle görünür. */
export interface WordCardProps extends CommonProps {
  /** İngilizce kelime. */
  text: string;
  /** Markanın hazır çizimi: `apple`. `source` verilirse o görünür. */
  word?: WordName | undefined;
  /** Uygulamanın görseli. */
  source?: ImageSource | undefined;
  /** Verilirse kartın tamamı dokunulur. */
  onPress?: (() => void) | undefined;
  /** Kartın durumu: seçili, doğru ya da henüz değil. */
  status?: WordCardStatus | undefined;
  /** Kelimenin sesi. Verilirse kartta dinle butonu çıkar. */
  audio?: AudioSource | undefined;
  /**
   * Kelimenin parçaları: `['um', 'brel', 'la']`. Verilince kelime yerinde parçalarına ayrılır, kaldırılınca birleşir; kartın boyu değişmez.
   * Ekran okuyucu kelimeyi hep bütün okur.
   */
  parts?: readonly string[] | undefined;
  /** Şu an duyulan parçanın sırası, sıfırdan sayılır. O parça vurgu renginde durur. Sesin yerinden `useSpokenPart` hesaplar. */
  spokenPart?: number | null | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: WordCardSize | undefined;
}
