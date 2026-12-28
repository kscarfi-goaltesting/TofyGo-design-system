import { useEffect, useInsertionEffect, useRef } from 'react';

let waiting = 0;
/** İki kare boyunca kökte `data-recolor` durur; o sürede `base.css` yalnızca yer, boy ve saydamlık geçişine izin verir. */
function hold() {
  const root = document.documentElement;
  root.toggleAttribute('data-recolor', true);
  cancelAnimationFrame(waiting);
  waiting = requestAnimationFrame(() => {
    waiting = requestAnimationFrame(() => root.removeAttribute('data-recolor'));
  });
}

const device = ['(prefers-color-scheme: dark)', '(prefers-contrast: more)'];

/**
 * Tema, kontrast ya da kitle değişince bütün renkler aynı karede değişir. Rengi geçişli olan birkaç öğe (yazı alanının kenarı,
 * sayfa numarası, avatar) solarak değişseydi ekran bir an yarısı eski yarısı yeni renkte kalırdı: göze parlama gibi gelir.
 */
export function useSteadyColors(mode: string, outermost: boolean): void {
  const shown = useRef(mode);
  // Öznitelik yeni temayla aynı anda yazılır; arada ölçüm yapan bir bileşen geçişi başlatamaz.
  useInsertionEffect(() => {
    if (shown.current !== mode) hold();
    shown.current = mode;
  }, [mode]);
  useEffect(() => {
    if (!outermost) return;
    const queries = device.map((query) => window.matchMedia(query));
    for (const query of queries) query.addEventListener('change', hold);
    return () => {
      for (const query of queries) query.removeEventListener('change', hold);
    };
  }, [outermost]);
}
