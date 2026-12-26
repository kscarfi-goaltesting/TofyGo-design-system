import type { CommonProps, Place } from './shared.ts';

export const letterTileSizes = ['lg', 'xl'] as const;
export type LetterTileSize = (typeof letterTileSizes)[number];
export const letterTileStatuses = ['idle', 'placed', 'correct', 'not-yet', 'disabled'] as const;
export type LetterTileStatus = (typeof letterTileStatuses)[number];

/** Bir harf. Yazısı başlığın değil metnin fontudur: çocuğun okuyacağı harf süslü olmaz. */
export interface LetterTileProps extends CommonProps {
  /** Taşta yazan karakter: "c". Büyük ya da küçük, nasıl verilirse öyle çizilir. */
  letter: string;
  /** `placed`: harf kelimedeki yerine gitti, tepside boşluğu kaldı. */
  status?: LetterTileStatus | undefined;
  /** Verilirse taş buton olur. Doğru ve kapalı taş basılmaz. */
  onPress?: (() => void) | undefined;
  /** Harfin yeri: `{ value: 2, total: 5 }`. Ekran okuyucu harften sonra "2 of 5" der. Kendi cümlenizi de verebilirsiniz. */
  position?: Place | string | undefined;
  /**
   * Boy. Aynı ad bütün bileşenlerde aynı basamaktır.
   * @default 'lg'
   */
  size?: LetterTileSize | undefined;
}
