import type { FieldProps } from './shared.ts';

export const fileUploadSizes = ['md', 'lg'] as const;
export type FileUploadSize = (typeof fileUploadSizes)[number];

export interface UploadItem {
  /** Değişmeyen kimlik. */
  id: string;
  /** Dosyanın adı. */
  name: string;
  /** Bayt. */
  bytes?: number | undefined;
  /** Yükleniyor, bitti ya da yüklenemedi. */
  state: 'loading' | 'done' | 'failed';
  /** 0 ile 1 arası. Bilinmiyorsa verilmez. */
  progress?: number | undefined;
  /** Yüklenemediyse ne yapılacağı: "This file is over 10 MB. Pick a smaller one." */
  message?: string | undefined;
}

/** Seçilen dosya. Web'de `file`, native'de `uri` doludur. */
export interface PickedFile {
  /** Dosyanın adı. */
  name: string;
  /** Bayt. */
  bytes?: number | undefined;
  /** Türü: `application/pdf`. */
  mimeType?: string | undefined;
  /** Yalnızca web: tarayıcının `File` nesnesi. */
  file?: Blob | undefined;
  /** Yalnızca native: dosyanın yeri. */
  uri?: string | undefined;
}

/** Yetişkinin dosya yüklemesi. Çocuk fotoğrafı için kullanılmaz. @adult */
export interface FileUploadProps extends FieldProps {
  /** Kabul edilen türler: `['application/pdf', '.csv']`. */
  accept?: readonly string[] | undefined;
  /** Birden çok dosya seçilebilsin mi? */
  multiple?: boolean | undefined;
  /** Bir dosyanın en büyük boyu, bayt. Sınır ekranda yazar. */
  maxBytes?: number | undefined;
  /** Yüklenen dosyalar. Yüklemeyi uygulama yapar, durumunu buradan verir. */
  files?: readonly UploadItem[] | undefined;
  /** Dosya seçilince ya da bırakılınca. Türü ya da boyu uymayanlar gelmez, kullanıcıya yazılır. */
  onPick: (files: PickedFile[]) => void;
  /** Dosya listeden çıkarılınca kimliğiyle çalışır. */
  onRemove?: ((id: string) => void) | undefined;
  /** “Try again” butonuna basılınca dosyanın kimliğiyle çalışır. */
  onRetry?: ((id: string) => void) | undefined;
  /** Yalnızca native: sistem dosya seçicisini açan işlev. Kütüphane bir seçiciye bağlanmaz. */
  openPicker?: (() => Promise<PickedFile[]>) | undefined;
  /** Boy. Aynı ad bütün bileşenlerde aynı basamaktır. */
  size?: FileUploadSize | undefined;
}
