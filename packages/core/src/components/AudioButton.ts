import type { AudioSource, CommonProps, SharedAudio } from './shared.ts';

export const audioButtonSizes = ['md', 'lg', 'xl'] as const;
export type AudioButtonSize = (typeof audioButtonSizes)[number];

/** Kelimeyi ya da cümleyi çalar. Çalarken bütün efektler susar. */
export interface AudioButtonProps extends CommonProps {
  /** Çalınan yazı. Ekran okuyucu "Listen: cat" der. Cevabı ele veriyorsa `label` verilir. */
  text: string;
  /** Cevabı söylemeyen ad: "Listen to the word". */
  label?: string | undefined;
  /** Sesin yeri ya da `useAudio`'nun verdiği ses. Ses telaffuz listesinden gelir. */
  source?: AudioSource | SharedAudio | undefined;
  /** Butona basılınca. Sesi uygulama kendi çalıcısıyla çalıyorsa `playing` ile birlikte verilir. */
  onPress?: (() => void) | undefined;
  /** Uygulama sesi çalarken `true`. */
  playing?: boolean | undefined;
  /** Ses gelirken `true`. */
  loading?: boolean | undefined;
  /** Sonuna gelince çalışır. */
  onEnd?: (() => void) | undefined;
  /** Aynı kelimeyi 0,75 hızında çalar. İkonu kaplumbağa olur, sesin perdesi değişmez. */
  slow?: boolean | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: AudioButtonSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
