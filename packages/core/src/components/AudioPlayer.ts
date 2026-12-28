import type { HeadingLevel } from './Heading.ts';
import type { AudioSource, CommonProps } from './shared.ts';

export const audioPlayerSizes = ['md', 'lg'] as const;
export type AudioPlayerSize = (typeof audioPlayerSizes)[number];

/** Uzun ses ve hikâye. Tek kelime için AudioButton kullanılır. */
export interface AudioPlayerProps extends CommonProps {
  /** Hikâyenin ya da şarkının adı: "The little seal". Çaların başlığı olur. */
  title: string;
  /** Yalnızca web'de etkilidir: başlığın sayfadaki sırası. Telefonda başlığın düzeyi yoktur. */
  level?: HeadingLevel | undefined;
  /** Ses dosyasının yeri. */
  source: AudioSource;
  /** Sesin yazılı hâli. Ekranda açılıp okunur; duymayan çocuk için zorunludur. */
  transcript: string;
  /** Seçilebilen hızlar. */
  speeds?: readonly number[] | undefined;
  /** Sonuna gelince çalışır. */
  onEnd?: (() => void) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: AudioPlayerSize | undefined;
}
