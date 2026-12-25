import type { CommonProps, FieldStatus } from './shared.ts';

export const checkboxSizes = ['sm', 'md', 'lg'] as const;
export type CheckboxSize = (typeof checkboxSizes)[number];

/** Tek bir evet ya da hayır. Kaydedince uygulanır; hemen uygulanan için Switch. */
export interface CheckboxProps extends CommonProps {
  /** Formdaki adı. `Form` hatayı bu ada göre alana götürür; web'de gönderilen değerin de adıdır. */
  name?: string | undefined;
  /** İşaretlenince ne olacağı. Olumsuz cümle kurulmaz. */
  label: string;
  /** Etiketi ekranda gizler, ekran okuyucu yine okur. Yalnızca ne seçildiği yanındaki satırdan belliyse. */
  hideLabel?: boolean | undefined;
  /** Etiketin altındaki kısa açıklama. */
  description?: string | undefined;
  /** İşaretli mi? Verilirse siz yönetirsiniz. */
  checked?: boolean | undefined;
  /** İlk hâli işaretli olsun mu? */
  defaultChecked?: boolean | undefined;
  /** İşaretlenince `true`, kaldırılınca `false` ile çalışır. */
  onChange?: ((checked: boolean) => void) | undefined;
  /** Alt seçeneklerin bir kısmı işaretli. */
  indeterminate?: boolean | undefined;
  /**
   * Sonuç. Düzeltilecek bir şey varsa yetişkinde `danger`, çocukta `not-yet`: ikon ve cümleyle birlikte görünür.
   * @default 'default'
   */
  status?: FieldStatus | undefined;
  /** Sonucun cümlesi: ne olduğunu ve ne yapılacağını söyler. */
  message?: string | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: CheckboxSize | undefined;
  /** Şimdilik kullanılamaz. Nedeni yakınında yazılır. */
  disabled?: boolean | undefined;
}
