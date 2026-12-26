import { useEffect, useRef, useState, type ComponentType } from 'react';
import { AppProvider, type CreateSpeech } from '@ds/ui';
import { pretendSpeech, silentAudio } from '@belge/media/demo-sound.ts';
import { Speaking, type SpeakingProps } from '@ekranlar/Speaking/Speaking.tsx';
import meta from '@ekranlar/Speaking/Speaking.stories.tsx';
import { useOyna } from '../ortak/oyna.ts';
import { HeceliKonusma } from './hece/HeceliKonusma.tsx';
import './hece.css';

const talk = silentAudio(1.2);

/** İlk iki denemede hemen "duyulmadı" der: ekran ikinci denemeden sonraki hâliyle açılır. Üçüncüde hikâyenin örnek mikrofonu dinler. */
const ucuncude: CreateSpeech = (emit) => {
  const sample = pretendSpeech(emit);
  let tries = 0;
  return {
    ...sample,
    start() {
      tries += 1;
      if (tries > 2) sample.start();
      else emit({ type: 'not-heard' });
    },
  };
};

function IkinciDenemeden({ ekran: Ekran }: { ekran: ComponentType<SpeakingProps> }) {
  const root = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  useEffect(() => {
    let tries = 0;
    let since = 0;
    // Basış, ekran bir önceki denemenin sonucunu çizdikten sonra gelir. "Oynat"ta bütün kelime önce 380 ms durur: örnek ses 400'de başlar.
    const timer = setInterval(() => {
      const mic = root.current?.querySelector<HTMLElement>('.ds-speak-button');
      if (!mic || !['idle', 'not-heard'].includes(mic.dataset['phase']!)) return void (since = 0);
      since ||= performance.now();
      if (tries && performance.now() - since < (round ? 380 : 0)) return;
      mic.querySelector<HTMLButtonElement>('.ds-speak-button__press')!.click();
      tries += 1;
      since = 0;
      if (tries === 2) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [round]);
  const again = () => setRound((count) => count + 1);
  useOyna(again);
  return (
    <div ref={root}>
      <AppProvider createAudio={talk}>
        <Ekran key={round} {...meta.args} createSpeech={ucuncude} onDone={again} onClose={again} />
      </AppProvider>
    </div>
  );
}

const Heceli = (props: SpeakingProps) => <HeceliKonusma {...props} createAudio={talk} />;

export const Once = () => <IkinciDenemeden ekran={Speaking} />;
export const Sonra = () => <IkinciDenemeden ekran={Heceli} />;
