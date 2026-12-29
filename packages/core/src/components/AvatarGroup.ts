import type { AvatarProps, AvatarShape, AvatarSize } from './Avatar.ts';
import type { CommonProps } from './shared.ts';

/** Sınıf ya da aile. Sıra başarı anlatmaz. */
export interface AvatarGroupProps extends CommonProps {
  /** Grubun adı: "Class 4A". Ekran okuyucu söyler. */
  label: string;
  /** Gösterilecek kişiler. `id` benzersizdir. */
  avatars: readonly (Pick<AvatarProps, 'name' | 'color' | 'city' | 'item'> & { id: string })[];
  /** Bu sayıdan fazlası "+3" diye yazılır. */
  max?: number | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: AvatarSize | undefined;
  /**
   * Bütün işaretlerin biçimi. `circle` tam yuvarlaktır.
   * @default 'rounded'
   */
  shape?: AvatarShape | undefined;
}
