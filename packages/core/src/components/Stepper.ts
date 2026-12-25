import type { CommonProps } from './shared.ts';

export const stepperSizes = ['md', 'lg'] as const;
export type StepperSize = (typeof stepperSizes)[number];

/** Kurulum adımları. Soru ilerlemesi için LessonProgress kullanılır. */
export interface StepperProps extends CommonProps {
  /** Neyin adımları: "Set up". */
  label: string;
  /** İlkinden sonuncuya. `label` adı, `description` altındaki tek cümle. */
  steps: readonly { id: string; label: string; description?: string | undefined }[];
  /** Bulunulan adımın kimliği. Öncekiler bitmiş sayılır. */
  current: string;
  /** Hepsi bittiyse `true`. */
  done?: boolean | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: StepperSize | undefined;
}
