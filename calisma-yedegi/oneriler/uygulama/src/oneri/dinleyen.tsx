import { useEffect, useRef, useState, type ComponentType } from 'react';
import { AppProvider } from '@ds/ui';
import { pretendSpeech, silentAudio } from '@belge/media/demo-sound.ts';
import { Speaking, type SpeakingProps } from '@ekranlar/Speaking/Speaking.tsx';
import meta from '@ekranlar/Speaking/Speaking.stories.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { DinleyenKonusma } from './dinleyen/DinleyenKonusma.tsx';
import './dinleyen.css';

const talk = silentAudio(1.2);

/** Ekran kayıt hâlinde açılır. "Oynat" onu başa döndürür, 400 ms sonra mikrofona basar. Gerçek mikrofon istenmez. */
function Kayit({ ekran: Ekran }: { ekran: ComponentType<SpeakingProps> }) {
  const root = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => root.current?.querySelector<HTMLButtonElement>('.ds-speak-button__press')?.click(), round ? 400 : 0);
    return () => clearTimeout(timer);
  }, [round]);
  const again = () => setRound((count) => count + 1);
  useOyna(again);
  return (
    <div ref={root}>
      <AppProvider createAudio={talk}>
        <Ekran key={round} {...meta.args} createSpeech={pretendSpeech} onDone={again} onClose={again} />
      </AppProvider>
    </div>
  );
}

export const Once = () => <Kayit ekran={Speaking} />;
export const Sonra = () => <Kayit ekran={DinleyenKonusma} />;
