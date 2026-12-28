import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { Default } from '@ekranlar/Welcome/Welcome.stories.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { FirstDay } from './pasaport/Welcome.tsx';
import './pasaport.css';

/** Tekrar oynatırken: ekran başına döner, Tofy pasaportu uzatır, 400 ms sonra “Open it”e basılır. İki hâlde de aynı. */
function Yeniden({ children }: { children: ReactNode }) {
  const [tur, setTur] = useState(0);
  const kap = useRef<HTMLDivElement>(null);
  useOyna(() => setTur(tur + 1));
  useEffect(() => {
    if (tur === 0) return;
    // Selamı bir dokunuş keser, Tofy pasaportla durur. Gerçek ekranda da parmak butona değince olan budur.
    const sakin = setTimeout(() => window.dispatchEvent(new PointerEvent('pointerdown')), 100);
    const bas = setTimeout(() => kap.current?.querySelector<HTMLButtonElement>('.ds-button')?.click(), 500);
    return () => {
      clearTimeout(sakin);
      clearTimeout(bas);
    };
  }, [tur]);
  return (
    <div ref={kap} style={{ display: 'contents' }}>
      <Fragment key={tur}>{children}</Fragment>
    </div>
  );
}

export const Once = () => <Yeniden>{Default.render!({ onDone: () => {} }, {} as never)}</Yeniden>;
export const Sonra = () => (
  <Yeniden>
    <FirstDay onDone={() => {}} />
  </Yeniden>
);
