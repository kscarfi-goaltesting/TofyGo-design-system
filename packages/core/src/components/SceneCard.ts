import type { CityName, NeighbourName } from '@ds/art';
import type { AudioSource, CommonProps, SharedAudio } from './shared.ts';

export const sceneCardSizes = ['md', 'lg', 'fill'] as const;
export type SceneCardSize = (typeof sceneCardSizes)[number];

/** Konuşmanın geçtiği yer, konuşan komşu ve dinle butonu. */
export interface SceneCardProps extends CommonProps {
  /** Konuşmanın geçtiği şehir. Marka o şehri çizmemişse yalnızca dinle butonu kalır; ekran bunu `hasScene(city)` ile önceden bilir. */
  city: CityName;
  /** Konuşan komşu. Verilmezse ya da marka onu çizmemişse yalnızca yer görünür. Elindeki ve başındaki cevabı göstermez. */
  speaker?: NeighbourName | undefined;
  /** Konuşmanın sesi: dosyanın yeri ya da `useAudio`'nun verdiği ses. Verilirse dinle butonu çıkar. */
  audio?: AudioSource | SharedAudio | undefined;
  /** Butona basılınca. Sesi uygulama kendi çalıcısıyla çalıyorsa `playing` ile birlikte verilir. */
  onListen?: (() => void) | undefined;
  /** Uygulama sesi çalarken `true`. */
  playing?: boolean | undefined;
  /** Kim, nerede: ekran okuyucunun cümlesi. Verilmezse çizimin kendi anlatımı okunur. O cümle cevabı söylüyorsa sizinki verilir. */
  alt?: string | undefined;
  /**
   * Boy. `lg` sahnenin tamamını gösterir (16:9). `md` alçaktır (5:2). `fill` telefonda sorudan ve şıklardan kalan yeri alır:
   * yer varsa 4:3'e kadar uzar, yanları kırpılır; en az buton kadardır. Yer iyice azalınca resim butonun yanına geçer. Kabı esnek bir dikey dizidir (`Stack grow`).
   * @default 'lg'
   */
  size?: SceneCardSize | undefined;
}
