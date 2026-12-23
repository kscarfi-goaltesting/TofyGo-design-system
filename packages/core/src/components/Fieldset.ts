import type { ReactNode } from 'react';
import type { CommonProps, FieldStatus } from './shared.ts';

/** İlgili alanları tek başlıkta toplar. */
export interface FieldsetProps extends CommonProps {
  /** Grubun adı. Her alandan önce okunur. */
  legend: string;
  description?: string | undefined;
  children: ReactNode;
  status?: FieldStatus | undefined;
  message?: string | undefined;
  /** İçindeki bütün alanları kapatır. */
  disabled?: boolean | undefined;
}
