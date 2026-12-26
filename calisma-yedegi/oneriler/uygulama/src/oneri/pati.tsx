import { Fragment, useState, type ReactNode } from 'react';
import meta from '@ekranlar/DayEnd/DayEnd.stories.tsx';
import { DayEnd as Bugun } from '@ekranlar/DayEnd/DayEnd.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { DayEnd } from './pati/DayEnd.tsx';
import './pati.css';

/** Tekrar oynatınca ekran baştan açılır. Parmakları dolduran ekranın kendisidir. */
function Yeniden({ children }: { children: ReactNode }) {
  const [tur, setTur] = useState(0);
  useOyna(() => setTur(tur + 1));
  return <Fragment key={tur}>{children}</Fragment>;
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
