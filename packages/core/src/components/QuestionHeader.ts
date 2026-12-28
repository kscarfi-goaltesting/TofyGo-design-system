import type { AudioSource, CommonProps, Place, SharedAudio } from './shared.ts';

/** Soru cümlesi ve dinle butonu. */
export interface QuestionHeaderProps extends CommonProps {
  /** En fazla sekiz kelime: "Which one is a cat?" */
  children: string;
  /** Sorunun sesi: dosyanın yeri ya da `useAudio`'nun verdiği ses. Verilirse dinle butonu çıkar. */
  audio?: AudioSource | SharedAudio | undefined;
  /** Butona basılınca. Sesi uygulama kendi çalıcısıyla çalıyorsa `playing` ile birlikte verilir. */
  onListen?: (() => void) | undefined;
  /** Uygulama sesi çalarken `true`. */
  playing?: boolean | undefined;
  /** Görevdeki yeri: `{ value: 3, total: 10 }`. Ekran okuyucu başta "Question 3 of 10" der. Soru değilse kendi cümlenizi verin: "Word 3 of 10". */
  position?: Place | string | undefined;
}
