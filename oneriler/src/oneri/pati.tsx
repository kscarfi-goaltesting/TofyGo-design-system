import { useState, type ReactNode } from 'react';
import meta from '@ekranlar/DayEnd/DayEnd.stories.tsx';
import { DayEnd as Bugun } from '@ekranlar/DayEnd/DayEnd.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { DayEnd } from './pati/DayEnd.tsx';
import './pati.css';
import './pati/tekrar.css';

/** Tekrar oynatınca ekran baştan açılır ve içeriği belirir: dolu pati boşalıyor gibi görünmez. Parmakları dolduran ekranın kendisidir. */
function Yeniden({ children }: { children: ReactNode }) {
  const [tur, setTur] = useState(0);
  useOyna(() => setTur(tur + 1));
  return (
    <div key={tur} className="on-pati__tur" data-again={tur > 0 || undefined}>
      {children}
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
    <DayEnd {...meta.args} todaySkills={['listening', 'speaking']} learned={['umbrella', 'hat', 'key']} />
  </Yeniden>
);
