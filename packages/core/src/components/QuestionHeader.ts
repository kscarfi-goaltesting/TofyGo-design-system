import type { AudioSource, CommonProps } from './shared.ts';

/** Soru cümlesi ve dinle butonu. */
export interface QuestionHeaderProps extends CommonProps {
  /** En fazla sekiz kelime: "Which one is a cat?" */
  children: string;
  /** Sorunun sesi. Verilirse dinle butonu çıkar. */
  audio?: AudioSource | undefined;
  /** Sesi uygulama çalıyorsa: butona basılınca. */
  onListen?: (() => void) | undefined;
  /** Uygulama sesi çalarken `true`. */
  playing?: boolean | undefined;
  /** Görevdeki yeri: "Question 3 of 10". Ekran okuyucu başta söyler. */
  position?: string | undefined;
}
