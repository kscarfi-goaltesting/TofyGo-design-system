import { useLayoutEffect, useRef, useState } from 'react';
import { harita } from './veri.ts';

/** Bir parça, kurulduğu iki parça ve onu kullanan iki parça. Ada basınca o ortaya geçer. */
export function Harita() {
  const [[secili, onceki], setYol] = useState(['Button', '']);
  const { parca, kullanan, sayi } = harita[secili]!;
  /** Telefona tek komşu sığar: geldiği ad değil, sıradaki. Böylece yol iki ad arasında gidip gelmez. */
  const tek = [...kullanan, ...parca].find((one) => one !== onceki) ?? onceki;
  // Basılan ad yerinden kalkar: odak boşa düşmesin diye ortadaki ada geçer.
  const orta = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (onceki) orta.current!.focus({ preventScroll: true });
  }, [secili, onceki]);
  const adlar = (all: string[], yan: string, label: string) =>
    all.length > 0 && (
      <ul className={`on-atolye__${yan}`} aria-label={label}>
        {all.map((one) => (
          <li key={one} data-tek={one === tek || undefined}>
            <button type="button" onClick={() => setYol([one, secili])}>
              {one}
            </button>
          </li>
        ))}
      </ul>
    );
  return (
    <div className="on-atolye__harita">
      <div key={secili} className="on-atolye__baglar">
        {adlar(parca, 'sol', `${secili} bunlarla kurulu`)}
        <strong ref={orta} tabIndex={-1}>
          {secili}
        </strong>
        {adlar(kullanan, 'sag', `${secili} bunların içinde`)}
      </div>
      <p aria-live="polite">{sayi ? `${secili} ${sayi} bileşenin içinde.` : `${secili} başka bileşenin içinde değil.`}</p>
    </div>
  );
}
