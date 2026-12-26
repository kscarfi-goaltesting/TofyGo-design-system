import { useEffect, useRef, useState } from 'react';
import meta from '@ekranlar/Passport/Passport.stories.tsx';
import { Passport as Bugun } from '@ekranlar/Passport/Passport.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { Passport } from './pencere/Passport.tsx';
import './pencere.css';

const { newStamp, ...before } = meta.args;

/**
 * Tekrar oynatırken pasaport başına döner, 400 ms sonra “Go to Tokyo” basılır. İki hâlde de aynı.
 * Yeni damga yalnızca ilk açılışta basılır: tekrarda New York basılı durur, ekranda tek hareket kalır.
 */
function Yeniden({ Ekran }: { Ekran: typeof Bugun }) {
  const [tur, setTur] = useState(0);
  const kap = useRef<HTMLDivElement>(null);
  useOyna(() => setTur(tur + 1));
  useEffect(() => {
    if (tur === 0) return;
    const bas = setTimeout(() => [...kap.current!.querySelectorAll<HTMLButtonElement>('.ds-button')].find((button) => button.textContent?.startsWith('Go to'))?.click(), 400);
    return () => clearTimeout(bas);
  }, [tur]);
  return (
    <div ref={kap} style={{ display: 'contents' }}>
      <Ekran key={tur} {...before} {...(tur === 0 && { newStamp })} />
    </div>
  );
}

export const Once = () => <Yeniden Ekran={Bugun} />;
export const Sonra = () => <Yeniden Ekran={Passport} />;
