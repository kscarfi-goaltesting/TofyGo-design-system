import { useEffect, useEffectEvent } from 'react';

/** Sayfadaki "Oynat" butonu iki hâli aynı anda oynatır. Baştan oynatmak da bu işlevin işidir: önce ilk hâline döner. */
export function useOyna(oyna: () => void) {
  const run = useEffectEvent(oyna);
  useEffect(() => {
    const listen = ({ data, origin }: MessageEvent) => origin === location.origin && data === 'oyna' && run();
    addEventListener('message', listen);
    return () => removeEventListener('message', listen);
  }, []);
}
