import { useLocale } from '@tofygo/core';

export interface KeyboardHintProps {
  id: string;
  children: string;
  /** Söylenecek başka bir şey varken yalnızca okuyucuda kalır. */
  quiet?: boolean | undefined;
}

/**
 * Ok tuşuyla gezilen grubun ipucu. Ekran okuyucu onu `aria-describedby` ile her zaman bulur.
 * Gözüyle bakan klavye kullanıcısı da görür: odak klavyeyle gruba gelince altında belirir. Kabı `position: relative` olmalıdır.
 */
export const KeyboardHint = ({ id, quiet, children }: KeyboardHintProps) => (
  <span id={id} className="tg-keyboard-hint" data-quiet={quiet || undefined} lang={useLocale().tag}>
    {children}
  </span>
);
