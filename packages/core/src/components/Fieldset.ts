import type { ReactNode } from 'react';
import type { CommonProps, FieldStatus } from './shared.ts';

/** İlgili alanları tek başlıkta toplar. */
export interface FieldsetProps extends CommonProps {
  /** Formdaki adı. `Form` grubun hatasını bu ada göre buraya götürür. */
  name?: string | undefined;
  /** Grubun adı. Her alandan önce okunur. */
  legend: string;
  /** Grubun adının altındaki açıklama. */
  description?: string | undefined;
  /** Birlikte cevaplanan alanlar. */
  children: ReactNode;
  /**
   * Sonuç. Düzeltilecek bir şey varsa yetişkinde `danger`, çocukta `not-yet`: ikon ve cümleyle birlikte görünür.
   * @default 'default'
   */
  status?: FieldStatus | undefined;
  /** Sonucun cümlesi: ne olduğunu ve ne yapılacağını söyler. */
  message?: string | undefined;
  /** İçindeki bütün alanları kapatır. */
  disabled?: boolean | undefined;
}
