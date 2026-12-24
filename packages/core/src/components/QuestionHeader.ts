import type { AudioSource, CommonProps, SharedAudio } from './shared.ts';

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
  /** Görevdeki yeri: "Question 3 of 10". Ekran okuyucu başta söyler. */
  position?: string | undefined;
}
