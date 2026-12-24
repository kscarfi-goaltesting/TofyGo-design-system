import { useEffect, useState } from 'react';
import { timing } from '@tofygo/core';

/** Boş bölge erişilebilirlik ağacına girene kadar beklenen süre. React Aria da Safari için bu kadar bekler. */
const READY = 100;

/**
 * Sonradan çizilen bir parçanın duyurusu. Ekran okuyucu yalnızca zaten sayfada duran bölgenin değişen yazısını söyler:
 * bölge boş doğar, yazısı bir an sonra gelir. Söylendikten sonra silinir, okuyucu sayfayı gezerken aynı cümleyi iki kez okumaz.
 */
export function Announce({ text, urgent }: { text: string; urgent?: boolean | undefined }) {
  const [said, setSaid] = useState('');
  useEffect(() => {
    const say = setTimeout(() => setSaid(text), READY);
    const clear = setTimeout(() => setSaid(''), timing.toast);
    return () => {
      clearTimeout(say);
      clearTimeout(clear);
    };
  }, [text]);
  return (
    <span className="tg-hidden" role={urgent ? 'alert' : 'status'}>
      {said}
    </span>
  );
}
