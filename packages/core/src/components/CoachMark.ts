import type { ReactElement } from 'react';
import type { Placement } from './Popover.ts';
import type { CommonProps } from './shared.ts';

/**
 * İlk kez gelen kişiye tek bir şeyi gösterir. Çocuk ekranında karakter gösterir; yetişkin ekranında ve karakteri olmayan markada balon
 * tek başına durur. Gösterilen öğe kullanılabilir kalır: ona dokunmak da balonu kapatır. Ekranda aynı anda bir tane olur.
 */
export interface CoachMarkProps extends CommonProps {
  /** Gösterilen öğe: Button, IconButton, SpeakButton. */
  children: ReactElement;
  /** Açık mı? Verilirse siz yönetirsiniz. */
  open: boolean;
  /** Kapanınca `false` ile çalışır. Kişi bunu bir daha görmez: uygulama saklar. */
  onOpenChange: (open: boolean) => void;
  /** Tek cümle, ne yapılacağı: "Tap here to listen." Çocukta en fazla sekiz kelime. */
  message: string;
  /** Sıradaki yeri: `{ index: 2, count: 3 }`. Üçten çok adım gösterilmez. */
  step?: { index: number; count: number } | undefined;
  /** Sırada bir adım daha varsa. Verilirse buton "Next" olur. */
  onNext?: (() => void) | undefined;
  /** İstenen yön. Sığmazsa kendisi değiştirir. */
  placement?: Placement | undefined;
}
