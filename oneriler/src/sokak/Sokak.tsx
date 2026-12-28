import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { timing } from '@ds/core';
import { ActionBar, Button, CharacterStage, Heading, LessonProgress, SafeAreaScreen, SpeakButton, Text, useAtLeast, useMoment, useReducedMotion, useSpeech } from '@ds/react';
import { realVoice, sampleVoice } from '../ortak/mikrofon.ts';
import { glass, lamp, layers, light, size, sky, viewOf, windows } from './sahne.ts';
import './sokak.css';

const words = [
  { text: 'umbrella', parts: ['um', 'brel', 'la'] },
  { text: 'window', parts: ['win', 'dow'] },
  { text: 'streetlight', parts: ['street', 'light'] },
];
const useReal = new URLSearchParams(location.search).get('mik') === '1';
/** Bir kelimenin camları. */
const share = Math.ceil(windows.length / words.length);

/** "Close" ve "Good night, London" sokağı baştan açar: süren kayıt da kapanır. */
export default function Sokak() {
  const [round, setRound] = useState(0);
  return <Night key={round} onAgain={() => setRound((n) => n + 1)} />;
}

function Night({ onAgain }: { onAgain: () => void }) {
  const moment = useMoment();
  const reduced = useReducedMotion();
  const roomy = useAtLeast('md');
  const tall = useAtLeast('md', 'height');
  const [index, setIndex] = useState(0);
  const word = words[index]!;
  const speech = useSpeech({ createSpeech: useReal ? realVoice : sampleVoice, resetKey: word.text });
  const heard = index + (speech.phase === 'heard' ? 1 : 0);
  const done = heard === words.length;
  const listening = speech.phase === 'listening' || speech.phase === 'processing';
  /** Işık sesi izler. Azaltılmış harekette izlemez: kelime duyulunca gelir. */
  const follows = listening && !reduced;
  const level = useLevel(speech.level, follows);
  // Sahne üstte, söz altta durur. Yatay telefonda yan yanadırlar, mikrofon yine bütün görünür.
  const layout = roomy ? (tall ? 'wide' : 'side') : tall ? 'stack' : 'short';

  // Yanan pencereler `budget.correct` kadar seyredilir, sonra yeni kelime gelir. Son kelimenin ezgisi `delay.breath` sonra başlar.
  const next = useEffectEvent(() => (done ? moment('task-done') : setIndex(index + 1)));
  useEffect(() => {
    if (speech.phase !== 'heard') return;
    const timer = setTimeout(next, done ? timing.characterBreath : timing.characterCorrect);
    return () => clearTimeout(timer);
  }, [speech.phase, done]);

  // Söylenmiş kelimelerin camları yanık kalır. Konuşurken ses yükseldikçe ışık lambadan dışarı yayılır.
  const lit = Math.min(windows.length, heard * share + (follows ? Math.round(level * share * 1.15) : 0));

  return (
    // İş yokken çubuk da yoktur (ActionBar'ın kendi kuralı): o yer sahnenin ve mikrofonundur.
    <SafeAreaScreen tone="finale" width="wide" footer={<ActionBar>{done && <Button size="lg" fullWidth onPress={onAgain}>Good night, London</Button>}</ActionBar>}>
      <div className="sokak" data-layout={layout} data-done={done || undefined}>
        <LessonProgress value={heard} total={words.length} onClose={onAgain} />
        <Street lit={lit} level={follows ? level : heard / words.length} follows={follows} done={done} holds={layout !== 'side'} />
        <div className="sokak__alt">
          {done ? (
            <div className="sokak__soz">
              <Heading level={1} size={layout === 'side' ? 'title' : 'display'}>You lit the whole street!</Heading>
              <Text tone="soft">With three words.</Text>
            </div>
          ) : (
            <>
              <div className="sokak__soz">
                {/* Ekranın başlığı yönergedir. Altındaki, öğretilen kelimedir ve kendi yazısını taşır. */}
                <h1 className="sokak__yonerge">Say it. Watch the windows.</h1>
                <Text size="word" lang="en">{word.text}</Text>
              </div>
              <SpeakButton className="sokak__mikrofon" text={word.text} parts={word.parts} phase={speech.phase} misses={speech.misses} level={speech.level} size="lg" onStart={speech.start} onStop={speech.stop} />
            </>
          )}
        </div>
      </div>
      <p className="ds-hidden" role="status">{heard > 0 ? `${Math.min(windows.length, heard * share)} windows are lit.` : ''}</p>
    </SafeAreaScreen>
  );
}

const silence = { subscribe: () => () => {}, get: () => 0 };
/** Seviye bileşene depo olarak gelir; sahne onu kare kare değil, geldikçe okur. */
function useLevel(source: ReturnType<typeof useSpeech>['level'], on: boolean): number {
  const { subscribe, get } = on ? source : silence;
  return useSyncExternalStore(subscribe, get);
}

/** Işığı yanmamış sokak. Yanan cam bunun üstünde belirir. */
const drawing = [
  ...layers.map(({ fill, d }) => <path key={fill} fill={fill} fillRule="evenodd" d={d} />),
  <path key="lamp" fill={glass.lamp} d={lamp} />,
  <path key="panes" fill={glass.dark} d={windows.join('')} />,
];

function Street({ lit, level, follows, done, holds }: { lit: number; level: number; follows: boolean; done: boolean; holds: boolean }) {
  const card = useRef<HTMLDivElement>(null);
  const [{ width, height, part }, setCard] = useState({ width: 4, height: 3, part: 0 });
  useLayoutEffect(() => {
    const read = () => {
      const { clientWidth, clientHeight } = card.current!;
      setCard({ width: clientWidth, height: clientHeight, part: (clientHeight / innerHeight) * 100 });
    };
    read();
    const observer = new ResizeObserver(read);
    observer.observe(card.current!);
    return () => observer.disconnect();
  }, []);
  const at = { transformOrigin: `${light.x}px ${light.y}px` };
  return (
    // Son sözle birlikte alttan çubuk gelir. Sahne o an boy değiştirmez, yeri altındaki söz verir; söz sığmazsa sahne kısalır.
    <div className="sokak__sahne" style={done && holds ? { maxBlockSize: `${part}dvh` } : undefined}>
      <div ref={card} className="sokak__kart" data-follows={follows || undefined}>
        <svg viewBox={viewOf(width, height)} preserveAspectRatio="xMidYMid slice" role="img" aria-label="A street in London at night" style={{ '--yanik': glass.lit } as CSSProperties}>
          <rect width={size[0]} height={size[1]} fill={sky} />
          {light.rings.map(([r, fill], i) => (
            <circle key={r} className="sokak-isik" cx={light.x} cy={light.y} r={r} fill={String(fill)} style={{ ...at, transform: `scale(${Math.min(1.12, level * (1.05 + i * 0.12))})` }} />
          ))}
          {drawing}
          <path className="sokak-cam" data-lit={level > 0.02 || lit > 0 || undefined} d={lamp} />
          {windows.map((d, i) => (
            <path key={i} className="sokak-cam" data-lit={i < lit || undefined} d={d} style={{ '--sira': Math.floor(((i % share) / share) * 5) } as CSSProperties} />
          ))}
        </svg>
        {done && <span className="sokak__tofy"><CharacterStage motion="hello" size={height >= 340 ? 'lg' : height >= 160 ? 'md' : 'sm'} alt="Tofy waves under the light" /></span>}
      </div>
    </div>
  );
}
