import type { CityName } from '@tofygo/art';
import type { IconData } from '@tofygo/icons';
import type { CommonProps } from './shared.ts';

export const avatarSizes = ['sm', 'md', 'lg'] as const;
export type AvatarSize = (typeof avatarSizes)[number];
export const avatarInks = ['passport', 'dusk', 'city-park', 'street-light', 'night-train'] as const;
export type AvatarInk = (typeof avatarInks)[number];

/** Kişinin küçük işareti. Fotoğraf yoktur; damga, eldeki nesne ve mürekkep rengi kişiyi ayırır. */
export interface AvatarProps extends CommonProps {
  /** Kişinin adı. Ekran okuyucu bunu söyler, `item` ve `city` yoksa baş harfi görünür. Çocuktan istenmez, ebeveyn yazar. */
  name: string;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: AvatarSize | undefined;
  /** Mürekkep rengi. Yanında ad bulunduğu için renk tek başına kişiyi anlatmaz. */
  ink?: AvatarInk | undefined;
  /** Çerçevedeki şehir damgası. */
  city?: CityName | undefined;
  /** Damganın yerine duran nesne. */
  item?: IconData | undefined;
  /** Adı yanında yazıyorsa `true`: ekran okuyucu iki kez okumaz. */
  decorative?: boolean | undefined;
}
