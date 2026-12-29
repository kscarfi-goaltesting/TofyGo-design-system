import type { ReactNode } from 'react';
import type { IconData } from '@ds/icons';
import type { CommonProps, MessageTone, MessageVariant } from './shared.ts';

/** Ekranın üstünde, bütün ekranı ilgilendiren haber. Satış için kullanılmaz. */
export interface BannerProps extends CommonProps {
  /** Haber, tek cümle. */
  title: string;
  /** İkinci cümle: ne yapılacağı. */
  description?: string | undefined;
  /** Anlamı ve rengi. Rengin yanında hep ikon ya da kelime durur. */
  tone?: MessageTone | undefined;
  /**
   * Zemin. `neutral` her tonda aynı sakin zemindir, `tinted` zemini ve kenarı tonun rengine boyar. `danger` her zaman renklidir.
   * @default 'neutral'
   */
  variant?: MessageVariant | undefined;
  /** `@ds/icons` içinden bir ikon: `icon={ListenIcon}`. */
  icon?: IconData | undefined;
  /** Tek buton ya da bağlantı. */
  action?: ReactNode | undefined;
  /**
   * Bu kadar milisaniye sonra kendiliğinden kapanır: `closeAfter={8000}`. Yetişkin ekranında kalan süreyi altta kısalan çizgi gösterir.
   * Üstünde durulunca, dokununca, odak içindeyken, sekme arkadayken ve telefonda ekran okuyucu açıkken süre durur.
   */
  closeAfter?: number | undefined;
  /** Verilirse kapatma butonu çıkar. Süre dolunca da çalışır. */
  onClose?: (() => void) | undefined;
}
