import type { CityName } from '@ds/art';
import type { IconData } from '@ds/icons';
import type { CommonProps } from './shared.ts';

export const avatarSizes = ['sm', 'md', 'lg'] as const;
export type AvatarSize = (typeof avatarSizes)[number];
export const avatarColors = [1, 2, 3, 4, 5] as const;
export type AvatarColor = (typeof avatarColors)[number];
export const avatarShapes = ['rounded', 'circle'] as const;
export type AvatarShape = (typeof avatarShapes)[number];

/** Kişinin küçük işareti. Fotoğraf yoktur; damga, eldeki nesne ve renk kişiyi ayırır. */
export interface AvatarProps extends CommonProps {
  /** Kişinin adı. Ekran okuyucu bunu söyler, `item` ve `city` yoksa baş harfi görünür. Çocuktan istenmez, ebeveyn yazar. */
  name: string;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: AvatarSize | undefined;
  /** Markanın beş kişi renginden biri. Yanında ad bulunduğu için renk tek başına kişiyi anlatmaz. */
  color?: AvatarColor | undefined;
  /**
   * Biçim. `circle` tam yuvarlaktır. Bir listede ve bir grupta tek biçim kullanılır.
   * @default 'rounded'
   */
  shape?: AvatarShape | undefined;
  /** Çerçevedeki şehir damgası. */
  city?: CityName | undefined;
  /** Damganın yerine duran nesne. */
  item?: IconData | undefined;
  /** Adı yanında yazıyorsa `true`: ekran okuyucu iki kez okumaz. */
  decorative?: boolean | undefined;
}
