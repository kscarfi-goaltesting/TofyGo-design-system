import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { gruplar } from '../duvar/kapaklar.ts';
import { Kesim } from '../duvar/Kesim.tsx';

const kapaklar = new Map(gruplar.flatMap(([, , all]) => all.map((kapak) => [kapak[0], kapak] as const)));

/** Bileşen sayfasının kapağına o bileşenin kendisi gelir. Görsel bugünkü canlı örneğin kapağıdır, yeni görsel inmez. */
export function Kapak({ sayfa }: { sayfa: Document }) {
  const ic = sayfa.querySelector('.yuz[data-kisa] .yuz__ic');
  const kapak = kapaklar.get(/bilesenler\/([a-z0-9-]+)\/$/.exec(sayfa.location.pathname)?.[1] ?? '');
  const [yer] = useState(() => Object.assign(sayfa.createElement('div'), { className: 'on-kapak' }));

  useLayoutEffect(() => {
    if (!ic || !kapak) return;
    ic.classList.add('on-kapak__ic');
    ic.append(yer);
    return () => {
      ic.classList.remove('on-kapak__ic');
      yer.remove();
    };
  }, [ic, kapak, yer]);

  // Kapağa basınca sayfa canlı örneğe iner ve örnek açılır.
  function ac(): void {
    const view = sayfa.defaultView!;
    const canli = [...sayfa.querySelectorAll<HTMLElement>('[data-canli] .canli__kapak, .canli__kapak')].find((one) => one.offsetParent);
    if (!canli) return;
    const kutu = canli.closest('.bolum') ?? canli;
    const pay = Number.parseFloat(view.getComputedStyle(sayfa.documentElement).scrollPaddingBlockStart) || 0;
    view.scrollTo({ top: view.scrollY + kutu.getBoundingClientRect().top - pay });
    canli.click();
  }

  if (!ic || !kapak) return null;
  return createPortal(
    <button type="button" className="on-kapak__parca" aria-label="Canlı örneği aç" onClick={ac}>
      <Kesim kapak={kapak} className="on-kapak__resim" />
    </button>,
    yer,
  );
}
