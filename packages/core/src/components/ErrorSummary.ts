import type { FormProblem } from '../logic/form.ts';
import type { CommonProps } from './shared.ts';

/** Düzeltilecekler, formun üstünde tek listede. Satıra basınca alanına gider. `Form` iki ve daha çok hatada kendisi çizer. @adult */
export interface ErrorSummaryProps extends CommonProps {
  /** Hatalar, formdaki sırayla. `message` alanın altındaki cümleyle aynıdır. */
  errors: readonly FormProblem[];
  /** Başlık. Verilmezse kaç şeyin düzeltileceğini yazar: "2 things to fix". */
  title?: string | undefined;
  /** Satıra basılınca alanın adıyla çalışır. `Form` içinde verilmez, odağı form taşır. */
  onSelect?: ((name: string) => void) | undefined;
}
