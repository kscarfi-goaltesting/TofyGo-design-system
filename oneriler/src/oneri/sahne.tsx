import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AppProvider } from '@ds/ui';
import { silentAudio } from '@belge/media/demo-sound.ts';
import { Question } from '@ekranlar/Question/Question.tsx';
import meta from '@ekranlar/Question/Question.stories.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { SahneliSoru } from './sahne/SahneliSoru.tsx';
import './sahne.css';

const talk = silentAudio(4);

/** Hikâyedeki gibi: kapatınca ve görev bitince baştan başlar. "Oynat" ekranı başa döndürür, 400 ms sonra konuşmayı çalar. */
function Bastan({ children }: { children: (again: () => void) => ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [{ round, plays }, setRound] = useState({ round: 0, plays: false });
  useEffect(() => {
    if (!plays) return;
    const timer = setTimeout(() => root.current?.querySelector<HTMLButtonElement>('.ds-audio-button__press')?.click(), 400);
    return () => clearTimeout(timer);
  }, [round, plays]);
  useOyna(() => setRound({ round: round + 1, plays: true }));
  return (
    <div ref={root} key={round}>
      <AppProvider createAudio={talk}>{children(() => setRound({ round: round + 1, plays: false }))}</AppProvider>
    </div>
  );
}

export const Once = () => <Bastan>{(again) => <Question {...meta.args} onClose={again} />}</Bastan>;
export const Sonra = () => <Bastan>{(again) => <SahneliSoru questions={meta.args.questions} scene="cairo" neighbour="woman-at-market" onClose={again} />}</Bastan>;
