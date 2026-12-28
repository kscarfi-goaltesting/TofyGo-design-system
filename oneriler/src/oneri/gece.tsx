import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import meta from '@ekranlar/DayEnd/DayEnd.stories.tsx';
import { DayEnd as Bugun } from '@ekranlar/DayEnd/DayEnd.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { DayEnd } from './gece/DayEnd.tsx';
import './gece.css';

/** Tekrar oynatırken ekran başına döner, 400 ms sonra “Finish the day” basılır. İki hâlde de aynı. */
function Yeniden({ children }: { children: ReactNode }) {
  const [tur, setTur] = useState(0);
  const kap = useRef<HTMLDivElement>(null);
  useOyna(() => setTur(tur + 1));
  useEffect(() => {
    if (tur === 0) return;
    const bas = setTimeout(() => kap.current?.querySelector<HTMLButtonElement>('.ds-button')?.click(), 400);
    return () => clearTimeout(bas);
  }, [tur]);
  return (
    <div ref={kap} style={{ display: 'contents' }}>
      <Fragment key={tur}>{children}</Fragment>
    </div>
  );
}

export const Once = () => (
  <Yeniden>
    <Bugun {...meta.args} />
  </Yeniden>
);
export const Sonra = () => (
  <Yeniden>
    <DayEnd {...meta.args} />
  </Yeniden>
);
