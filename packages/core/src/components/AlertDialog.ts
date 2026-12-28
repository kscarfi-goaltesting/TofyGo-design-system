import type { IconData } from '@ds/icons';
import type { ReactNode } from 'react';
import type { CommonProps } from './shared.ts';

export const alertDialogTones = ['danger', 'default'] as const;
export type AlertDialogTone = (typeof alertDialogTones)[number];

/**
 * Geri alınamayan işten önceki son durak. Yalnızca iki çıkışı vardır: vazgeç ya da yap. Dışına dokununca kapanmaz, odak zararsız
 * butondadır. Geri alınabilen iş için kullanılmaz: iş hemen yapılır, Toast "Bring it back" der. @adult
 */
export interface AlertDialogProps extends CommonProps {
  /** Açık mı? Verilirse siz yönetirsiniz. */
  open: boolean;
  /** Vazgeçilince ya da iş bitince `false` ile çalışır. */
  onOpenChange: (open: boolean) => void;
  /** Ne olacağı, adıyla: "Delete class 4A?" */
  title: string;
  /** Neyin gideceği ve geri gelip gelmeyeceği. Pencere açılınca okunur. */
  description: string;
  /** Ek ayrıntı: silineceklerin listesi. Açıklamayla birlikte okunur, birkaç kısa satırdır. */
  children?: ReactNode | undefined;
  /** Onay butonu ne yapacağını söyler: "Delete class". "Yes" ya da "OK" yazılmaz. */
  confirmLabel: string;
  /**
   * İşi yapar. Promise dönerse bitene kadar buton bekler ve pencere kapanmaz; reddedilirse pencere açık kalır, ne olduğu yazar.
   */
  onConfirm: () => void | Promise<void>;
  /** Onay butonunun ikonu. `danger` tonunda verilmezse çöp kutusudur. */
  confirmIcon?: IconData | undefined;
  /** Zararsız butonun yazısı. Verilmezse "Cancel". */
  cancelLabel?: string | undefined;
  /** İş yapılamayınca pencerede görünen cümle. Verilmezse hazır metin. */
  failedMessage?: string | undefined;
  /** `danger` geri alınamayan iş, `default` geri alınamayan ama zararsız iş: "Send the report". */
  tone?: AlertDialogTone | undefined;
}
