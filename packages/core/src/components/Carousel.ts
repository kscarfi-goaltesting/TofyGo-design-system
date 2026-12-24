import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

/** Yana kayan parçalar. Kendiliğinden ilerlemez, önceki ve sonraki butonu vardır. */
export interface CarouselProps extends CommonProps {
  /** Neyin dizisi: "Cities". */
  label: string;
  /** Kartlar: kimlik, ekran okuyucunun söylediği ad ve içerik. */
  items: readonly { id: string; label: string; content: ReactNode }[];
  /** Öndeki parça, 0'dan başlar. */
  value?: number | undefined;
  /** İlk görünen kartın sırası, sıfırdan başlar. */
  defaultValue?: number | undefined;
  /** Görünen kart değişince sırasıyla çalışır. */
  onChange?: ((index: number) => void) | undefined;
}
