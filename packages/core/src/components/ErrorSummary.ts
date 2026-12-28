import type { FormProblem } from '../logic/form.ts';
import type { CommonProps } from './shared.ts';

/** Düzeltilecekler, formun üstünde tek listede. Satıra basınca alanına gider. `Form` iki ve daha çok hatada kendisi çizer. @adult */
export interface ErrorSummaryProps extends CommonProps {
  /** Hatalar, formdaki sırayla. `message` alanın altındaki cümleyle aynıdır. `fixed` yazılan satır yerinde kalır ve tik alır. */
  errors: readonly FormProblem[];
  /** Başlık. Verilmezse kaç şeyin kaldığını yazar: "2 things to fix". Hepsi düzelince her zaman "All fixed" yazar. */
  title?: string | undefined;
  /** Satıra basılınca alanın adıyla çalışır. `Form` içinde verilmez, odağı form taşır. */
  onSelect?: ((name: string) => void) | undefined;
}
