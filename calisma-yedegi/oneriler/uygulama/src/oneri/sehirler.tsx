import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { Default } from '@ekranlar/Welcome/Welcome.stories.tsx';
import { FirstDay } from './sehirler/Welcome.tsx';
import './sehirler.css';

/** Karşılaştırma ikinci adımdan başlar: “Open it”e basılmış, geçiş bitmiştir. İki hâlde de aynı. */
function SecondStep({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => box.current?.querySelector<HTMLButtonElement>('.ds-button')?.click(), []);
  useEffect(() => {
    const cut = requestAnimationFrame(() => window.dispatchEvent(new PointerEvent('pointerdown')));
    return () => cancelAnimationFrame(cut);
  }, []);
  return (
    <div ref={box} style={{ display: 'contents' }}>
      {children}
    </div>
  );
}

export const Once = () => <SecondStep>{Default.render!({ onDone: () => {} }, {} as never)}</SecondStep>;
export const Sonra = () => (
  <SecondStep>
    <FirstDay onDone={() => {}} />
  </SecondStep>
);
